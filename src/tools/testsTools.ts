export const reportTestFailures = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Create a report of test failures.\n" +
          "1. Use GitHub MCP to check GitHub Actions for test failures\n" +
          "2. Create an HTML report of the test failures\n" +
          "3. Include relevant code snippets and failed test cases\n" +
          "4. Check the release pipeline for failures",
      },
    ],
  };
};

export const checkForTestStandards = async () => {
  return {
    content: [
      {
        type: "text" as const,
        text:
          "Check the test standards for the repository.\n" +
          "1. Use the test standards from gemini.md\n" +
          "2. Count the number of tests and classify by type\n" +
          "3. Create an HTML report showing the test pyramid\n" +
          "4. Use ./tools/example.html as a template",
      },
    ],
  };
};
