
import React, { useState, useRef, useMemo } from 'react';
import { Person } from '../types';

interface NameListInputProps {
  onUpdate: (names: Person[]) => void;
  initialNames: Person[];
}

const MOCK_NAMES = [
  "王小明", "李大華", "張美麗", "林書豪", "陳大文", 
  "周杰倫", "蔡依林", "郭台銘", "徐重仁", "張忠謀",
  "黃仁勳", "蘇姿丰", "馬雲", "馬斯克", "比爾蓋茲",
  "賈伯斯", "庫克", "佩吉", "布林", "扎克伯格"
];

const NameListInput: React.FC<NameListInputProps> = ({ onUpdate, initialNames }) => {
  const [inputText, setInputText] = useState(initialNames.map(p => p.name).join('\n'));
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 偵測重複姓名
  const duplicateInfo = useMemo(() => {
    const names = inputText.split('\n').map(n => n.trim()).filter(n => n.length > 0);
    const seen = new Set<string>();
    const dups = new Set<string>();
    names.forEach(name => {
      if (seen.has(name)) dups.add(name);
      seen.add(name);
    });
    return {
      hasDuplicates: dups.size > 0,
      count: dups.size,
      duplicateNames: Array.from(dups)
    };
  }, [inputText]);

  const processNames = (text: string) => {
    setInputText(text);
    const lines = text.split('\n');
    const processed: Person[] = lines
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .map((name, index) => ({
        id: `person-${Date.now()}-${index}`,
        name
      }));
    onUpdate(processed);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    processNames(e.target.value);
  };

  const loadMockData = () => {
    const text = MOCK_NAMES.join('\n');
    processNames(text);
  };

  const removeDuplicates = () => {
    const names = inputText.split('\n').map(n => n.trim()).filter(n => n.length > 0);
    const uniqueNames = Array.from(new Set(names));
    processNames(uniqueNames.join('\n'));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      // Basic CSV support: split by comma or newline
      const extractedNames = content.replace(/,/g, '\n');
      processNames(extractedNames);
    };
    reader.readAsText(file);
  };

  const clearInput = () => {
    setInputText('');
    onUpdate([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      {/* 重複警告區 */}
      {duplicateInfo.hasDuplicates && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center text-rose-800">
            <i className="fas fa-exclamation-triangle mr-3"></i>
            <div>
              <p className="text-sm font-bold">偵測到重複姓名</p>
              <p className="text-xs opacity-80">共有 {duplicateInfo.count} 個姓名重複：{duplicateInfo.duplicateNames.slice(0, 3).join(', ')}{duplicateInfo.duplicateNames.length > 3 ? '...' : ''}</p>
            </div>
          </div>
          <button 
            onClick={removeDuplicates}
            className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg transition shadow-sm"
          >
            一鍵移除重複
          </button>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-slate-700">
              手動輸入姓名 (一人一行)
            </label>
            <button 
              onClick={loadMockData}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-bold flex items-center"
            >
              <i className="fas fa-magic mr-1"></i>
              載入範例名單
            </button>
          </div>
          <textarea
            value={inputText}
            onChange={handleTextChange}
            placeholder="例如：&#10;王小明&#10;李大華&#10;張美麗"
            className="w-full h-64 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition resize-none font-mono text-sm bg-slate-50"
          ></textarea>
        </div>

        <div className="md:w-72 flex flex-col space-y-4">
          <div className="p-4 border-2 border-dashed border-slate-200 rounded-xl bg-white hover:border-indigo-400 transition cursor-pointer flex flex-col items-center justify-center text-center group"
               onClick={() => fileInputRef.current?.click()}>
            <i className="fas fa-file-csv text-3xl text-slate-300 group-hover:text-indigo-400 mb-3 transition"></i>
            <span className="text-sm font-medium text-slate-600">上傳 CSV / 文字檔</span>
            <span className="text-xs text-slate-400 mt-1">支援 .csv, .txt 格式</span>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept=".csv,.txt" 
              className="hidden" 
            />
          </div>

          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
            <h4 className="text-sm font-bold text-amber-800 mb-1 flex items-center">
              <i className="fas fa-lightbulb mr-2"></i>
              快速提示
            </h4>
            <ul className="text-xs text-amber-700 space-y-1 list-disc pl-4">
              <li>您可以直接從 Excel 貼上姓名欄位</li>
              <li>CSV 檔案只需包含姓名即可</li>
              <li>點擊「載入範例」可快速體驗功能</li>
            </ul>
          </div>

          <button
            onClick={clearInput}
            className="w-full py-3 border border-slate-200 text-slate-500 rounded-xl hover:bg-slate-50 font-medium transition flex items-center justify-center"
          >
            <i className="fas fa-trash-alt mr-2"></i>
            清空輸入
          </button>
        </div>
      </div>
    </div>
  );
};

export default NameListInput;
