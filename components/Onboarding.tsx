import React, { useState } from 'react';
import { 
  Plane, GraduationCap, Briefcase, Brain, Globe, Users, 
  ArrowRight, ArrowLeft, BarChart, Clock, Star 
} from 'lucide-react';
import { LanguageConfig, OnboardingData, Motivation, Proficiency, DailyGoal } from '../types';

interface OnboardingProps {
  language: LanguageConfig;
  onComplete: (data: OnboardingData) => void;
  onBack: () => void;
}

type Step = 'motivation' | 'proficiency' | 'goal';

export const Onboarding: React.FC<OnboardingProps> = ({ language, onComplete, onBack }) => {
  const [step, setStep] = useState<Step>('motivation');
  const [data, setData] = useState<Partial<OnboardingData>>({});

  const handleMotivationSelect = (motivation: Motivation) => {
    setData(prev => ({ ...prev, motivation }));
    setStep('proficiency');
  };

  const handleProficiencySelect = (proficiency: Proficiency) => {
    setData(prev => ({ ...prev, proficiency }));
    setStep('goal');
  };

  const handleGoalSelect = (dailyGoal: DailyGoal) => {
    const finalData = { ...data, dailyGoal } as OnboardingData;
    onComplete(finalData);
  };

  const handleBack = () => {
    if (step === 'motivation') {
      onBack();
    } else if (step === 'proficiency') {
      setStep('motivation');
    } else if (step === 'goal') {
      setStep('proficiency');
    }
  };

  const progress = step === 'motivation' ? 33 : step === 'proficiency' ? 66 : 100;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-2xl mx-auto">
      {/* Header with Progress */}
      <div className="p-6">
        <div className="flex items-center mb-6">
          <button onClick={handleBack} className="text-slate-400 hover:text-slate-600 mr-4">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-grow h-3 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${language.color} transition-all duration-500`} 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-grow px-6 pb-12 animate-fade-in">
        {step === 'motivation' && (
          <div className="animate-slide-up">
            <h1 className="text-2xl font-black text-slate-800 mb-2">Why are you learning {language.name}?</h1>
            <p className="text-slate-500 mb-8">We'll personalize your recommendations based on this.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MotivationCard 
                icon={<Plane />} 
                title="Travel" 
                selected={data.motivation === 'travel'}
                onClick={() => handleMotivationSelect('travel')} 
              />
              <MotivationCard 
                icon={<GraduationCap />} 
                title="School" 
                selected={data.motivation === 'school'}
                onClick={() => handleMotivationSelect('school')} 
              />
              <MotivationCard 
                icon={<Briefcase />} 
                title="Career" 
                selected={data.motivation === 'career'}
                onClick={() => handleMotivationSelect('career')} 
              />
              <MotivationCard 
                icon={<Brain />} 
                title="Brain Training" 
                selected={data.motivation === 'brain'}
                onClick={() => handleMotivationSelect('brain')} 
              />
              <MotivationCard 
                icon={<Globe />} 
                title="Culture" 
                selected={data.motivation === 'culture'}
                onClick={() => handleMotivationSelect('culture')} 
              />
              <MotivationCard 
                icon={<Users />} 
                title="Family & Friends" 
                selected={data.motivation === 'family'}
                onClick={() => handleMotivationSelect('family')} 
              />
            </div>
          </div>
        )}

        {step === 'proficiency' && (
          <div className="animate-slide-up">
            <h1 className="text-2xl font-black text-slate-800 mb-2">How much {language.name} do you know?</h1>
            <p className="text-slate-500 mb-8">This helps us find the right starting point.</p>
            
            <div className="space-y-4">
              <OptionCard 
                icon={<BarChart className="w-6 h-6 text-green-500" />}
                title="I'm new to this" 
                desc="Start from zero"
                onClick={() => handleProficiencySelect('new')} 
              />
              <OptionCard 
                icon={<BarChart className="w-6 h-6 text-yellow-500" />}
                title="I know some words" 
                desc="I know basic greetings"
                onClick={() => handleProficiencySelect('beginner')} 
              />
              <OptionCard 
                icon={<BarChart className="w-6 h-6 text-purple-500" />}
                title="I can have a conversation" 
                desc="I want to improve my skills"
                onClick={() => handleProficiencySelect('intermediate')} 
              />
            </div>
          </div>
        )}

        {step === 'goal' && (
          <div className="animate-slide-up">
            <h1 className="text-2xl font-black text-slate-800 mb-2">What is your daily goal?</h1>
            <p className="text-slate-500 mb-8">A focused habit helps you learn faster.</p>
            
            <div className="space-y-4">
              <OptionCard 
                icon={<Clock className="w-6 h-6 text-slate-400" />}
                title="Casual" 
                desc="5 min / day"
                onClick={() => handleGoalSelect('casual')} 
              />
              <OptionCard 
                icon={<Clock className="w-6 h-6 text-blue-500" />}
                title="Regular" 
                desc="10 min / day"
                onClick={() => handleGoalSelect('regular')} 
              />
              <OptionCard 
                icon={<Clock className="w-6 h-6 text-green-500" />}
                title="Serious" 
                desc="15 min / day"
                onClick={() => handleGoalSelect('serious')} 
              />
              <OptionCard 
                icon={<Star className="w-6 h-6 text-rose-500" />}
                title="Intense" 
                desc="20 min / day"
                onClick={() => handleGoalSelect('intense')} 
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const MotivationCard = ({ icon, title, onClick, selected }: any) => (
  <button 
    onClick={onClick}
    className={`
      flex flex-col items-center p-6 rounded-2xl border-2 transition-all active:scale-95
      ${selected ? 'bg-indigo-50 border-indigo-500' : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'}
    `}
  >
    <div className={`mb-3 ${selected ? 'text-indigo-600' : 'text-slate-400'}`}>
      {React.cloneElement(icon, { size: 32 })}
    </div>
    <span className={`font-bold ${selected ? 'text-indigo-900' : 'text-slate-700'}`}>{title}</span>
  </button>
);

const OptionCard = ({ icon, title, desc, onClick }: any) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center p-5 bg-white rounded-2xl border-2 border-slate-100 shadow-sm hover:border-indigo-200 hover:bg-indigo-50 transition-all active:scale-95 group"
  >
    <div className="mr-4">
      {icon}
    </div>
    <div className="text-left flex-grow">
      <h3 className="font-bold text-slate-800">{title}</h3>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
    <ArrowRight className="text-slate-300 group-hover:text-indigo-500" />
  </button>
);