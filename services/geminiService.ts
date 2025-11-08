
import { GoogleGenAI, Type } from "@google/genai";

// This file demonstrates how to use the Gemini API.
// In a real application, ensure the API key is handled securely.
// For this example, we will mock the response in the component.

// IMPORTANT: Do not expose your API key on the client-side in a production environment.
// This should be called from a backend server.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Using mock data.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

interface AnalysisResult {
  summary: string;
  keywords: string[];
}

export const analyzeAbstract = async (abstract: string): Promise<AnalysisResult> => {
  if (!API_KEY) {
    // Mock response if API key is not available
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          summary: `This is a mock AI-generated summary of the abstract. The content discusses key findings and their implications within the research field, highlighting the primary contributions of the work.`,
          keywords: ['Mock Keyword 1', 'Mock Keyword 2', 'Mock Research', 'AI Analysis']
        });
      }, 1500);
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following research paper abstract. Provide a concise summary (2-3 sentences) and a list of 5-7 relevant keywords.
      
      Abstract: "${abstract}"
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "A concise summary of the abstract, 2-3 sentences long."
            },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of 5-7 relevant keywords based on the abstract."
            }
          },
          required: ["summary", "keywords"]
        }
      }
    });
    
    const jsonString = response.text.trim();
    const result: AnalysisResult = JSON.parse(jsonString);
    return result;

  } catch (error) {
    console.error("Error analyzing abstract with Gemini:", error);
    throw new Error("Failed to analyze abstract.");
  }
};
