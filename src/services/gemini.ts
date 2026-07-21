import { GoogleGenAI } from "@google/genai";
import { config } from "../config.js";
import { Commit } from "../types/index.js";

const genAI = new GoogleGenAI({
  apiKey: config().GEMINI_API_KEY,
});

export const generateReleaseNotes = async (
  commits: Commit[],
): Promise<string> => {
  if (commits.length === 0) {
    return "No Commits found on this Sprint";
  }

  const commitLog = commits.map((c) => `- ${c.message}`).join("\n");

  const prompt = `You are an expert technical writer. Based on the following git commits, generate well-structured release notes for a sprint.
        Categorize the changes into: Features, Bug Fixes, and Chores/Refactoring.
        Ignore merge commits. Write in clear, user-friendly language.
        
        Commits:
        ${commitLog}`;

  console.log("Generating release notes with gemini-flash-latest");

  try {
    const result = await genAI.models.generateContent({
      model: "gemini-flash-latest",
      contents: prompt,
    });
    let releaseNotes = result?.candidates?.[0]?.content?.parts?.[0]?.text;
    return releaseNotes || "No Release notes to generate";
  } catch (err: any) {
    console.log("Error:", err);
    throw err;
  }
};
