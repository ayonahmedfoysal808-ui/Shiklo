import React, { useState, useEffect, useRef } from 'react';
import { Check, X, ArrowRight, Star, Volume2 } from 'lucide-react';
import { Lesson, LanguageConfig, MatchingQuestion } from '../types';

interface LessonRunnerProps {
  lesson: Lesson;
  language: LanguageConfig;
  onExit: () => void;
  onComplete: (lessonId: string) => void;
}

type Phase = 'vocabulary' | 'quiz' | 'completed';

// --- Simple Sound Engine using Web Audio API ---
const createAudioContext = () => {
  if (typeof window === 'undefined') return null;
  return new (window.AudioContext || (window as any).webkitAudioContext)();
};

const audioCtx = createAudioContext();

const playTone = (freq: number, type: OscillatorType, duration: number, startTime: number = 0) => {
  if (!audioCtx) return;
  // Resume context if suspended (browser policy)
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime + startTime);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(audioCtx.currentTime + startTime);
  
  // Smooth fade out
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime + startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + startTime + duration);
  
  osc.stop(audioCtx.currentTime + startTime + duration);
};

const sounds = {
  flip: () => {
    playTone(600, 'sine', 0.05);
  },
  correct: () => {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    playTone(523.25, 'sine', 0.1); // C5
    playTone(1046.50, 'sine', 0.3, 0.1); // C6
  },
  incorrect: () => {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    playTone(200, 'triangle', 0.1);
    playTone(100, 'triangle', 0.3, 0.1);
  },
  complete: () => {
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = 0.1;
    playTone(523.25, 'sine', 0.2, now);       // C5
    playTone(659.25, 'sine', 0.2, now + 0.15); // E5
    playTone(783.99, 'sine', 0.4, now + 0.3); // G5
    playTone(1046.50, 'sine', 0.6, now + 0.5); // C6
  }
};

// --- Text-to-Speech Helper ---
const speak = (text: string, languageId: string) => {
  if (!('speechSynthesis' in window)) return;
  
  // Cancel any currently playing speech
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Map internal IDs to BCP 47 language tags
  const langMap: Record<string, string> = {
    'japanese': 'ja-JP',
    'korean': 'ko-KR',
    'chinese': 'zh-CN',
    'german': 'de-DE',
  };
  
  utterance.lang = langMap[languageId] || 'en-US';
  utterance.rate = 0.8; // Speak slightly slower for clarity
  utterance.pitch = 1;
  
  window.speechSynthesis.speak(utterance);
};

