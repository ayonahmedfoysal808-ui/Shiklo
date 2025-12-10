import React, { useState } from 'react';
import { UserProgress, LanguageConfig, UserProfile } from '../types';
import { Trophy, Flame, Edit2, Mail, Phone, BookOpen, GraduationCap } from 'lucide-react';
import { LANGUAGES } from '../constants';
import { ProfileSetup } from './ProfileSetup';

interface ProfileViewProps {
  progress: UserProgress;
  userProfile?: UserProfile | null;
  activeLanguage?: LanguageConfig;
  onUpdateProfile: (p: UserProfile) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ progress, userProfile, activeLanguage, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <ProfileSetup 
        existingProfile={userProfile} 
        onComplete={(p) => {
          onUpdateProfile(p);
          setIsEditing(false);
        }}
        isEditing={true}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="min-h-full pb-24 bg-slate-50 animate-fade-in p-4 pt-8">
      {/* Profile Header */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 mb-6 relative overflow-hidden">
        <button 
          onClick={() => setIsEditing(true)}
          className="absolute top-4 right-4 p-2 bg-slate-50 rounded-full text-slate-400 hover:text-indigo-600 transition-colors"
        >
          <Edit2 className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden mb-4 bg-slate-200">
             {userProfile?.avatarUrl ? (
               <img src={userProfile.avatarUrl} alt={userProfile.name} className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-4xl">🎓</div>
             )}
          </div>
          
          <h1 className="text-2xl font-black text-slate-800">{userProfile?.name || 'Guest Student'}</h1>
          <div className="flex items-center text-slate-500 text-sm mt-1 mb-4">
             <GraduationCap className="w-4 h-4 mr-1" />
             {userProfile?.education || 'No Education Level Set'}
          </div>

          <div className="w-full grid grid-cols-2 gap-3 mt-2">
             <div className="bg-slate-50 p-3 rounded-xl flex items-center justify-center text-xs font-bold text-slate-600">
                <Mail className="w-3 h-3 mr-2 text-indigo-500" />
                <span className="truncate max-w-[100px]">{userProfile?.email}</span>
             </div>
             <div className="bg-slate-50 p-3 rounded-xl flex items-center justify-center text-xs font-bold text-slate-600">
                <Phone className="w-3 h-3 mr-2 text-green-500" />
                {userProfile?.phoneNumber}
             </div>
          </div>
        </div>
      </div>

      {/* Gamification Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex flex-col items-center justify-center">
          <div className="flex items-center text-amber-500 font-bold mb-1">
            <Flame className="w-5 h-5 mr-1 fill-current" />
            Streak
          </div>
          <span className="text-3xl font-black text-slate-800">{progress.streak}</span>
          <span className="text-xs text-slate-400">Days</span>
        </div>
        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col items-center justify-center">
          <div className="flex items-center text-blue-500 font-bold mb-1">
            <Trophy className="w-5 h-5 mr-1 fill-current" />
            XP
          </div>
          <span className="text-3xl font-black text-slate-800">{progress.xp}</span>
          <span className="text-xs text-slate-400">Total Points</span>
        </div>
      </div>

      {/* Badges */}
      <h2 className="text-lg font-bold text-slate-800 px-2 mb-3">Your Journey</h2>
      <div className="grid grid-cols-2 gap-4 mb-8">
        {LANGUAGES.map(lang => {
          const completedCount = progress.completedLessons[lang.id]?.length || 0;
          const hasStarted = completedCount > 0;
          
          return (
            <div key={lang.id} className={`aspect-square rounded-2xl flex flex-col items-center justify-center p-4 border-2 ${hasStarted ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
              <span className="text-4xl mb-2">{lang.flag}</span>
              <span className="font-bold text-slate-700 text-sm text-center">{lang.countryName}</span>
              <span className="text-xs text-slate-400 mt-1">{completedCount} Lessons</span>
            </div>
          )
        })}
      </div>

      {/* Support Section */}
      <div className="bg-indigo-900 rounded-[2rem] p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl font-bold mb-2">Need Help?</h2>
          <p className="text-indigo-200 text-sm mb-4">
            Having trouble with your lessons or profile? Contact our support team directly.
          </p>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20">
            <div className="text-xs text-indigo-300 uppercase tracking-wider font-bold mb-1">Support Email</div>
            <a href="mailto:foysalahmedsagor2362@gamil.com" className="flex items-center font-mono text-sm font-semibold hover:text-indigo-200 transition-colors break-all">
              <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
              foysalahmedsagor2362@gamil.com
            </a>
          </div>
        </div>
        
        {/* Decorative circle */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-700 rounded-full blur-2xl opacity-50" />
      </div>
    </div>
  );
};