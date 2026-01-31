
export type Operation = '+' | '-' | '*' | '/' | '^' | 'sqrt' | 'sin' | 'cos' | 'tan' | 'log' | 'ln' | null;

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum CalcMode {
  BASIC = 'basic',
  SCIENTIFIC = 'scientific',
  AI = 'ai'
}
