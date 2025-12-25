
import React, { useState, useCallback, useMemo } from 'react';
import { Person, ViewType } from './types';
import Header from './components/Header';
import NameListInput from './components/NameListInput';
import LuckyDraw from './components/LuckyDraw';
import Grouping from './components/Grouping';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('setup');
  const [names, setNames] = useState<Person[]>([]);

  const handleNamesUpdate = useCallback((newList: Person[]) => {
    setNames(newList);
  }, []);

  const clearData = () => {
    if (confirm('確定要清除所有名單資料嗎？')) {
      setNames([]);
      setActiveView('setup');
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <Header activeView={activeView} setView={setActiveView} hasNames={names.length > 0} />
      
      <main className="max-w-6xl mx-auto px-4 mt-8">
        {activeView === 'setup' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <i className="fas fa-users-cog mr-2 text-indigo-500"></i>
                名單設定
              </h2>
              <NameListInput initialNames={names} onUpdate={handleNamesUpdate} />
            </div>

            {names.length > 0 && (
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between">
                <div className="mb-4 md:mb-0">
                  <p className="text-indigo-800 font-medium text-lg">
                    已載入 <span className="text-indigo-600 font-bold">{names.length}</span> 位人員名單
                  </p>
                  <p className="text-indigo-500 text-sm italic">準備就緒，請選擇上方功能開始操作</p>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => setActiveView('lucky-draw')}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition shadow-md"
                  >
                    前往抽獎
                  </button>
                  <button 
                    onClick={() => setActiveView('grouping')}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold transition shadow-md"
                  >
                    前往分組
                  </button>
                  <button 
                    onClick={clearData}
                    className="px-4 py-2.5 bg-white border border-red-200 text-red-500 hover:bg-red-50 rounded-lg font-medium transition"
                  >
                    清除名單
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeView === 'lucky-draw' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {names.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl shadow-sm border">
                <p className="text-slate-500 mb-4 text-lg">尚未載入人員名單</p>
                <button onClick={() => setActiveView('setup')} className="text-indigo-600 font-bold hover:underline">去設定名單</button>
              </div>
            ) : (
              <LuckyDraw participants={names} />
            )}
          </div>
        )}

        {activeView === 'grouping' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {names.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl shadow-sm border">
                <p className="text-slate-500 mb-4 text-lg">尚未載入人員名單</p>
                <button onClick={() => setActiveView('setup')} className="text-indigo-600 font-bold hover:underline">去設定名單</button>
              </div>
            ) : (
              <Grouping participants={names} />
            )}
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 w-full bg-white/80 backdrop-blur-md border-t border-slate-200 py-4 text-center text-slate-400 text-sm">
        HR Pro Toolkit &copy; {new Date().getFullYear()} • 為效率而生的專業工具
      </footer>
    </div>
  );
};

export default App;
