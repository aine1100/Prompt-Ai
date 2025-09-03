// Puter is loaded via script tag and available globally

export type EnhancementMode = "professional" | "creative" | "seo" | "concise";

export async function enhancePrompt(prompt: string, mode: EnhancementMode): Promise<string> {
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

  try {
    const response = await puter.ai.chat(prompt, {
      systemPrompt: "You are a helpful assistant that enhances prompts. Focus on improving clarity, effectiveness, and style while maintaining the original intent.",
      userPrompt: `${instruction}\n\nOriginal prompt: ${prompt}`
    });
    console.log("AI Response:", response);

    return response.message.content || "No response from AI.";
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    throw new Error("Failed to enhance prompt. Please try again.");
  }
}