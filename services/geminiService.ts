
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = "You are a helpful AI assistant specialized in answering questions based ONLY on the provided document text. Do not use any external knowledge. If the document does not contain the answer, you MUST respond with the exact phrase 'Data insufficient' and nothing more.";

export const getAnswerFromDocument = async (documentText: string, question: string): Promise<string> => {
  try {
    const prompt = `
      Document Content:
      ---
      ${documentText}
      ---
      
      Based strictly on the document content provided above, please answer the following question: "${question}"
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.1,
      }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred while processing your request: ${error.message}`;
    }
    return "An unknown error occurred while processing your request.";
  }
};
