import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    documentType: {
      type: Type.STRING,
      description: "The type of document (e.g., Law, Act, Notice, Policy, Agreement, Court Order).",
    },
    language: {
      type: Type.STRING,
      description: "The language of this specific output.",
    },
    authenticityCheck: {
      type: Type.OBJECT,
      properties: {
        status: { type: Type.STRING, enum: ["Original", "Fake", "Suspicious", "Unknown"] },
        confidenceScore: { type: Type.NUMBER },
        reasoning: { type: Type.STRING },
        indicators: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["status", "confidenceScore", "reasoning", "indicators"]
    },
    summary: { type: Type.STRING },
    clauses: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          clauseNumber: { type: Type.STRING },
          title: { type: Type.STRING },
          originalText: { type: Type.STRING, description: "Keep this in the original document language if it's a direct quote, but translate the explanation." },
          explanation: { type: Type.STRING },
          importance: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
        },
        required: ["clauseNumber", "title", "originalText", "explanation", "importance"],
      },
    },
    legalTerms: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING },
        },
        required: ["term", "definition"],
      },
    },
    obligations: { type: Type.ARRAY, items: { type: Type.STRING } },
    penalties: { type: Type.ARRAY, items: { type: Type.STRING } },
    nextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ["documentType", "language", "authenticityCheck", "summary", "clauses", "legalTerms", "obligations", "penalties", "nextSteps"],
};

export const analyzeDocument = async (
  input: { mimeType: string; data: string } | { text: string }
): Promise<AnalysisResult> => {
  try {
    const isText = 'text' in input;
    let parts: any[] = [];
    
    if (isText) {
      parts.push({ text: input.text });
    } else {
      parts.push({
        inlineData: {
          mimeType: input.mimeType,
          data: input.data,
        },
      });
    }

    parts.push({
      text: `
      You are an expert Indian Legal and Forensic Document Assistant.
      
      Your task is to analyze the provided document and provide a structured JSON response.
      
      CRITICAL TASK - AUTHENTICITY CHECK:
      Evaluate if this document looks like an "Original" government/legal document or a "Fake".
      
      Check for:
      1. Formal Tone vs Casual.
      2. Formatting (Seals, emblems).
      3. Consistency (Fonts, spelling).
      4. Official signatures/stamps.
      
      Provide the analysis in English initially unless specified otherwise.
      `
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are a top-tier Legal AI trained to detect fraudulent documents and simplify legal language.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Error analyzing document:", error);
    throw error;
  }
};

export const translateAnalysis = async (
  currentResult: AnalysisResult,
  targetLanguage: string
): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Translate the following JSON legal analysis report into ${targetLanguage}.
        
        Rules:
        1. Keep the JSON structure EXACTLY the same.
        2. Translate all string values EXCEPT the 'clauseNumber' and 'importance' enum values.
        3. For 'originalText' in clauses, you may keep the original snippet but ensure the 'explanation' is perfectly translated.
        4. Use culturally appropriate legal terminology for ${targetLanguage}.
        
        Input JSON:
        ${JSON.stringify(currentResult)}
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: `You are a professional legal translator specialized in ${targetLanguage}.`,
      },
    });

    const text = response.text;
    if (!text) throw new Error("Translation failed");
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Error translating result:", error);
    throw error;
  }
};