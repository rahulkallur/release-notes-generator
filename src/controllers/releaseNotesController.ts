import type { Request, Response } from "express";
import { getSprintCommits } from "../services/github.js";
import { generateReleaseNotes } from "../services/gemini.js";

export const releaseNotesController = async (req: Request, res: Response) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        error: "Missing request body",
      });
    }
    const { owner, repo, startDate, endDate, authToken } = req.body;

    if (!owner || !repo || !startDate || !endDate || !authToken) {
      return res.status(400).json({
        error:
          "Missing required parameters: owner repo startDate endDate authToken",
      });
    }

    // Fetch Commits From Github
    const commits = await getSprintCommits(
      owner,
      repo,
      startDate,
      endDate,
      authToken,
    );
    if (commits.length === 0) {
      return res.status(400).json({
        message: "No commits found on this date range",
        releaseNotes: "No Release notes to generate",
      });
    }

    console.log("Commits:", commits);

    // Generate Release Notes
    const releaseNotes = await generateReleaseNotes(commits);
    res.setHeader("Content-Type", "text/plain");
    return res.status(200).send(releaseNotes);
  } catch (err: any) {
    console.log("Error:", err);
  }
};
