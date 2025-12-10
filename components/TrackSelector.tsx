import React from 'react';
import { Plane, GraduationCap, ArrowRight, ArrowLeft } from 'lucide-react';
import { CourseTrack, LanguageConfig } from '../types';

interface TrackSelectorProps {
  language: LanguageConfig;
  onSelect: (track: CourseTrack) => void;
  onBack: () => void;
}

export const TrackSelector: React.FC<TrackSelectorProps> = ({ language, onSelect, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-fade-in p-6">
      <div className="mb-6 pt-4">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-400 hover:text-slate-600">
           <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-extrabold text-slate-800 mt-2">
          Why are you learning {language.name}?
        </h1>
        <p className="text-slate-500">Select a path to customize your experience.</p>
      </div>

      <div className="space-y-4 flex-grow">
        {/* Basic / Travel Track */}
        <button
          onClick={() => onSelect('basic')}
          className="w-full bg-white p-6 rounded-3xl shadow-md border-2 border-transparent hover:border-indigo-100 active:border-indigo-500 active:bg-indigo-50 transition-all group text-left animate-slide-up"
        >
          <div className={`w-12 h-12 rounded-2xl ${language.color} flex items-center justify-center text-white mb-4 shadow-md`}>
            <Plane className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-1">Essentials / Daily Life</h3>
          <p className="text-sm text-slate-500 mb-4">
            Learn everyday phrases, greetings, and essential vocabulary for real-life situations.
          </p>
          <div className="flex items-center text-indigo-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
            Select Path <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </button>

        {/* Study Track */}
        <button
          onClick={() => onSelect('study')}
          className="w-full bg-white p-6 rounded-3xl shadow-md border-2 border-transparent hover:border-indigo-100 active:border-indigo-500 active:bg-indigo-50 transition-all group text-left animate-slide-up"
          style={{ animationDelay: '100ms' }}
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-white mb-4 shadow-md">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-1">For Study / Academic</h3>
          <p className="text-sm text-slate-500 mb-4">
             A deeper focus on grammar, writing systems, and long-term proficiency.
          </p>
          <div className="flex items-center text-indigo-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
            Select Path <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </button>
      </div>
    </div>
  );
};
