import React from 'react';
import { Compass, BookOpen, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: 'learn' | 'tips' | 'profile';
  onTabChange: (tab: 'learn' | 'tips' | 'profile') => void;
  showTips: boolean; // Only show tips if a language is selected
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange, showTips }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe z-40">
      <div className="max-w-md mx-auto h-20 px-6 flex justify-around items-center">
        <button
          onClick={() => onTabChange('learn')}
          className={`flex flex-col items-center transition-colors duration-200 ${currentTab === 'learn' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <Compass className={`w-7 h-7 mb-1 ${currentTab === 'learn' ? 'fill-indigo-100' : ''}`} />
          <span className="text-[10px] font-bold uppercase tracking-wide">Explore</span>
        </button>

        {showTips && (
          <button
            onClick={() => onTabChange('tips')}
            className={`flex flex-col items-center transition-colors duration-200 ${currentTab === 'tips' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <BookOpen className={`w-7 h-7 mb-1 ${currentTab === 'tips' ? 'fill-indigo-100' : ''}`} />
            <span className="text-[10px] font-bold uppercase tracking-wide">Tips</span>
          </button>
        )}

        <button
          onClick={() => onTabChange('profile')}
          className={`flex flex-col items-center transition-colors duration-200 ${currentTab === 'profile' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
        >
          <User className={`w-7 h-7 mb-1 ${currentTab === 'profile' ? 'fill-indigo-100' : ''}`} />
          <span className="text-[10px] font-bold uppercase tracking-wide">Profile</span>
        </button>
      </div>
    </div>
  );
};