import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({apiKey: API_KEY});

async function main() {
  const response = await ai.models.generateContent({
    model: "models/gemini-2.5-flash-lite",
    contents: "give me javascript roadmap",
  });
  console.log(response.text);
}

await main();