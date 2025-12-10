import React from 'react';
import { ArrowLeft, Utensils, Train, Users, Info, ExternalLink } from 'lucide-react';
import { LanguageConfig, TravelTip } from '../types';

interface TravelTipsProps {
  language: LanguageConfig;
  tips: TravelTip[];
  onBack: () => void;
}

const getIcon = (type: string) => {
  switch (type) {
    case 'utensils': return <Utensils className="w-5 h-5" />;
    case 'train': return <Train className="w-5 h-5" />;
    case 'users': return <Users className="w-5 h-5" />;
    default: return <Info className="w-5 h-5" />;
  }
};

export const TravelTips: React.FC<TravelTipsProps> = ({ language, tips, onBack }) => {
  return (
    <div className="min-h-full pb-24 bg-slate-50 animate-fade-in">
      {/* Header */}
      <div className={`px-6 py-8 ${language.color} text-white rounded-b-[2rem] shadow-lg mb-6`}>
        <button 
          onClick={onBack}
          className="flex items-center text-white/80 hover:text-white mb-6 font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Back
        </button>
        <h1 className="text-3xl font-extrabold mb-2">Cultural Insights</h1>
        <p className="opacity-90">Essential cultural context and tips for {language.countryName}.</p>
      </div>

      <div className="px-4 space-y-4 max-w-md mx-auto">
        {tips.map((tip, idx) => (
          <div 
            key={tip.id}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-start animate-slide-up"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className={`p-3 rounded-xl mr-4 ${language.bgGradient} shadow-inner`}>
              <div className={language.accentColor}>
                {getIcon(tip.icon)}
              </div>
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg mb-1">{tip.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{tip.content}</p>
            </div>
          </div>
        ))}

        <div className="mt-8 p-6 bg-indigo-50 rounded-2xl border border-indigo-100 text-center">
          <h3 className="font-bold text-indigo-900 mb-2">Want to learn more?</h3>
          <p className="text-indigo-600 text-sm mb-4">Complete lessons to unlock more detailed cultural guides and local secrets!</p>
          <div className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold">
            Start a Lesson <ExternalLink className="w-3 h-3 ml-2" />
          </div>
        </div>
      </div>
    </div>
  );
};
