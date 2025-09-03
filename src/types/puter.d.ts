interface AIMessage {
  content: string;
  role: 'user' | 'assistant' | 'system';
}

interface AIResponse {
  message: AIMessage;
  output_text?: string;
}

interface AIOptions {
  systemPrompt?: string;
  userPrompt?: string;
}

interface AI {
  chat(prompt: string, options?: AIOptions): Promise<AIResponse>;
}

interface Puter {
  ai: AI;
}

declare global {
  interface Window {
    puter?: Puter;
  }
  
  const puter: Puter | undefined;
}

export {};