
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private static ai: GoogleGenAI | null = null;

  private static getInstance() {
    if (!this.ai) {
      this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    }
    return this.ai;
  }

  static async askMathQuestion(prompt: string, contextExpression?: string) {
    const ai = this.getInstance();
    const systemInstruction = `You are LuminaCalc AI, a world-class mathematics tutor. 
    Explain concepts clearly, solve word problems step-by-step, and provide historical context for formulas if relevant. 
    Format your responses using Markdown for better readability. 
    Current math context if any: ${contextExpression || 'None'}`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });
      return response.text;
    } catch (error) {
      console.error('Gemini API Error:', error);
      return "I'm sorry, I encountered an error while processing your request. Please try again.";
    }
  }
}
