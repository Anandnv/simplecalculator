
import React from 'react';

interface DisplayProps {
  expression: string;
  value: string;
}

const Display: React.FC<DisplayProps> = ({ expression, value }) => {
  return (
    <div className="bg-black/20 rounded-2xl p-6 flex flex-col items-end justify-end overflow-hidden ring-1 ring-white/5 shadow-inner min-h-[140px]">
      <div className="text-white/40 text-sm font-mono mb-2 h-6 tracking-wider">
        {expression}
      </div>
      <div className="text-white text-5xl md:text-6xl font-light tracking-tighter truncate w-full text-right font-mono">
        {value}
      </div>
    </div>
  );
};

export default Display;
