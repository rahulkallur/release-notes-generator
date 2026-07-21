import { Octokit } from "@octokit/rest";
import { config } from "../config.js";
import { Commit } from "../types/index.js";
import { getISODate } from "../utils/util.js";

export async function getSprintCommits(
  owner: string,
  repo: string,
  startDate: string,
  endDate: string,
  authToken: string,
): Promise<Commit[]> {
  const since = getISODate(startDate, false);
  const until = getISODate(endDate, true);

  console.log(
    `Fetching commits from https://github.com/${owner}/${repo} between ${since} and ${until}`,
  );

  const octKit = new Octokit({
    auth: authToken,
  });

  try {
    const response = await octKit.rest.repos.listCommits({
        owner,
        repo,
        since,
        until,
        per_page: 100,
    });
    
    return response.data.map((item)=>({
        sha: item.sha,
        message: item.commit.message,
        author: item.commit.author?.name || "Unknown",
        date: item.commit.author?.date || ""
    }));
  } catch (err:any) {
    throw err;
  }
}
