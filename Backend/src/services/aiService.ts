import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyC4jshEOOjyfypKdSaLjTg2kXSYpMmhDoA");

export interface Task {
  title: string;
  priority?: string;
}

export interface AIResponse {
  summary: string;
  tasks: Task[];
}

export const processEmail = async (emailBody: string): Promise<AIResponse> => {
  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
  });
  console.log("Generating AI response for email...");
  const prompt = `
Extract actionable tasks from the following email.

Return ONLY valid JSON (no markdown, no explanation).

Format:
{
  "summary": "short summary",
  "tasks": [
    {
      "title": "task title",
      "priority": "low | medium | high"
    }
  ]
}

Email:
${emailBody}
`;

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.text();
  console.log("Raw AI response:", text);
  // Clean response (Gemini sometimes adds markdown)
  const cleaned = text.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("AI parsing failed:", cleaned);
    throw new Error("Invalid AI response format");
  }
};