
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Person } from '../types';

interface LuckyDrawProps {
  participants: Person[];
}

const LuckyDraw: React.FC<LuckyDrawProps> = ({ participants }) => {
  const [availableList, setAvailableList] = useState<Person[]>([...participants]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [winner, setWinner] = useState<Person | null>(null);
  const [allowRepeat, setAllowRepeat] = useState(false);
  const [history, setHistory] = useState<Person[]>([]);
  const [confetti, setConfetti] = useState<number[]>([]);

  const spinInterval = useRef<number | null>(null);

  useEffect(() => {
    // Reset available list if participants change or allowRepeat changes
    if (!allowRepeat) {
      setAvailableList([...participants].filter(p => !history.some(h => h.id === p.id)));
    } else {
      setAvailableList([...participants]);
    }
  }, [participants, allowRepeat, history]);

  const startDraw = () => {
    if (isSpinning) return;
    if (availableList.length === 0) {
      alert('所有人都已經中獎過囉！請重設歷史紀錄或開啟重複抽取。');
      return;
    }

    setIsSpinning(true);
    setWinner(null);
    setConfetti([]);

    let counter = 0;
    const duration = 2000; // 2 seconds spin
    const intervalTime = 80;

    spinInterval.current = window.setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % availableList.length);
      counter += intervalTime;

      if (counter >= duration) {
        finishDraw();
      }
    }, intervalTime);
  };

  const finishDraw = () => {
    if (spinInterval.current) clearInterval(spinInterval.current);

    const randomIndex = Math.floor(Math.random() * availableList.length);
    const selectedWinner = availableList[randomIndex];
    
    setWinner(selectedWinner);
    setIsSpinning(false);
    setHistory(prev => [selectedWinner, ...prev]);
    
    // Confetti effect
    setConfetti(Array.from({ length: 50 }, (_, i) => i));
  };

  const resetHistory = () => {
    setHistory([]);
    setWinner(null);
    setAvailableList([...participants]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column: Draw Control */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[500px]">
        {/* Background Animation Decorations */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2 uppercase">Lucky Draw</h2>
          <p className="text-slate-400 font-medium">點擊下方按鈕開始隨機抽取幸運兒</p>
        </div>

        {/* The Display Card */}
        <div className={`
          relative w-full max-w-sm aspect-video rounded-3xl border-4 flex items-center justify-center mb-10 transition-all duration-500
          ${isSpinning ? 'border-indigo-400 bg-indigo-50 shadow-2xl scale-105' : 
            winner ? 'border-amber-400 bg-amber-50 shadow-2xl scale-110' : 'border-slate-100 bg-slate-50'}
        `}>
          {isSpinning ? (
            <div className="text-4xl font-black text-indigo-600 animate-pulse">
              {availableList[currentIndex]?.name}
            </div>
          ) : winner ? (
            <div className="text-center animate-in zoom-in-75 duration-300">
              <div className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-2">WINNER</div>
              <div className="text-5xl font-black text-slate-900 mb-1">{winner.name}</div>
              <div className="text-amber-500 text-sm">恭喜中獎！</div>
            </div>
          ) : (
            <div className="text-slate-300 text-xl font-medium">等待開始...</div>
          )}

          {/* Confetti Elements */}
          {confetti.map((c) => (
            <div 
              key={c}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
                backgroundColor: ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#818cf8', '#c084fc'][Math.floor(Math.random() * 6)],
                animationDelay: `${Math.random() * 2}s`
              }}
            ></div>
          ))}
        </div>

        <div className="flex flex-col items-center space-y-6 w-full max-w-sm">
          <button
            onClick={startDraw}
            disabled={isSpinning || availableList.length === 0}
            className={`
              w-full py-4 rounded-2xl font-bold text-xl transition-all shadow-xl
              ${isSpinning ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 
                availableList.length === 0 ? 'bg-slate-100 text-slate-300' : 
                'bg-indigo-600 hover:bg-indigo-700 text-white transform hover:-translate-y-1 active:scale-95'}
            `}
          >
            {isSpinning ? '正在抽取...' : '開始抽籤'}
          </button>

          <div className="flex items-center space-x-6">
            <label className="flex items-center cursor-pointer group">
              <input 
                type="checkbox" 
                checked={allowRepeat} 
                onChange={(e) => setAllowRepeat(e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 mr-2 transition"
              />
              <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-800 transition">允許重複抽中</span>
            </label>
            <div className="h-4 w-px bg-slate-200"></div>
            <span className="text-sm text-slate-400 font-medium">
              目前候選名單：<span className="text-slate-700 font-bold">{availableList.length}</span> 人
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: History */}
      <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col h-full overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 flex items-center">
            <i className="fas fa-history mr-2 text-indigo-500"></i>
            中獎紀錄 ({history.length})
          </h3>
          <button 
            onClick={resetHistory}
            className="text-xs text-red-500 hover:text-red-700 font-bold uppercase transition"
          >
            清除紀錄
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
          {history.length === 0 ? (
            <div className="text-center py-10">
              <i className="fas fa-ghost text-slate-100 text-4xl mb-2"></i>
              <p className="text-slate-300 text-sm">尚無紀錄</p>
            </div>
          ) : (
            history.map((person, idx) => (
              <div 
                key={`${person.id}-${history.length - idx}`} 
                className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100 group animate-in slide-in-from-right-4 duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 mr-3">
                  {history.length - idx}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-slate-700">{person.name}</div>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default LuckyDraw;
