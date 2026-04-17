export const getTodoToJirasInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Convert TODO comments in the codebase into Jira tickets.\n" +
          "1. Use GitHub MCP to search for TODO comments\n" +
          "2. For each TODO, create a Jira ticket with:\n" +
          "   - Title from the TODO description\n" +
          "   - Description with file path and context\n" +
          "   - Appropriate labels and priority\n" +
          "3. Link the Jira tickets back to the code locations",
      },
    ],
  };
};

export const getPullToJiraTicketInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Check if a Pull Request has been converted to a Jira ticket.\n" +
          "1. Get the PR details from GitHub MCP\n" +
          "2. Search Jira for tickets referencing the PR number or branch\n" +
          "3. If no ticket exists, create one linking to the PR\n" +
          "4. Update the PR description with the Jira ticket link",
      },
    ],
  };
};

export const getJiraLinterInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Lint Jira tickets for quality and completeness.\n" +
          "1. Check for required fields (summary, description, acceptance criteria)\n" +
          "2. Verify labels and components are set correctly\n" +
          "3. Check for linked PRs and commits\n" +
          "4. Report missing or incomplete information",
      },
    ],
  };
};
