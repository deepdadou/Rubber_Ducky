interface CommitSummaryArgs {
  owner?: string;
  repo?: string;
}

export const getCommitSummary24HoursInstructions = async (args?: CommitSummaryArgs) => {
  const ownerRepo = args?.owner && args?.repo 
    ? `owner="${args.owner}", repo="${args.repo}"`
    : "owner and repo from the current repository context";
  
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Use the GitHub MCP to get a summary of code commits from the last 24 hours.\n" +
          `Use ${ownerRepo}.\n` +
          "1. Call list_commits to get recent commits\n" +
          "2. For each commit, call get_commit to get details\n" +
          "3. Summarize the changes, authors, and patterns\n" +
          "4. Highlight any concerning trends (e.g., large commits, late-night commits)",
      },
    ],
  };
};
