
import React from 'react';
import { CalcMode, Operation } from '../types';

interface KeypadProps {
  mode: CalcMode;
  onNumber: (num: string) => void;
  onOperator: (op: Operation) => void;
  onEqual: () => void;
  onClear: () => void;
  onBackspace: () => void;
}

const Keypad: React.FC<KeypadProps> = ({ mode, onNumber, onOperator, onEqual, onClear, onBackspace }) => {
  const isScientific = mode === CalcMode.SCIENTIFIC;

  const btnClass = "btn-calc h-16 md:h-18 flex items-center justify-center rounded-2xl text-xl font-medium transition-all duration-200 select-none shadow-sm";
  const numBtn = `${btnClass} bg-white/5 hover:bg-white/10 text-white`;
  const opBtn = `${btnClass} bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 font-semibold`;
  const specialBtn = `${btnClass} bg-red-500/10 hover:bg-red-500/20 text-red-400`;
  const equalBtn = `${btnClass} bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40`;
  const sciBtn = `${btnClass} bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 text-sm`;

  return (
    <div className={`grid ${isScientific ? 'grid-cols-5' : 'grid-cols-4'} gap-4 h-full`}>
      {/* Scientific row 1 */}
      {isScientific && (
        <>
          <button onClick={() => onOperator('sin' as Operation)} className={sciBtn}>sin</button>
          <button onClick={() => onOperator('cos' as Operation)} className={sciBtn}>cos</button>
          <button onClick={() => onOperator('tan' as Operation)} className={sciBtn}>tan</button>
          <button onClick={() => onOperator('log' as Operation)} className={sciBtn}>log</button>
          <button onClick={() => onOperator('ln' as Operation)} className={sciBtn}>ln</button>
        </>
      )}

      {/* Main Grid */}
      <button onClick={onClear} className={specialBtn}>AC</button>
      <button onClick={onBackspace} className={specialBtn}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>
      </button>
      <button onClick={() => onOperator('%' as any)} className={opBtn}>%</button>
      <button onClick={() => onOperator('/')} className={opBtn}>÷</button>
      {isScientific && <button onClick={() => onOperator('sqrt')} className={sciBtn}>√</button>}

      <button onClick={() => onNumber('7')} className={numBtn}>7</button>
      <button onClick={() => onNumber('8')} className={numBtn}>8</button>
      <button onClick={() => onNumber('9')} className={numBtn}>9</button>
      <button onClick={() => onOperator('*')} className={opBtn}>×</button>
      {isScientific && <button onClick={() => onOperator('^')} className={sciBtn}>xʸ</button>}

      <button onClick={() => onNumber('4')} className={numBtn}>4</button>
      <button onClick={() => onNumber('5')} className={numBtn}>5</button>
      <button onClick={() => onNumber('6')} className={numBtn}>6</button>
      <button onClick={() => onOperator('-')} className={opBtn}>−</button>
      {isScientific && <button onClick={() => onNumber('π' as any)} className={sciBtn}>π</button>}

      <button onClick={() => onNumber('1')} className={numBtn}>1</button>
      <button onClick={() => onNumber('2')} className={numBtn}>2</button>
      <button onClick={() => onNumber('3')} className={numBtn}>3</button>
      <button onClick={() => onOperator('+')} className={opBtn}>+</button>
      {isScientific && <button onClick={() => onNumber('e' as any)} className={sciBtn}>e</button>}

      <button onClick={() => onNumber('0')} className={`${numBtn} ${isScientific ? 'col-span-1' : 'col-span-2'}`}>0</button>
      {!isScientific && <button onClick={() => onNumber('00')} className={numBtn}>00</button>}
      <button onClick={() => onNumber('.')} className={numBtn}>.</button>
      <button onClick={onEqual} className={`${equalBtn} ${isScientific ? 'col-span-2' : 'col-span-1'}`}>=</button>
    </div>
  );
};

export default Keypad;
