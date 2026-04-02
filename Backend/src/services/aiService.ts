// import OpenAI from "openai";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY!,
// });

export interface Task {
  title: string;
  description?: string;
  due_date?: string;
}

export interface AIResponse {
  summary: string;
  tasks: Task[];
}

export const processEmail = async (email: string): Promise<AIResponse> => {
  const prompt = `
Extract summary and tasks from this email.

Return JSON:
{
  "summary": "...",
  "tasks": [
    {
      "title": "...",
      "description": "...",
      "due_date": "..."
    }
  ]
}

Email:
${email}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  const content = response.choices[0].message.content!;

  return JSON.parse(content);
};