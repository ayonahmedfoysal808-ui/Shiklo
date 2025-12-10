import React from 'react';
import { Plane, MapPin, ArrowLeft } from 'lucide-react';
import { LANGUAGES } from '../constants';
import { LanguageConfig } from '../types';

interface LanguageSelectorProps {
  onSelect: (lang: LanguageConfig) => void;
  onBack: () => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onSelect, onBack }) => {
  return (
    <div className="flex flex-col min-h-screen pb-20 animate-fade-in bg-slate-50">
      {/* Hero Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm mb-6">
        <div className="max-w-5xl mx-auto px-6 py-8">
            <button onClick={onBack} className="mb-4 text-slate-400 hover:text-slate-600 transition-colors">
            <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight mb-2">
            I want to learn...
            </h1>
            <p className="text-slate-500 font-medium flex items-center">
            <Plane className="w-4 h-4 mr-2 text-indigo-500" />
            Select a language to start your journey
            </p>
        </div>
      </div>

      {/* Destination Cards */}
      <div className="flex-grow px-4 md:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pb-8">
            {LANGUAGES.map((lang, index) => (
            <button
                key={lang.id}
                onClick={() => onSelect(lang)}
                className="w-full group relative overflow-hidden bg-white rounded-3xl shadow-md active:scale-95 transition-all duration-300 border-2 border-transparent hover:border-slate-200 hover:shadow-xl"
                style={{ animationDelay: `${index * 100}ms` }}
            >
                <div className={`absolute left-0 top-0 bottom-0 w-3 ${lang.color}`} />
                
                <div className="flex md:flex-col items-center p-5 md:p-8 md:text-center h-full">
                <div className="text-5xl mr-5 md:mr-0 md:mb-6 shadow-sm rounded-lg bg-slate-50 p-2 md:p-4 inline-block">
                    {lang.flag}
                </div>
                
                <div className="flex-grow text-left md:text-center">
                    <div className="flex items-center md:justify-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {lang.countryName}
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">{lang.name}</h2>
                    <p className="text-slate-500 text-sm mt-1 group-hover:text-indigo-600 transition-colors">
                    Start Course
                    </p>
                </div>

                <div className={`hidden md:flex absolute top-4 right-4 w-8 h-8 rounded-full items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${lang.color} text-white`}>
                    <Plane className="w-4 h-4 transform rotate-45" />
                </div>
                </div>
            </button>
            ))}
        </div>
      </div>
    </div>
  );
};