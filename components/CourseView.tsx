import React from 'react';
import { ArrowLeft, CheckCircle, Lock, Play, Star, MapPin } from 'lucide-react';
import { LanguageConfig, Lesson } from '../types';

interface CourseViewProps {
  language: LanguageConfig;
  lessons: Lesson[];
  completedLessonIds: string[];
  onBack: () => void;
  onSelectLesson: (lesson: Lesson) => void;
}

export const CourseView: React.FC<CourseViewProps> = ({
  language,
  lessons,
  completedLessonIds,
  onBack,
  onSelectLesson,
}) => {
  return (
    <div className={`min-h-full pb-24 bg-gradient-to-b ${language.bgGradient}`}>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-4 py-4 border-b border-slate-100 flex items-center shadow-sm">
        <button 
          onClick={onBack}
          className="p-2 rounded-full hover:bg-slate-100 transition-colors mr-3"
        >
          <ArrowLeft className="w-6 h-6 text-slate-600" />
        </button>
        <div className="flex-grow">
          <h1 className="font-bold text-lg text-slate-800 flex items-center">
            <span className="mr-2 text-2xl">{language.flag}</span>
            {language.countryName}
          </h1>
        </div>
      </div>

      {/* Path Visualization */}
      <div className="max-w-md mx-auto px-4 py-8 relative">
        {/* Connecting Line */}
        <div className="absolute left-8 top-12 bottom-12 w-1 bg-slate-200 rounded-full ml-[1.6rem] -z-0" />

        <div className="space-y-8 relative z-10">
          {lessons.map((lesson, index) => {
            const isCompleted = completedLessonIds.includes(lesson.id);
            // Unlock next lesson if previous is done, or if it's the first lesson
            const isUnlocked = index === 0 || completedLessonIds.includes(lessons[index - 1].id);
            const isCurrent = isUnlocked && !isCompleted;

            return (
              <div 
                key={lesson.id}
                className="flex items-start group"
              >
                {/* Node on the path */}
                <div className="mr-4 mt-4 flex flex-col items-center">
                   <div 
                    className={`
                      w-14 h-14 rounded-full flex items-center justify-center border-4 shadow-lg transition-all z-10
                      ${isCompleted ? 'bg-green-500 border-green-200 text-white' : 
                        isCurrent ? `${language.color} border-white text-white scale-110 ring-4 ring-indigo-100` : 
                        'bg-slate-200 border-slate-100 text-slate-400'}
                    `}
                   >
                     {isCompleted ? <CheckCircle className="w-6 h-6" /> : 
                      isCurrent ? <Play className="w-6 h-6 fill-current" /> :
                      <Lock className="w-5 h-5" />}
                   </div>
                </div>

                {/* Card */}
                <button
                  onClick={() => isUnlocked && onSelectLesson(lesson)}
                  disabled={!isUnlocked}
                  className={`
                    flex-grow text-left p-5 rounded-2xl border-b-4 transition-all active:scale-95
                    ${isCurrent 
                      ? 'bg-white shadow-xl border-slate-200 translate-x-1' 
                      : isCompleted
                        ? 'bg-white/80 shadow-sm border-slate-100 opacity-80'
                        : 'bg-slate-100 border-transparent opacity-60'
                    }
                  `}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-bold text-lg leading-tight ${isCurrent ? 'text-slate-800' : 'text-slate-600'}`}>
                      {lesson.title}
                    </h3>
                  </div>
                  <p className="text-slate-500 text-sm mb-3 line-clamp-2">{lesson.description}</p>
                  
                  <div className="flex items-center text-xs font-bold text-amber-500 bg-amber-50 w-fit px-2 py-1 rounded-lg">
                    <Star className="w-3 h-3 mr-1 fill-amber-500" />
                    +{lesson.xpReward} XP
                  </div>
                </button>
              </div>
            );
          })}

          {/* End of Path Node */}
          <div className="flex items-center mt-8 opacity-50">
            <div className="w-14 flex justify-center mr-4 ml-[1.6rem]">
               <MapPin className="w-8 h-8 text-slate-300" />
            </div>
            <div className="text-slate-400 font-bold italic">
              More lessons coming soon...
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};