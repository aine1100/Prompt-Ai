interface AIResponse {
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
  const puter: Puter;
}