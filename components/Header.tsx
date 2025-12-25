
import React from 'react';
import { ViewType } from '../types';

interface HeaderProps {
  activeView: ViewType;
  setView: (view: ViewType) => void;
  hasNames: boolean;
}

const Header: React.FC<HeaderProps> = ({ activeView, setView, hasNames }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex items-center cursor-pointer" onClick={() => setView('setup')}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white mr-3 shadow-indigo-200 shadow-lg">
            <i className="fas fa-bolt text-lg"></i>
          </div>
          <div>
            <h1 className="font-bold text-slate-800 leading-none">HR Toolkit</h1>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Efficiency First</span>
          </div>
        </div>

        <div className="hidden md:flex space-x-1">
          <NavItem 
            active={activeView === 'setup'} 
            onClick={() => setView('setup')}
            icon="fa-list-ul"
            label="名單導入"
          />
          <NavItem 
            active={activeView === 'lucky-draw'} 
            onClick={() => setView('lucky-draw')}
            icon="fa-trophy"
            label="獎品抽籤"
            disabled={!hasNames && activeView !== 'setup'}
          />
          <NavItem 
            active={activeView === 'grouping'} 
            onClick={() => setView('grouping')}
            icon="fa-layer-group"
            label="自動分組"
            disabled={!hasNames && activeView !== 'setup'}
          />
        </div>

        <div className="flex md:hidden">
            <button className="text-slate-500 p-2">
                <i className="fas fa-bars text-xl"></i>
            </button>
        </div>
      </div>
    </nav>
  );
};

const NavItem: React.FC<{ 
  active: boolean; 
  onClick: () => void; 
  icon: string; 
  label: string;
  disabled?: boolean;
}> = ({ active, onClick, icon, label, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      flex items-center px-4 py-2 rounded-lg transition-all duration-200
      ${active ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'}
      ${disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
    `}
  >
    <i className={`fas ${icon} mr-2 text-sm`}></i>
    {label}
  </button>
);

export default Header;