const ExitModal = ({ onCancel, onConfirm }: { onCancel: () => void, onConfirm: () => void }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-6">
    <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-sm animate-pop-in">
      <h3 className="text-xl font-extrabold text-slate-800 mb-2">Exit Lesson?</h3>
      <p className="text-slate-500 mb-6 leading-relaxed">Are you sure you want to exit? Your progress in this lesson may not be saved.</p>
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={onCancel}
          className="px-4 py-3 rounded-xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={onConfirm}
          className="px-4 py-3 rounded-xl font-bold text-white bg-red-500 hover:bg-red-600 shadow-lg shadow-red-200"
        >
          Yes, exit
        </button>
      </div>
    </div>
  </div>
);

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  lesson,
  language,
  onExit,
  onComplete,
}) => {
  const [phase, setPhase] = useState<Phase>('vocabulary');
  const [currentVocabIndex, setCurrentVocabIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'incorrect'>('none');
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  
  // Matching Game State
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [solvedMatchIds, setSolvedMatchIds] = useState<string[]>([]);
  const [shuffledPairs, setShuffledPairs] = useState<{id: string, text: string, type: 'term'|'match', pairId: string}[]>([]);
  const [pendingMatchIds, setPendingMatchIds] = useState<[string, string] | null>(null);

  // Fill blank state
  const [textInput, setTextInput] = useState('');
  
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => { isMountedRef.current = false; };
  }, []);

  // ---------- Vocabulary Phase Handlers ----------
  const handleNextVocab = () => {
    sounds.flip();
    if (currentVocabIndex < lesson.vocab.length - 1) {
      setCurrentVocabIndex((prev) => prev + 1);
    } else {
      setPhase('quiz');
    }
  };

  const handlePrevVocab = () => {
    sounds.flip();
    if (currentVocabIndex > 0) {
      setCurrentVocabIndex((prev) => prev - 1);
    }
  };

  // ---------- Quiz Phase Logic ----------
  const currentQuestion = lesson.questions[currentQuestionIndex];

  useEffect(() => {
    if (phase === 'quiz' && currentQuestion?.type === 'matching') {
      const items: {id: string, text: string, type: 'term'|'match', pairId: string}[] = [];
      currentQuestion.pairs.forEach(p => {
        items.push({ id: p.id + '-term', text: p.term, type: 'term', pairId: p.id });
        items.push({ id: p.id + '-match', text: p.match, type: 'match', pairId: p.id });
      });
      setShuffledPairs(items.sort(() => Math.random() - 0.5));
      setSolvedMatchIds([]);
      setSelectedMatchId(null);
      setPendingMatchIds(null);
    }
    setTextInput('');
    setFeedback('none');
  }, [currentQuestionIndex, phase, currentQuestion]);


  const handleAnswer = (isCorrect: boolean) => {
    if (feedback !== 'none') return;

    if (isCorrect) {
      sounds.correct();
      setFeedback('correct');
    } else {
      sounds.incorrect();
      setFeedback('incorrect');
    }

    setTimeout(() => {
      if (!isMountedRef.current) return;
      
      if (currentQuestionIndex < lesson.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setFeedback('none');
      } else {
        sounds.complete();
        setPhase('completed');
        onComplete(lesson.id);
      }
    }, 1500);
  };

  const handleMCSelect = (option: string) => {
    if (currentQuestion.type !== 'multiple-choice') return;
    handleAnswer(option === currentQuestion.correctAnswer);
  };

  const handleMatchClick = (itemId: string, pairId: string) => {
    if (solvedMatchIds.includes(pairId)) return;
    if (pendingMatchIds) return; 
    
    sounds.flip();

    if (selectedMatchId === itemId) {
      setSelectedMatchId(null); 
      return;
    }

    if (!selectedMatchId) {
      setSelectedMatchId(itemId);
    } else {
      const firstId = selectedMatchId;
      setPendingMatchIds([firstId, itemId]);

      setTimeout(() => {
        if (!isMountedRef.current) return;
        
        const prevItem = shuffledPairs.find(i => i.id === firstId);
        if (prevItem && prevItem.pairId === pairId && prevItem.id !== itemId) {
          const newSolved = [...solvedMatchIds, pairId];
          setSolvedMatchIds(newSolved);
          sounds.correct();
          
          // Check if all pairs are solved
          const questionPairs = (currentQuestion as MatchingQuestion).pairs;
          if (newSolved.length === questionPairs.length) {
            setTimeout(() => {
              if (isMountedRef.current) handleAnswer(true);
            }, 500); 
          }
        } else {
          sounds.incorrect();
        }
        setPendingMatchIds(null);
        setSelectedMatchId(null);
      }, 600);
    }
  };

  const handleFillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentQuestion.type !== 'fill-blank') return;
    const normalize = (s: string) => s.toLowerCase().replace(/[.,!]/g, '').trim();
    const isCorrect = normalize(textInput) === normalize(currentQuestion.correctAnswer);
    handleAnswer(isCorrect);
  };

  if (phase === 'completed') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-fade-in bg-slate-50">
        <div className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center mb-6 animate-pop-in border-4 border-white shadow-xl">
          <Star className="w-16 h-16 text-yellow-500 fill-yellow-500 animate-pulse" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-800 mb-2 animate-slide-up">Lesson Complete!</h2>
        <div className="flex items-center space-x-2 text-yellow-600 font-bold text-xl mb-8 animate-slide-up bg-yellow-50 px-4 py-2 rounded-full border border-yellow-100">
           <span>+{lesson.xpReward} XP</span>
        </div>
        <button
          onClick={onExit}
          className={`w-full max-w-xs px-8 py-4 rounded-2xl text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 animate-slide-up ${language.color}`}
        >
          Continue
        </button>
      </div>
    );
  }

  if (phase === 'vocabulary') {
    const word = lesson.vocab[currentVocabIndex];
    return (
      <div className="flex flex-col h-screen bg-slate-50">
        <div className="flex justify-between items-center p-4">
          <button onClick={() => setShowExitConfirm(true)} className="p-2 bg-white rounded-full shadow-sm text-slate-400 hover:text-red-500 transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="px-3 py-1 bg-white rounded-full shadow-sm text-xs font-bold text-slate-400 uppercase tracking-widest">
            {currentVocabIndex + 1} / {lesson.vocab.length}
          </div>
          <div className="w-9" /> 
        </div>

        <div className="flex-grow flex items-center justify-center p-4">
          <div 
            key={currentVocabIndex}
            className="w-full max-w-sm aspect-[4/5] bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 flex flex-col items-center justify-center text-center relative animate-pop-in"
          >
             <div className="mb-6 flex flex-col items-center">
               <h2 className="text-5xl font-black text-slate-800 mb-2">{word.word}</h2>
               <button 
                 onClick={(e) => {
                   e.stopPropagation();
                   speak(word.word, language.id);
                 }}
                 className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors mt-2 active:scale-95"
               >
                 <Volume2 className="w-5 h-5" />
                 <span className="text-sm font-bold">Listen</span>
               </button>
               <div className="mt-4 inline-block px-4 py-1.5 bg-slate-50 rounded-lg text-slate-500 font-mono text-lg border border-slate-100">
                 {word.pronunciation}
               </div>
             </div>
             
             <div className={`text-2xl font-bold ${language.accentColor}`}>{word.translation}</div>
             {word.example && <p className="text-slate-400 text-sm mt-4 px-4 leading-relaxed">"{word.example}"</p>}
          </div>
        </div>

        <div className="p-6 pb-8">
          <button
            onClick={handleNextVocab}
            className={`w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg hover:shadow-xl transition-transform active:scale-95 flex items-center justify-center ${language.color}`}
          >
            {currentVocabIndex === lesson.vocab.length - 1 ? 'Start Quiz' : 'Next Word'}
            {currentVocabIndex < lesson.vocab.length - 1 && <ArrowRight className="w-5 h-5 ml-2" />}
          </button>
          {currentVocabIndex > 0 && (
             <button onClick={handlePrevVocab} className="w-full mt-3 py-2 text-slate-400 font-bold text-sm">Previous</button>
          )}
        </div>
        
        {showExitConfirm && <ExitModal onCancel={() => setShowExitConfirm(false)} onConfirm={onExit} />}
      </div>
    );
  }

  const progressPercentage = Math.min(
    100,
    ((currentQuestionIndex + (feedback !== 'none' ? 1 : 0)) / lesson.questions.length) * 100
  );

  return (
    <div className="flex flex-col h-screen bg-slate-50">
       <div className="px-4 pt-6 pb-2 bg-white shadow-sm z-10">
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => setShowExitConfirm(true)} className="text-slate-400">
            <X className="w-6 h-6" />
          </button>
          <div className="flex-grow mx-4 h-3 bg-slate-100 rounded-full overflow-hidden">
             <div className={`h-full transition-all duration-700 ease-out ${language.color}`} style={{ width: `${progressPercentage}%` }} />
          </div>
          <div className="w-6" />
        </div>
       </div>

       <div className="flex-grow overflow-y-auto p-4 flex flex-col items-center">
         <div key={currentQuestionIndex} className="w-full max-w-md animate-slide-in-right pb-20">
           <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center leading-snug">
             {currentQuestion.prompt}
           </h2>

           {currentQuestion.type === 'multiple-choice' && (
             <div className="space-y-3">
               {currentQuestion.options.map((opt) => {
                 let stateClass = "border-2 border-slate-200 bg-white hover:border-slate-300 shadow-sm";
                 if (feedback !== 'none') {
                   if (opt === currentQuestion.correctAnswer) stateClass = "border-2 border-green-500 bg-green-50 text-green-700";
                   else if (feedback === 'incorrect' && opt !== currentQuestion.correctAnswer) stateClass = "opacity-50 border-slate-200";
                 }
                 
                 return (
                   <button
                     key={opt}
                     onClick={() => handleMCSelect(opt)}
                     disabled={feedback !== 'none'}
                     className={`w-full p-4 rounded-2xl text-lg font-bold transition-all active:scale-95 ${stateClass}`}
                   >
                     {opt}
                   </button>
                 )
               })}
             </div>
           )}

           {currentQuestion.type === 'matching' && (
             <div className="grid grid-cols-2 gap-3">
               {shuffledPairs.map((item) => {
                 const isSolved = solvedMatchIds.includes(item.pairId);
                 const isSelected = selectedMatchId === item.id;
                 const isPending = pendingMatchIds?.includes(item.id);
                 
                 if (isSolved) return <div key={item.id} className="h-20" />;

                 let cardClass = "bg-white border-b-4 border-slate-200 active:border-b-0 active:translate-y-1";
                 if (isPending) cardClass = "bg-amber-50 border-amber-300 border-dashed animate-pulse";
                 else if (isSelected) cardClass = "bg-indigo-50 border-indigo-500 text-indigo-700 translate-y-1 border-b-0";

                 return (
                   <button
                     key={item.id}
                     onClick={() => handleMatchClick(item.id, item.pairId)}
                     className={`h-24 rounded-2xl text-lg font-bold transition-all shadow-sm flex items-center justify-center p-2 leading-tight ${cardClass}`}
                   >
                     {item.text}
                   </button>
                 );
               })}
             </div>
           )}

           {currentQuestion.type === 'fill-blank' && (
             <form onSubmit={handleFillSubmit} className="mt-8">
               <div className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-sm border border-slate-200">
                  <div className="flex flex-wrap justify-center items-baseline gap-2 mb-4">
                    {currentQuestion.sentencePrefix && <span className="text-xl text-slate-600">{currentQuestion.sentencePrefix}</span>}
                    <div className="relative">
                      <input
                        type="text"
                        autoFocus
                        disabled={feedback !== 'none'}
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                        className={`
                          border-b-4 bg-slate-50 text-2xl font-bold text-center w-40 outline-none py-2 rounded-t-lg transition-colors
                          ${feedback === 'correct' ? 'border-green-500 text-green-700 bg-green-50' : ''}
                          ${feedback === 'incorrect' ? 'border-red-500 text-red-700 bg-red-50' : 'border-slate-300 focus:border-indigo-500'}
                        `}
                      />
                    </div>
                    {currentQuestion.sentenceSuffix && <span className="text-xl text-slate-600">{currentQuestion.sentenceSuffix}</span>}
                  </div>
               </div>
               
               {feedback === 'none' && (
                  <button 
                    type="submit"
                    disabled={!textInput.trim()}
                    className={`w-full mt-6 py-4 rounded-2xl text-white font-bold text-lg shadow-lg active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all ${language.color}`}
                  >
                    Check
                  </button>
               )}
             </form>
           )}
         </div>
       </div>

       <div className={`fixed bottom-0 left-0 right-0 p-4 pt-6 rounded-t-3xl transition-transform duration-300 shadow-[0_-5px_20px_rgba(0,0,0,0.1)] z-20
          ${feedback === 'none' ? 'translate-y-full' : 'translate-y-0'}
          ${feedback === 'correct' ? 'bg-green-100' : 'bg-red-100'}
       `}>
          {feedback === 'correct' && (
            <div className="flex items-center justify-between text-green-800 mb-2">
              <div className="flex items-center font-black text-xl">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 shadow-sm">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
                Brilliant!
              </div>
            </div>
          )}
          {feedback === 'incorrect' && (
            <div className="text-red-800 mb-2">
              <div className="flex items-center font-black text-xl mb-1">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3 shadow-sm">
                  <X className="w-6 h-6 text-red-600" />
                </div>
                Not quite
              </div>
              <div className="pl-14 text-sm font-semibold opacity-90">
                Answer: <span className="underline decoration-2">{(currentQuestion as any).correctAnswer || "Try matching again"}</span>
              </div>
            </div>
          )}
       </div>
       
       {showExitConfirm && <ExitModal onCancel={() => setShowExitConfirm(false)} onConfirm={onExit} />}
    </div>
  );
};