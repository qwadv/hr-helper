
import React, { useState, useMemo } from 'react';
import { Person, Group } from '../types';

interface GroupingProps {
  participants: Person[];
}

const Grouping: React.FC<GroupingProps> = ({ participants }) => {
  const [groupSize, setGroupSize] = useState<number>(Math.max(2, Math.floor(participants.length / 2) || 2));
  const [groups, setGroups] = useState<Group[]>([]);
  const [isCalculated, setIsCalculated] = useState(false);

  // Helper to shuffle participants list
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleGenerate = () => {
    const shuffled = shuffleArray<Person>(participants);
    const newGroups: Group[] = [];
    
    for (let i = 0; i < shuffled.length; i += groupSize) {
      newGroups.push({
        id: Math.floor(i / groupSize) + 1,
        members: shuffled.slice(i, i + groupSize),
        name: `第 ${Math.floor(i / groupSize) + 1} 組`
      });
    }

    setGroups(newGroups);
    setIsCalculated(true);
  };

  const downloadCSV = () => {
    if (groups.length === 0) return;

    // Header row
    let csvContent = "\uFEFF组別,姓名\n"; // Adding BOM for Excel UTF-8 support

    groups.forEach(group => {
      group.members.forEach(member => {
        csvContent += `${group.name},${member.name}\n`;
      });
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `分組結果_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const colors = [
    'bg-blue-500', 'bg-emerald-500', 'bg-indigo-500', 
    'bg-amber-500', 'bg-rose-500', 'bg-purple-500', 
    'bg-teal-500', 'bg-orange-500', 'bg-cyan-500'
  ];

  return (
    <div className="space-y-8">
      {/* Configuration Section */}
      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <div className="flex flex-col md:flex-row items-end gap-6">
          <div className="flex-1 space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center">
              <i className="fas fa-user-friends mr-2 text-indigo-500"></i>
              每組人數設定
            </label>
            <div className="flex items-center space-x-4">
              <input 
                type="range" 
                min="2" 
                max={participants.length} 
                value={groupSize}
                onChange={(e) => setGroupSize(parseInt(e.target.value))}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="w-16 h-10 bg-indigo-50 rounded-lg flex items-center justify-center font-bold text-indigo-700 border border-indigo-100">
                {groupSize}
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-1 italic">
              將會生成約 {Math.ceil(participants.length / groupSize)} 組
            </p>
          </div>
          
          <button
            onClick={handleGenerate}
            className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition transform active:scale-95 flex items-center justify-center"
          >
            <i className="fas fa-magic mr-2"></i>
            自動分配名單
          </button>
        </div>
      </div>

      {/* Results Section */}
      {isCalculated && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-slate-800 flex items-center">
              <i className="fas fa-th-large mr-2 text-emerald-500"></i>
              分組結果 (共 {groups.length} 組)
            </h3>
            <button 
              onClick={downloadCSV}
              className="flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-semibold transition shadow-md"
            >
              <i className="fas fa-file-download mr-2"></i>
              下載分組記錄 (CSV)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {groups.map((group, idx) => (
              <div 
                key={group.id} 
                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition group animate-in zoom-in-95 duration-300"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className={`h-2 ${colors[idx % colors.length]}`}></div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-black text-slate-800">{group.name}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full uppercase tracking-tighter">
                      {group.members.length} 人
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    {group.members.map((member) => (
                      <div key={member.id} className="flex items-center group/item">
                        <div className={`w-1.5 h-1.5 rounded-full mr-3 ${colors[idx % colors.length]} opacity-50 group-hover/item:opacity-100 transition`}></div>
                        <span className="text-slate-600 text-sm font-medium">{member.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isCalculated && (
        <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
          <i className="fas fa-users text-slate-200 text-6xl mb-4"></i>
          <p className="text-slate-400 font-medium">點擊「自動分配名單」開始分組</p>
        </div>
      )}
    </div>
  );
};

export default Grouping;
