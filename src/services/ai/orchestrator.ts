import { GoogleGenAI } from '@google/genai';

export class AIOrchestrator {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'dummy' });
  }

  public async generateResponse(options: { prompt: string; context?: string; systemInstruction?: string }) {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'dummy') {
      return { 
        text: "Nnoo! I am Nneka. My connection to the spirit world (API Key) is currently missing. Please ask the developers to add the GEMINI_API_KEY to the server.", 
        providerUsed: 'GEMINI' 
      };
    }

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${options.systemInstruction}\n\nContext: ${options.context}\n\nUser: ${options.prompt}` }] }
        ]
      });

      return { text: response.text, providerUsed: 'GEMINI' };
    } catch (error) {
      console.error("Gemini Error:", error);
      return { text: "I apologize, but I am having trouble connecting to the cultural archives right now.", providerUsed: 'GEMINI' };
    }
  }
}
