import React, { useState, useEffect } from 'react';
import { COURSE_CONTENT, GET_LESSON_CONTENT, TRAVEL_TIPS } from './constants';
import { LandingPage } from './components/LandingPage';
import { LanguageSelector } from './components/LanguageSelector';
import { Onboarding } from './components/Onboarding';
import { ProfileSetup } from './components/ProfileSetup';
import { CourseView } from './components/CourseView';
import { LessonRunner } from './components/LessonRunner';
import { TravelTips } from './components/TravelTips';
import { ProfileView } from './components/ProfileView';
import { BottomNav } from './components/BottomNav';
import { LanguageConfig, Lesson, ViewState, UserProgress, UserProfile, OnboardingData, CourseTrack } from './types';
import { Flame } from 'lucide-react';

// Storage Keys
const PROGRESS_KEY = 'shikhlo_progress_v1';
const PROFILE_KEY = 'shikhlo_profile_v1';

const INITIAL_PROGRESS: UserProgress = {
  completedLessons: {},
  xp: 0,
  streak: 0,
  lastLogin: new Date().toISOString(),
};

function App() {
  // Navigation State
  const [view, setView] = useState<ViewState>('LANDING');
  const [activeTab, setActiveTab] = useState<'learn' | 'tips' | 'profile'>('learn');
  
  // Data State
  const [selectedLang, setSelectedLang] = useState<LanguageConfig | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [tempOnboardingData, setTempOnboardingData] = useState<OnboardingData | null>(null);

  // Load data on mount
  useEffect(() => {
    // Load Progress
    const savedProgress = localStorage.getItem(PROGRESS_KEY);
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress);
        // Simple streak logic calculation
        // If loaded successfully, update state
        setProgress({ ...parsed, lastLogin: new Date().toISOString() });
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }

    // Load Profile
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile));
      } catch(e) { console.error("Failed to load profile", e); }
    }
  }, []);

  const saveProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(newProgress));
  };

  const saveProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    localStorage.setItem(PROFILE_KEY, JSON.stringify(newProfile));
  };

  // --- Flow Handlers ---

  const handleStartApp = () => {
    setView('LANGUAGE_SELECT');
  };

  const handleLanguageSelect = (lang: LanguageConfig) => {
    setSelectedLang(lang);
    setView('ONBOARDING');
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    setTempOnboardingData(data);
    // Determine track based on motivation (simple logic)
    const track: CourseTrack = (data.motivation === 'school' || data.motivation === 'career') ? 'study' : 'basic';
    const updatedProgress = { ...progress, selectedTrack: track };
    saveProgress(updatedProgress);

    // If no profile exists, go to Setup. Otherwise, update profile with new onboarding data and go to course.
    if (!userProfile) {
      setView('PROFILE_SETUP');
    } else {
      const updatedProfile = { ...userProfile, onboardingData: data };
      saveProfile(updatedProfile);
      setView('COURSE_OVERVIEW');
    }
  };

  const handleProfileComplete = (profileData: UserProfile) => {
    // Merge with onboarding data if we came from that flow
    const finalProfile = { 
      ...profileData, 
      onboardingData: tempOnboardingData || profileData.onboardingData 
    };
    
    saveProfile(finalProfile);
    
    // If we came from setup flow, go to course. If editing, we handle inside the component or specific logic.
    if (view === 'PROFILE_SETUP') {
      setView('COURSE_OVERVIEW');
    }
  };

  const handleLessonComplete = (lessonId: string) => {
    if (selectedLang && activeLesson) {
      const currentList = progress.completedLessons[selectedLang.id] || [];
      const isNewCompletion = !currentList.includes(lessonId);
      
      const newCompleted = isNewCompletion 
        ? [...currentList, lessonId]
        : currentList;

      const xpGain = isNewCompletion ? activeLesson.xpReward : 10;

      // Streak update
      const lastDate = new Date(progress.lastLogin).toDateString();
      const today = new Date().toDateString();
      const shouldIncrementStreak = lastDate !== today;

      saveProgress({
        ...progress,
        completedLessons: {
          ...progress.completedLessons,
          [selectedLang.id]: newCompleted
        },
        xp: progress.xp + xpGain,
        streak: shouldIncrementStreak ? progress.streak + 1 : progress.streak,
        lastLogin: new Date().toISOString(),
      });
    }
  };

  const handleTabChange = (tab: 'learn' | 'tips' | 'profile') => {
    setActiveTab(tab);
    
    // When switching tabs, we map to specific views
    if (tab === 'learn') {
      // If we are deep in the flow (lesson active), maybe confirm exit? 
      // For now, if we are in a lesson, this nav is hidden anyway.
      if (selectedLang) setView('COURSE_OVERVIEW');
      else setView('LANGUAGE_SELECT');
    } else if (tab === 'tips') {
      setView('TIPS');
    } else if (tab === 'profile') {
      setView('PROFILE');
    }
  };

  // --- Render Logic ---

  const renderContent = () => {
    switch (view) {
      case 'LANDING':
        return <LandingPage onSelectLanguage={handleLanguageSelect} />;
      
      case 'LANGUAGE_SELECT':
        return (
          <LanguageSelector 
            onSelect={handleLanguageSelect} 
            onBack={() => setView('LANDING')}
          />
        );

      case 'ONBOARDING':
        if (!selectedLang) return null;
        return (
          <Onboarding 
            language={selectedLang} 
            onComplete={handleOnboardingComplete}
            onBack={() => setView('LANGUAGE_SELECT')}
          />
        );

      case 'PROFILE_SETUP':
        return (
          <ProfileSetup 
            onComplete={handleProfileComplete} 
          />
        );

      case 'COURSE_OVERVIEW':
        if (!selectedLang) return null;
        // DYNAMIC LESSON LOADING HERE
        // Uses the motivation from the profile to fetch specific lessons
        const motivation = userProfile?.onboardingData?.motivation || tempOnboardingData?.motivation;
        const personalizedLessons = GET_LESSON_CONTENT(selectedLang.id, motivation);

        return (
          <CourseView 
            language={selectedLang}
            lessons={personalizedLessons}
            completedLessonIds={progress.completedLessons[selectedLang.id] || []}
            onBack={() => {
              setSelectedLang(null);
              setView('LANGUAGE_SELECT');
            }}
            onSelectLesson={(lesson) => {
              setActiveLesson(lesson);
              setView('LESSON_ACTIVE');
            }}
          />
        );

      case 'LESSON_ACTIVE':
        if (!activeLesson || !selectedLang) return null;
        return (
          <LessonRunner 
            lesson={activeLesson}
            language={selectedLang}
            onExit={() => setView('COURSE_OVERVIEW')}
            onComplete={handleLessonComplete}
          />
        );

      case 'TIPS':
        if (!selectedLang) return (
           <div className="flex items-center justify-center h-screen p-8 text-center text-slate-400">
             Please select a language from the "Explore" tab to see travel tips.
           </div>
        );
        return (
          <TravelTips 
            language={selectedLang} 
            tips={TRAVEL_TIPS[selectedLang.id as keyof typeof TRAVEL_TIPS] || []} 
            onBack={() => handleTabChange('learn')} 
          />
        );

      case 'PROFILE':
        return (
          <ProfileView 
            progress={progress} 
            userProfile={userProfile}
            activeLanguage={selectedLang || undefined} 
            onUpdateProfile={saveProfile}
          />
        );
        
      default:
        return <LandingPage onSelectLanguage={handleLanguageSelect} />;
    }
  };

  // Determine if we should show the bottom navigation
  const showNav = 
    view !== 'LANDING' && 
    view !== 'LANGUAGE_SELECT' && 
    view !== 'ONBOARDING' &&
    view !== 'PROFILE_SETUP' && 
    view !== 'LESSON_ACTIVE';

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans mx-auto shadow-none relative overflow-x-hidden">
      
      {/* Top Status Bar (Only on Main Course View and Profile) */}
      {(view === 'COURSE_OVERVIEW' || view === 'PROFILE' || view === 'TIPS') && (
        <div className="fixed top-0 right-0 p-4 z-50 flex space-x-3 pointer-events-none">
          <div className="flex items-center bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm border border-slate-100 text-xs font-bold text-slate-600 pointer-events-auto">
             <Flame className="w-3 h-3 text-amber-500 mr-1 fill-amber-500" />
             {progress.streak}
          </div>
          <div className="flex items-center bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm border border-slate-100 text-xs font-bold text-indigo-600 pointer-events-auto">
             XP {progress.xp}
          </div>
        </div>
      )}

      {/* Main Content Render */}
      <div className="max-w-5xl mx-auto min-h-screen">
         {renderContent()}
      </div>

      {showNav && (
        <BottomNav 
          currentTab={activeTab} 
          onTabChange={handleTabChange} 
          showTips={!!selectedLang}
        />
      )}
    </div>
  );
}

export default App;