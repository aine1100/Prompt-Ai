// Puter is loaded via script tag and available globally

export type EnhancementMode = "professional" | "creative" | "seo" | "concise";

export async function enhancePrompt(prompt: string, mode: EnhancementMode): Promise<string> {
  if (!prompt.trim()) {
    throw new Error("Prompt cannot be empty");
  }

  let instruction = "";
  
  switch (mode) {
    case "professional":
      instruction = "Rewrite the prompt in a clear, formal, and professional style. Make it more structured and business-appropriate.";
      break;
    case "creative":
      instruction = "Rewrite the prompt with more creativity and engaging language. Add vivid descriptions and imaginative elements.";
      break;
    case "seo":
      instruction = "Rewrite the prompt for SEO optimization with relevant keywords and search-friendly language.";
      break;
    case "concise":
      instruction = "Rewrite the prompt to be short, direct, and to the point. Remove unnecessary words while maintaining clarity.";
      break;
    default:
      instruction = "Improve and enhance the prompt for better clarity and effectiveness.";
  }

  // Check if puter is available
  if (typeof window === 'undefined' || !window.puter) {
    // Fallback for server-side rendering or when puter is not loaded
    return generateFallbackEnhancement(prompt, mode);
  }

  try {
    const response = await window.puter.ai.chat(prompt, {
      systemPrompt: "You are a helpful assistant that enhances prompts. Focus on improving clarity, effectiveness, and style while maintaining the original intent.",
      userPrompt: `${instruction}\n\nOriginal prompt: ${prompt}`
    });
    
    console.log("AI Response:", response);

    if (!response?.message?.content) {
      throw new Error("Invalid response from AI service");
    }

    return response.message.content;
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    
    // Fallback to mock enhancement if AI fails
    return generateFallbackEnhancement(prompt, mode);
  }
}

function generateFallbackEnhancement(prompt: string, mode: EnhancementMode): string {
  const enhancements = {
    professional: `**Enhanced Professional Prompt:**\n\n${prompt}\n\nPlease provide a comprehensive, well-structured response that addresses all aspects of this request in a professional manner. Ensure clarity, accuracy, and actionable insights in your response.`,
    creative: `**Enhanced Creative Prompt:**\n\n${prompt}\n\nLet your imagination soar! Craft a response that's engaging, vivid, and creatively inspiring. Use descriptive language and innovative approaches to make this truly captivating.`,
    seo: `**SEO-Optimized Prompt:**\n\n${prompt}\n\nCreate content that is search-engine friendly, incorporates relevant keywords naturally, and provides valuable information that users are actively searching for. Focus on user intent and semantic relevance.`,
    concise: `**Concise Enhanced Prompt:**\n\n${prompt}\n\nProvide a direct, clear, and actionable response. Focus on essential information only, eliminate unnecessary details, and deliver maximum value in minimum words.`
  };

  return enhancements[mode] || `**Enhanced Prompt:**\n\n${prompt}\n\nPlease provide a comprehensive and well-crafted response to this request.`;
}