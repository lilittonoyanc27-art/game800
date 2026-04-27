import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  Play, 
  User,
  ChevronRight,
  Zap,
  CheckCircle2,
  XCircle,
  Circle
} from 'lucide-react';
import { BOWLING_QUESTIONS } from './constants';

type Player = 'Gor' | 'Gayane';

const Pin = ({ active }: { active: boolean }) => (
  <motion.div
    animate={active ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0, y: 10, rotate: 15 }}
    className="relative flex flex-col items-center"
  >
    <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full ${active ? 'bg-white shadow-lg' : 'bg-slate-700'} border-b-4 border-slate-300 transition-colors`} />
    <div className={`w-4 h-2 md:w-6 md:h-3 ${active ? 'bg-rose-500' : 'bg-slate-700'} mt-0.5 rounded-sm`} />
    <div className={`w-8 h-12 md:w-10 md:h-14 bg-white rounded-t-full rounded-b-lg ${active ? 'bg-white shadow-xl' : 'bg-slate-700/50'} border-b-4 border-slate-300`} />
  </motion.div>
);

export default function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
  const [currentPlayer, setCurrentPlayer] = useState<Player>('Gor');
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isStriking, setIsStriking] = useState(false);

  const shuffledQuestions = useMemo(() => {
    return [...BOWLING_QUESTIONS].sort(() => Math.random() - 0.5);
  }, [gameState === 'playing']);

  const currentQuestion = shuffledQuestions[currentIndex];
  const totalQuestions = shuffledQuestions.length;

  const handleAnswer = (choice: string) => {
    if (feedback) return;

    if (choice === currentQuestion.target) {
      setFeedback('correct');
      setIsStriking(true);
      setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + 1 }));
      
      setTimeout(() => {
        setIsStriking(false);
        if (currentIndex >= totalQuestions - 1) {
          setGameState('end');
        } else {
          setCurrentIndex(i => i + 1);
          setCurrentPlayer(prev => prev === 'Gor' ? 'Gayane' : 'Gor');
          setFeedback(null);
        }
      }, 1800);
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        if (currentIndex >= totalQuestions - 1) {
          setGameState('end');
        } else {
          setCurrentIndex(i => i + 1);
          setCurrentPlayer(prev => prev === 'Gor' ? 'Gayane' : 'Gor');
          setFeedback(null);
        }
      }, 1500);
    }
  };

  const restart = () => {
    setScores({ Gor: 0, Gayane: 0 });
    setCurrentIndex(0);
    setCurrentPlayer('Gor');
    setFeedback(null);
    setGameState('playing');
  };

  const getWinnerText = () => {
    if (scores.Gor > scores.Gayane) return "ԳՈՌԸ ՀԱՂԹԵՑ!";
    if (scores.Gayane > scores.Gor) return "ԳԱՅԱՆԵՆ ՀԱՂԹԵՑ!";
    return "ՈՉ-ՈՔԻ!";
  };

  return (
    <div className="min-h-screen bg-[#0f172a] font-sans text-white overflow-hidden flex flex-col items-center justify-center p-4">
      
      <AnimatePresence mode="wait">
        {gameState === 'start' && (
          <motion.div 
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="z-10 text-center max-w-lg w-full"
          >
             <div className="mb-8 flex justify-center gap-4">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                   <Circle className="w-12 h-12 text-white fill-white" />
                </div>
                <div className="w-20 h-20 bg-pink-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce [animation-delay:0.2s]">
                   <Circle className="w-12 h-12 text-white fill-white" />
                </div>
             </div>
             <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter italic uppercase text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500">ԲՈՈՒԼԻՆԳ</h1>
             <p className="text-blue-400 font-black uppercase tracking-[0.4em] mb-12 text-sm">ԳՈՌ vs ԳԱՅԱՆԵ</p>
             
             <div className="flex justify-center gap-12 mb-12">
                <div className="space-y-2">
                   <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg border-2 border-blue-400">
                      <User className="w-8 h-8" />
                   </div>
                   <div className="font-black text-blue-400">ԳՈՌ</div>
                </div>
                <div className="space-y-2">
                   <div className="w-16 h-16 bg-pink-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg border-2 border-pink-400">
                      <User className="w-8 h-8" />
                   </div>
                   <div className="font-black text-pink-400">ԳԱՅԱՆԵ</div>
                </div>
             </div>

             <button 
               onClick={() => setGameState('playing')}
               className="w-full py-6 bg-white text-slate-900 rounded-full font-black text-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center justify-center gap-4 border-b-8 border-slate-300"
             >
                <Play className="w-8 h-8 fill-slate-900" />
                ՍԿՍԵԼ ԽԱՂԸ
             </button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 w-full max-w-4xl flex flex-col h-full"
          >
             {/* Scoreboard */}
             <div className="flex justify-between items-center mb-8 px-4">
                <div className="flex items-center gap-4 p-4 bg-blue-900/30 rounded-3xl border border-blue-500/20 backdrop-blur-md">
                   <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center"><User className="w-6 h-6" /></div>
                   <div>
                      <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Գոռ</div>
                      <div className="text-2xl font-black">{scores.Gor}</div>
                   </div>
                </div>

                <div className="p-4 bg-slate-800/50 rounded-2xl border border-white/5 text-center">
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Հարց</div>
                   <div className="text-xl font-black">{currentIndex + 1} / {totalQuestions}</div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-pink-900/30 rounded-3xl border border-pink-500/20 backdrop-blur-md">
                   <div className="text-right">
                      <div className="text-[10px] font-black text-pink-400 uppercase tracking-widest">Գայանե</div>
                      <div className="text-2xl font-black">{scores.Gayane}</div>
                   </div>
                   <div className="w-10 h-10 bg-pink-500 rounded-xl flex items-center justify-center"><User className="w-6 h-6" /></div>
                </div>
             </div>

             {/* Bowling Alley */}
             <div className="bg-slate-800/30 rounded-[3rem] p-8 mb-8 border border-white/5 relative flex flex-col items-center">
                <div className="grid grid-cols-4 gap-4 md:gap-8 mb-12">
                   <Pin active={!isStriking} />
                   <Pin active={!isStriking} />
                   <Pin active={!isStriking} />
                   <Pin active={!isStriking} />
                </div>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                   <motion.div
                     animate={isStriking ? { y: -200, scale: 0.5, rotate: 360 } : { y: 0, scale: 1 }}
                     transition={{ duration: 0.8, ease: "easeIn" }}
                     className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-2xl relative ${currentPlayer === 'Gor' ? 'bg-blue-600' : 'bg-pink-600'}`}
                   >
                      <div className="absolute top-4 left-4 w-3 h-3 bg-black/20 rounded-full" />
                      <div className="absolute top-4 right-4 w-3 h-3 bg-black/20 rounded-full" />
                      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-3 h-3 bg-black/20 rounded-full" />
                   </motion.div>
                </div>
                
                <div className="h-40 w-full" /> {/* Spacer for ball animation */}
             </div>

             {/* Question Card */}
             <div className="flex flex-col items-center">
                <motion.div 
                  key={currentPlayer}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className={`px-6 py-2 rounded-full mb-6 font-black uppercase tracking-widest text-xs border ${currentPlayer === 'Gor' ? 'bg-blue-500 border-blue-400' : 'bg-pink-500 border-pink-400'}`}
                >
                   Հերթը՝ {currentPlayer === 'Gor' ? 'Գոռի' : 'Գայանեի'}
                </motion.div>

                <AnimatePresence mode="wait">
                   <motion.div 
                     key={currentIndex}
                     initial={{ scale: 0.95, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     exit={{ scale: 1.05, opacity: 0 }}
                     className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[3.5rem] w-full text-center relative overflow-hidden"
                   >
                      <h2 className="text-3xl md:text-5xl font-black mb-4 italic tracking-tight uppercase leading-tight">
                        "{currentQuestion.prompt}"
                      </h2>
                      <p className="text-slate-500 font-bold mb-10 italic">({currentQuestion.translation})</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         {currentQuestion.choices.map(choice => (
                           <button
                             key={choice}
                             onClick={() => handleAnswer(choice)}
                             disabled={!!feedback}
                             className={`py-5 md:py-6 rounded-3xl font-black text-xl md:text-2xl transition-all border-b-8 shadow-xl uppercase italic ${
                               feedback === 'correct' && currentQuestion.target === choice
                               ? 'bg-emerald-500 text-white border-emerald-700'
                               : feedback === 'incorrect' && currentQuestion.target !== choice
                               ? 'bg-rose-500 text-white border-rose-700 opacity-50'
                               : 'bg-white text-slate-900 border-slate-300 hover:scale-[1.02] active:scale-95'
                             }`}
                           >
                              {choice}
                           </button>
                         ))}
                      </div>

                      {/* Feedback Overlay */}
                      <AnimatePresence>
                         {feedback && (
                           <motion.div 
                             initial={{ opacity: 0 }}
                             animate={{ opacity: 1 }}
                             exit={{ opacity: 0 }}
                             className={`absolute inset-0 z-30 flex flex-col items-center justify-center backdrop-blur-sm ${feedback === 'correct' ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}
                           >
                              {feedback === 'correct' ? (
                                <div className="flex flex-col items-center">
                                   <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }}>
                                      <Zap className="w-20 h-20 text-emerald-500 fill-emerald-500" />
                                   </motion.div>
                                   <div className="text-4xl font-black uppercase italic mt-4">ՍԹՐԱՅՔ! (ԱՌԱՋ)</div>
                                </div>
                              ) : (
                                <div className="flex flex-col items-center">
                                   <XCircle className="w-20 h-20 text-rose-500" />
                                   <div className="text-4xl font-black uppercase italic mt-4">ՎՐԻՊՈՒՄ! (ԿԱՆԳԱՌ)</div>
                                   <div className="text-white/60 font-bold mt-2">Ճիշտ պատասխանն է `{currentQuestion.target}`</div>
                                </div>
                              )}
                           </motion.div>
                         )}
                      </AnimatePresence>
                   </motion.div>
                </AnimatePresence>
             </div>
          </motion.div>
        )}

        {gameState === 'end' && (
          <motion.div 
            key="end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center max-w-lg w-full"
          >
             <div className="bg-slate-900/80 backdrop-blur-2xl p-12 md:p-16 rounded-[5rem] border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-3 bg-gradient-to-r from-blue-500 via-pink-500 to-blue-500 animate-gradient" />
                
                <Trophy className="w-24 h-24 md:w-32 md:h-32 text-yellow-400 mx-auto mb-8 animate-pulse shadow-[0_0_50px_rgba(250,204,21,0.3)]" />
                
                <h1 className="text-4xl md:text-6xl font-black mb-4 italic tracking-tighter uppercase leading-none">
                   {getWinnerText()}
                </h1>
                <p className="text-slate-500 font-bold mb-12 uppercase tracking-widest text-xs">Խաղն ավարտված է</p>

                <div className="grid grid-cols-2 gap-8 mb-16">
                   <div className="p-6 bg-blue-500/10 rounded-3xl border border-blue-500/20">
                      <div className="text-4xl font-black text-blue-400 mb-1">{scores.Gor}</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Գոռ</div>
                   </div>
                   <div className="p-6 bg-pink-500/10 rounded-3xl border border-pink-500/20">
                      <div className="text-4xl font-black text-pink-400 mb-1">{scores.Gayane}</div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Գայանե</div>
                   </div>
                </div>

                <button 
                  onClick={restart}
                  className="w-full py-6 bg-white text-slate-900 rounded-full font-black text-2xl hover:scale-105 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-4"
                >
                  <RotateCcw className="w-8 h-8" />
                  ՆՈՐԻՑ ԽԱՂԱԼ
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Bowling Pins in Background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] overflow-hidden -z-10">
         {[...Array(12)].map((_, i) => (
           <motion.div
             key={i}
             initial={{ x: Math.random() * 100 + "%", y: Math.random() * 100 + "%", rotate: Math.random() * 360 }}
             animate={{ y: ["-10%", "110%"], rotate: 360 }}
             transition={{ duration: Math.random() * 30 + 20, repeat: Infinity, ease: "linear" }}
             className="absolute"
           >
              <div className="w-12 h-20 bg-white rounded-full" />
           </motion.div>
         ))}
      </div>
    </div>
  );
}
