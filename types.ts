export type LanguageId = 'korean' | 'chinese' | 'german' | 'japanese';

export interface LanguageConfig {
  id: LanguageId;
  name: string;
  flag: string;
  color: string;
  accentColor: string;
  greeting: string;
  countryName: string; // e.g., "South Korea"
  bgGradient: string;
}

export interface Vocabulary {
  id: string;
  word: string; // The target language word
  translation: string; // English
  pronunciation: string; // Romanization or pronunciation guide
  example?: string;
}

export type QuestionType = 'multiple-choice' | 'matching' | 'fill-blank';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[]; // List of possible answers
  correctAnswer: string;
}

export interface MatchingPair {
  id: string;
  term: string;
  match: string;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  pairs: MatchingPair[];
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill-blank';
  sentencePrefix?: string;
  sentenceSuffix?: string;
  correctAnswer: string; // Case insensitive match
}

export type QuizQuestion = MultipleChoiceQuestion | MatchingQuestion | FillBlankQuestion;

export interface Lesson {
  id: string;
  title: string;
  description: string;
  xpReward: number; // Gamification
  vocab: Vocabulary[];
  questions: QuizQuestion[];
}

export interface TravelTip {
  id: string;
  title: string;
  icon: 'utensils' | 'train' | 'users' | 'info';
  content: string;
}

export interface CourseData {
  languageId: LanguageId;
  lessons: Lesson[];
  tips: TravelTip[];
}

// User & Profile Types
export type EducationLevel = 'SSC' | 'HSC' | 'Undergraduate' | 'Graduate';
export type CourseTrack = 'basic' | 'study';

// Onboarding Types
export type Motivation = 'travel' | 'school' | 'career' | 'brain' | 'culture' | 'family';
export type Proficiency = 'new' | 'beginner' | 'intermediate';
export type DailyGoal = 'casual' | 'regular' | 'serious' | 'intense';

export interface OnboardingData {
  motivation: Motivation;
  proficiency: Proficiency;
  dailyGoal: DailyGoal;
}

export interface UserProfile {
  name: string;
  email: string;
  age: string;
  education: EducationLevel;
  phoneNumber: string;
  avatarUrl?: string; // Data URL for the image
  onboardingData?: OnboardingData;
}

// State Management Types
export type ViewState = 
  | 'LANDING' 
  | 'LANGUAGE_SELECT' 
  | 'ONBOARDING'
  | 'PROFILE_SETUP' 
  | 'COURSE_OVERVIEW' 
  | 'LESSON_ACTIVE' 
  | 'TIPS' 
  | 'PROFILE';

export interface UserProgress {
  completedLessons: Record<string, string[]>; // { 'korean': ['kor-1'] }
  xp: number;
  streak: number;
  lastLogin: string; // ISO Date string to calculate streak
  selectedTrack?: CourseTrack; // Legacy support
}