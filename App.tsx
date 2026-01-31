
import React, { useState, useEffect, useCallback } from 'react';
import { CalcMode, HistoryItem, Operation } from './types';
import Display from './components/Display';
import Keypad from './components/Keypad';
import History from './components/History';
import AiAssistant from './components/AiAssistant';

const App: React.FC = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [mode, setMode] = useState<CalcMode>(CalcMode.BASIC);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [lastResult, setLastResult] = useState<number | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  // Sync with keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAiOpen && document.activeElement?.tagName === 'TEXTAREA') return;

      const key = e.key;
      if (/[0-9.]/.test(key)) handleNumber(key);
      if (['+', '-', '*', '/'].includes(key)) handleOperator(key as Operation);
      if (key === 'Enter' || key === '=') calculate();
      if (key === 'Backspace') handleBackspace();
      if (key === 'Escape') clearAll();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [displayValue, waitingForOperand, expression, lastResult, isAiOpen]);

  const handleNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplayValue(num);
      setWaitingForOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? num : displayValue + num);
    }
  };

  const handleOperator = (op: Operation) => {
    const inputValue = parseFloat(displayValue);

    if (lastResult === null) {
      setLastResult(inputValue);
    } else if (!waitingForOperand) {
      // Potentially chain operations here but for simplicity we'll just set up for the next
    }

    setExpression(`${displayValue} ${op} `);
    setWaitingForOperand(true);
  };

  const calculate = () => {
    const fullExpr = expression + displayValue;
    try {
      // Using direct eval for simplicity, but in a real-world app use a math parser library like mathjs
      // We'll replace our custom operators with standard JS ones
      const evalSafe = fullExpr.replace(/×/g, '*').replace(/÷/g, '/');
      const result = eval(evalSafe);
      const resultStr = String(Number(result.toFixed(8)));
      
      const newHistory: HistoryItem = {
        id: crypto.randomUUID(),
        expression: fullExpr,
        result: resultStr,
        timestamp: Date.now()
      };

      setHistory(prev => [newHistory, ...prev].slice(0, 50));
      setDisplayValue(resultStr);
      setExpression('');
      setLastResult(null);
      setWaitingForOperand(true);
    } catch (e) {
      setDisplayValue('Error');
      setTimeout(() => setDisplayValue('0'), 1500);
    }
  };

  const handleBackspace = () => {
    if (displayValue.length > 1) {
      setDisplayValue(displayValue.slice(0, -1));
    } else {
      setDisplayValue('0');
    }
  };

  const clearAll = () => {
    setDisplayValue('0');
    setExpression('');
    setLastResult(null);
    setWaitingForOperand(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-purple-600 rounded-full blur-[120px]"></div>
      </div>

      <div className={`relative z-10 w-full max-w-4xl grid grid-cols-1 ${isAiOpen ? 'lg:grid-cols-[1fr,350px]' : ''} gap-6 transition-all duration-500 ease-in-out`}>
        
        {/* Main Calculator Card */}
        <div className="glass rounded-[32px] p-8 shadow-2xl flex flex-col gap-6 ring-1 ring-white/10">
          <header className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight text-white/90">LuminaCalc</h1>
            </div>
            
            <div className="flex bg-white/5 p-1 rounded-xl">
              <button 
                onClick={() => setMode(CalcMode.BASIC)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === CalcMode.BASIC ? 'bg-white/10 text-white shadow-sm' : 'text-white/40 hover:text-white/60'}`}
              >
                Basic
              </button>
              <button 
                onClick={() => setMode(CalcMode.SCIENTIFIC)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === CalcMode.SCIENTIFIC ? 'bg-white/10 text-white shadow-sm' : 'text-white/40 hover:text-white/60'}`}
              >
                Scientific
              </button>
            </div>
          </header>

          <Display expression={expression} value={displayValue} />
          
          <div className="flex gap-6 h-full min-h-[400px]">
            <div className="flex-grow">
              <Keypad 
                mode={mode} 
                onNumber={handleNumber} 
                onOperator={handleOperator} 
                onEqual={calculate} 
                onClear={clearAll}
                onBackspace={handleBackspace}
              />
            </div>
            <History history={history} onSelect={(val) => setDisplayValue(val)} />
          </div>

          <footer className="mt-4 flex justify-between items-center">
             <button 
              onClick={() => setIsAiOpen(!isAiOpen)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 rounded-2xl text-white font-semibold shadow-xl shadow-blue-900/20 transition-all hover:-translate-y-0.5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
              {isAiOpen ? 'Close Assistant' : 'AI Assistant'}
            </button>
            <div className="text-xs text-white/30 uppercase tracking-[0.2em]">Precision Engine v2.4</div>
          </footer>
        </div>

        {/* AI Assistant Sidebar */}
        {isAiOpen && (
          <AiAssistant 
            contextExpression={expression + displayValue} 
            onClose={() => setIsAiOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default App;
