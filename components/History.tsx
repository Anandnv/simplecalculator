
import React from 'react';
import { HistoryItem } from '../types';

interface HistoryProps {
  history: HistoryItem[];
  onSelect: (val: string) => void;
}

const History: React.FC<HistoryProps> = ({ history, onSelect }) => {
  return (
    <div className="hidden md:flex flex-col w-48 border-l border-white/5 pl-6">
      <h3 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">History</h3>
      <div className="flex flex-col gap-4 overflow-y-auto pr-2 max-h-[400px]">
        {history.length === 0 ? (
          <div className="text-white/20 text-xs italic">No activity yet</div>
        ) : (
          history.map(item => (
            <button 
              key={item.id}
              onClick={() => onSelect(item.result)}
              className="text-right group hover:bg-white/5 p-2 rounded-xl transition-all"
            >
              <div className="text-white/30 text-[10px] truncate mb-1 group-hover:text-white/50">{item.expression}</div>
              <div className="text-white/80 text-sm font-mono font-medium group-hover:text-white">= {item.result}</div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
