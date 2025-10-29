import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateHint(questionTitle: string, questionDescription: string): Promise<string> {
  try {
    const prompt = `You are a helpful programming tutor. A student is working on the following problem:

Title: ${questionTitle}

Description: ${questionDescription}

Provide a helpful hint (not the full solution) that guides the student toward the right approach. Focus on:
1. Key insight or pattern to recognize
2. Suggested data structure or algorithm approach
3. Edge cases to consider

Keep the hint concise and encouraging (2-3 sentences).`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
    });

    // The SDK returns the text via response.response.text()
    const text = response.response?.text() || response.output_text;
    return text || "Try breaking down the problem into smaller parts and look for patterns.";
  } catch (error) {
    console.error("Error generating hint:", error);
    return "Unable to generate hint at this time. Try reviewing the problem description and examples.";
  }
}

export async function generateExplanation(
  questionTitle: string,
  questionDescription: string,
  solution: string | null
): Promise<string> {
  try {
    const prompt = `You are an expert programming tutor. Provide a detailed step-by-step explanation for this problem:

Title: ${questionTitle}

Description: ${questionDescription}

${solution ? `Reference Solution:\n${solution}` : ""}

Provide a comprehensive explanation including:
1. Problem analysis and approach
2. Step-by-step solution breakdown
3. Time and space complexity analysis
4. Common pitfalls to avoid

Format your explanation clearly with numbered steps.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
    });

    // The SDK returns the text via response.response.text()
    const text = response.response?.text() || response.output_text;
    return text || "Unable to generate explanation. Please refer to the problem hints.";
  } catch (error) {
    console.error("Error generating explanation:", error);
    return "Unable to generate explanation at this time. Please try again later.";
  }
}

export async function provideFeedback(
  questionTitle: string,
  questionDescription: string,
  userAnswer: string
): Promise<string> {
  try {
    const prompt = `You are a code reviewer helping a student. Review this solution:

Problem: ${questionTitle}
Description: ${questionDescription}

Student's Answer:
${userAnswer}

Provide constructive feedback on:
1. Correctness of the approach
2. Code quality and readability
3. Potential improvements
4. Edge cases handled or missed

Be encouraging and specific in your feedback.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
    });

    // The SDK returns the text via response.response.text()
    const text = response.response?.text() || response.output_text;
    return text || "Good effort! Keep practicing and refining your approach.";
  } catch (error) {
    console.error("Error generating feedback:", error);
    return "Unable to provide feedback at this time. Please try again later.";
  }
}
