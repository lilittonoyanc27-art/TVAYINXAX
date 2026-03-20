import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  Trophy,
  Sparkles,
  ArrowRight,
  Star,
  Circle
} from 'lucide-react';

interface GameLevel {
  number: number;
  sentence: string;
  correct: string;
  options: string[];
}

const LEVELS: GameLevel[] = [
  {
    number: 5,
    sentence: "Messi tiene ____ balones",
    correct: "cinco",
    options: ["tres", "cinco", "ocho", "diez"]
  },
  {
    number: 8,
    sentence: "Messi tiene ____ balones",
    correct: "ocho",
    options: ["seis", "siete", "ocho", "nueve"]
  },
  {
    number: 3,
    sentence: "Tengo ____ manzanas",
    correct: "tres",
    options: ["una", "dos", "tres", "cuatro"]
  },
  {
    number: 10,
    sentence: "Hay ____ estrellas",
    correct: "diez",
    options: ["ocho", "nueve", "diez", "seis"]
  },
  {
    number: 4,
    sentence: "Hay ____ coches",
    correct: "cuatro",
    options: ["dos", "tres", "cuatro", "cinco"]
  },
  {
    number: 7,
    sentence: "Hay ____ libros",
    correct: "siete",
    options: ["seis", "siete", "ocho", "diez"]
  },
  {
    number: 1,
    sentence: "Hay ____ gato",
    correct: "un",
    options: ["un", "dos", "tres", "cuatro"]
  },
  {
    number: 5,
    sentence: "Hay ____ perros",
    correct: "cinco",
    options: ["tres", "cuatro", "cinco", "seis"]
  },
  {
    number: 9,
    sentence: "Hay ____ lápices",
    correct: "nueve",
    options: ["siete", "ocho", "nueve", "diez"]
  },
  {
    number: 2,
    sentence: "Hay ____ árboles",
    correct: "dos",
    options: ["uno", "dos", "tres", "cuatro"]
  }
];

export default function NumberGame() {
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentLevel = LEVELS[index];

  useEffect(() => {
    setSelectedOption(null);
    setFeedback(null);
  }, [index]);

  const handleOptionClick = (option: string) => {
    if (feedback) return;
    setSelectedOption(option);
  };

  const checkAnswer = () => {
    if (!selectedOption) return;
    
    if (selectedOption === currentLevel.correct) {
      setScore(s => s + 1);
      setFeedback({ isCorrect: true, message: 'Ճիշտ է: Հրաշալի է:' });
    } else {
      setFeedback({ isCorrect: false, message: `Սխալ է: Ճիշտ տարբերակն է՝ "${currentLevel.correct}"` });
    }
  };

  const handleNext = () => {
    if (index < LEVELS.length - 1) {
      setIndex(i => i + 1);
    } else {
      setIsFinished(true);
    }
  };

  const reset = () => {
    setIndex(0);
    setScore(0);
    setIsFinished(false);
    setSelectedOption(null);
    setFeedback(null);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
        <div className="max-w-2xl w-full bg-white rounded-[64px] p-12 md:p-20 border-4 border-slate-100 shadow-2xl text-center space-y-12">
          <div className="space-y-4">
            <div className="w-24 h-24 bg-indigo-500 rounded-[32px] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/30 mb-8">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-5xl font-black text-slate-900 uppercase tracking-tight">Խաղն ավարտվեց:</h2>
            <p className="text-2xl text-slate-500 font-medium">
              Դուք ավարտեցիք բոլոր մակարդակները <br/>
              <span className="text-indigo-600 font-black text-4xl">{score} / {LEVELS.length}</span> միավորով:
            </p>
          </div>

          <button 
            onClick={reset}
            className="w-full py-6 bg-indigo-600 text-white rounded-[32px] font-black text-2xl shadow-xl hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-4"
          >
            ՍԿՍԵԼ ՆՈՐԻՑ
            <RotateCcw className="w-8 h-8" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 pb-20">
      {/* Header */}
      <header className="bg-white border-b-4 border-indigo-100 p-6 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Star className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight leading-none">Խաղ: Լրացրու բացթողումը</h1>
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Թվեր և Առարկաներ</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-xs font-black text-slate-400 uppercase tracking-widest">
              ՄԻԱՎՈՐ: <span className="text-indigo-600">{score}</span>
            </div>
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-500 transition-all duration-300"
                style={{ width: `${((index + 1) / LEVELS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 md:p-12 space-y-12">
        {/* Task Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest">
              ԱՌԱՋԱԴՐԱՆՔ {index + 1} / {LEVELS.length}
            </div>
            <div className="space-y-2">
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest">Լրացրու նախադասությունը՝</p>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                «{currentLevel.sentence.replace('____', selectedOption || '____')}»
              </h2>
              <p className="text-indigo-600 font-bold italic">нужно заполнить пропуск</p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-64 h-64 bg-white rounded-[64px] border-8 border-indigo-500 shadow-2xl flex items-center justify-center">
              <span className="text-[120px] font-black text-indigo-600 leading-none">
                {currentLevel.number}
              </span>
            </div>
          </div>
        </div>

        {/* Options Pool */}
        <div className="grid grid-cols-2 gap-4 p-8 bg-slate-100/50 rounded-[48px] border-4 border-white shadow-xl">
          {currentLevel.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleOptionClick(option)}
              disabled={feedback !== null}
              className={`py-6 rounded-[32px] font-black text-2xl shadow-md border-4 transition-all active:scale-95 ${
                selectedOption === option 
                  ? 'bg-indigo-600 text-white border-indigo-400' 
                  : 'bg-white text-slate-700 border-transparent hover:border-indigo-200'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-6">
          {!feedback ? (
            <button
              onClick={checkAnswer}
              disabled={!selectedOption}
              className="w-full py-6 bg-slate-900 text-white rounded-[32px] font-black text-2xl shadow-xl hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ՍՏՈՒԳԵԼ
            </button>
          ) : (
            <div
              className={`p-8 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-6 ${feedback.isCorrect ? 'bg-emerald-50 border-4 border-emerald-100 text-emerald-700' : 'bg-rose-50 border-4 border-rose-100 text-rose-700'}`}
            >
              <div className="flex items-center gap-6">
                <div className={`w-16 h-16 rounded-3xl flex items-center justify-center ${feedback.isCorrect ? 'bg-emerald-500' : 'bg-rose-500'} text-white shadow-lg`}>
                  {feedback.isCorrect ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-black uppercase tracking-tight">{feedback.isCorrect ? 'Գերազանց է:' : 'Ուշադիր եղիր:'}</p>
                  <p className="text-lg font-bold opacity-80">{feedback.message}</p>
                </div>
              </div>
              <button 
                onClick={handleNext}
                className="px-12 py-5 bg-white rounded-[24px] shadow-xl font-black uppercase tracking-widest text-lg hover:shadow-2xl transition-all flex items-center gap-3 active:scale-95"
              >
                {index < LEVELS.length - 1 ? 'ՀԱՋՈՐԴԸ' : 'ԱՎԱՐՏԵԼ'}
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          )}
        </div>

        <footer className="text-center">
          <div className="flex items-center justify-center gap-2 text-slate-300 font-black uppercase tracking-[0.5em] text-xs">
            <Sparkles className="w-4 h-4" />
            ԳԱՅԱՆԵԻ ՀԱՄԱՐ
            <Sparkles className="w-4 h-4" />
          </div>
        </footer>
      </main>
    </div>
  );
}

