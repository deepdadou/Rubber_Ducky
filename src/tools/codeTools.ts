export const getCodeSummaryInstructions = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Explain the codebase to the user.\n" +
          "1. Use the GitHub MCP to analyze the repository structure\n" +
          "2. Describe what the code does and its purpose\n" +
          "3. Explain the architecture and data flow\n" +
          "4. Identify key modules and their relationships\n" +
          "5. Highlight important design patterns used",
      },
    ],
  };
};
