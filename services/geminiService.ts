
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getPropertyConsultation = async (propertyDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As a luxury real estate photography consultant, analyze the following property description and suggest the best photography package (Classic, Estate, or Platinum) and specific focus areas (e.g., lighting, angles, drone usage) to maximize its market appeal.
      
      Property: ${propertyDescription}
      
      Return a professional, high-end recommendation in Markdown format.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "I'm sorry, I couldn't generate a recommendation at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The consultant is currently unavailable. Please contact us directly for expert advice.";
  }
};
