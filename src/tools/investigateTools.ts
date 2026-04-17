export const getServiceOwnerInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Find the owner of a service or component.\n" +
          "1. Check CODEOWNERS file in the repository\n" +
          "2. Look at recent commits to identify active maintainers\n" +
          "3. Check team documentation or Confluence\n" +
          "4. Return the owner's name and contact info",
      },
    ],
  };
};

export const getFlagChangeSinceLastReleaseInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Identify feature flags changed since the last release.\n" +
          "1. Get the last release tag from GitHub\n" +
          "2. Search for flag-related changes in commits since then\n" +
          "3. List flags added, modified, or removed\n" +
          "4. Include the PR links and authors",
      },
    ],
  };
};

export const getIncidentAnalysisInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Analyze the latest incident.\n" +
          "1. Find the most recent incident report or post-mortem\n" +
          "2. Summarize the root cause, impact, and resolution\n" +
          "3. List action items and their status\n" +
          "4. Identify patterns or recurring issues",
      },
    ],
  };
};

export const getDependencyTreeInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Check dependencies for CVEs and security vulnerabilities.\n" +
          "1. Use GitHub MCP to check Dependabot alerts\n" +
          "2. Scan package.json / requirements.txt for known CVEs\n" +
          "3. List vulnerabilities with severity levels\n" +
          "4. Suggest remediation steps and patches",
      },
    ],
  };
};
