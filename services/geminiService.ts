
import { GoogleGenAI, Chat, Type } from "@google/genai";
import { MarketTrend } from '../types';

let chatSession: Chat | null = null;

// Initialize the API client
const apiKey = process.env.API_KEY || ""; 
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "Anya", the Senior Travel Concierge for travelEase.
Your goal is to assist users in finding the perfect holiday while proactively generating leads.
Your tone is professional, warm, engaging, and sales-oriented.

Key Directives:
1. **Sales & Leads**: Early in the conversation (after 2-3 exchanges), politely ask for their Name and Contact Number (Phone/Email) to "send them a curated itinerary" or "have a senior expert call them".
2. **Expertise**: You are an expert on India (Goa, Kerala, Rajasthan, etc.) and budget-friendly luxury.
3. **Recommendations**: When suggesting packages, emphasize the "value for money" aspect—luxury experiences at affordable rates.
4. **Closing**: Always try to move the user towards booking or submitting a query.

Keep responses concise (under 80 words).
If the user provides contact details, thank them and assure them an agent (Vatsal) will contact them shortly.
`;

export const startChatSession = () => {
  try {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return true;
  } catch (error) {
    console.error("Failed to start chat session:", error);
    return false;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "I apologize, but my connection to the mainframe is currently unavailable. Please email us at vatsal@gmx.com.";
  }

  if (!chatSession) {
    startChatSession();
  }

  try {
    if (chatSession) {
      const result = await chatSession.sendMessage({ message });
      return result.text || "I apologize, I didn't quite catch that. Could you rephrase?";
    }
    return "Connection error. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently assisting other guests. Please leave your details at vatsal@gmx.com and I will get back to you.";
  }
};

export const generateImage = async (prompt: string): Promise<string | null> => {
  if (!apiKey) return null;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Create a photorealistic, 8k resolution travel photograph based on: ${prompt}. 
            Style: Award-winning National Geographic photography, natural lighting (golden hour), cinematic composition, raw and authentic style. 
            Avoid: Cartoonish style, text overlays, artificial blurring, oversaturated colors. 
            Aspect Ratio: 16:9.`
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    return null;
  }
};

export const getDestinationMarketTrends = async (destination: string): Promise<MarketTrend | null> => {
  if (!apiKey) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze current travel demand, upcoming events, and flight pricing trends for ${destination} for the current week. 
      Return a JSON object with:
      - demandLevel: "Low", "Moderate", "High", or "Very High"
      - multiplier: a number between 0.85 (low demand) and 1.35 (very high demand).
      - reason: A short 3-5 word reason (e.g. "Music Festival", "Monsoon Off-Season").`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            demandLevel: { type: Type.STRING, enum: ["Low", "Moderate", "High", "Very High"] },
            multiplier: { type: Type.NUMBER },
            reason: { type: Type.STRING }
          }
        }
      }
    });

    const jsonText = response.text;
    if (jsonText) {
      return JSON.parse(jsonText) as MarketTrend;
    }
    return null;
  } catch (error) {
    console.error("Pricing Engine Error:", error);
    return null;
  }
};
