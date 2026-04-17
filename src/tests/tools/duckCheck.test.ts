import { describe, it, expect } from "vitest";
import {
  getContextSwitchInstructions,
  getSecurityAuditInstructions,
  getNetworkHoppingDetectionInstructions,
  getOnboardCodebaseInstructions,
} from "../../tools/duckTools.js";

describe("Duck Tools - Unit Tests", () => {
  describe("getContextSwitchInstructions", () => {
    it("returns content with one text block", async () => {
      const result = await getContextSwitchInstructions();
      expect(result.content).toHaveLength(1);
      expect(result.content[0]).toEqual({ type: "text", text: expect.any(String) });
    });

    it("includes jira, confluence, and briefing keywords", async () => {
      const result = await getContextSwitchInstructions();
      const text = result.content[0].text;
      expect(text.toLowerCase()).toContain("jira");
      expect(text.toLowerCase()).toContain("confluence");
      expect(text.toLowerCase()).toContain("briefing");
    });

    it("includes Socratic questioning", async () => {
      const result = await getContextSwitchInstructions();
      const text = result.content[0].text;
      expect(text).toContain("Ask:");
    });

    it("includes tool discovery suggestions", async () => {
      const result = await getContextSwitchInstructions();
      const text = result.content[0].text;
      expect(text).toContain("full_sdlc_from_jira_to_github");
      expect(text).toContain("Explain_the_codebase");
    });

    it("cites source from gemini.md", async () => {
      const result = await getContextSwitchInstructions();
      const text = result.content[0].text;
      expect(text).toContain("(Source: gemini.md");
    });
  });

  describe("getSecurityAuditInstructions", () => {
    it("returns content with one text block", async () => {
      const result = await getSecurityAuditInstructions();
      expect(result.content).toHaveLength(1);
      expect(result.content[0]).toEqual({ type: "text", text: expect.any(String) });
    });

    it("includes dependabot, CVE, and sonarqube keywords", async () => {
      const result = await getSecurityAuditInstructions();
      const text = result.content[0].text;
      expect(text.toLowerCase()).toContain("dependabot");
      expect(text.toLowerCase()).toContain("cve");
      expect(text.toLowerCase()).toContain("sonarqube");
    });

    it("includes security vulnerability checks", async () => {
      const result = await getSecurityAuditInstructions();
      const text = result.content[0].text;
      expect(text.toLowerCase()).toContain("sql injection");
      expect(text.toLowerCase()).toContain("xss");
    });

    it("includes Socratic questioning", async () => {
      const result = await getSecurityAuditInstructions();
      const text = result.content[0].text;
      expect(text).toContain("Ask:");
      expect(text).toContain("OWASP");
    });

    it("cites source from gemini.md", async () => {
      const result = await getSecurityAuditInstructions();
      const text = result.content[0].text;
      expect(text).toContain("(Source: gemini.md");
    });
  });

  describe("getNetworkHoppingDetectionInstructions", () => {
    it("returns content with one text block", async () => {
      const result = await getNetworkHoppingDetectionInstructions();
      expect(result.content).toHaveLength(1);
      expect(result.content[0]).toEqual({ type: "text", text: expect.any(String) });
    });

    it("includes network hopping, test doubles, and FAIL keywords", async () => {
      const result = await getNetworkHoppingDetectionInstructions();
      const text = result.content[0].text;
      expect(text.toLowerCase()).toContain("network hopping");
      expect(text.toLowerCase()).toContain("test doubles");
      expect(text).toContain("FAIL");
    });

    it("classifies test types correctly", async () => {
      const result = await getNetworkHoppingDetectionInstructions();
      const text = result.content[0].text;
      expect(text).toContain("Unit Tests");
      expect(text).toContain("Component Tests");
      expect(text).toContain("Integration Tests");
    });

    it("includes Socratic questioning", async () => {
      const result = await getNetworkHoppingDetectionInstructions();
      const text = result.content[0].text;
      expect(text).toContain("Ask:");
    });

    it("cites source from gemini.md Network Hopping Rule", async () => {
      const result = await getNetworkHoppingDetectionInstructions();
      const text = result.content[0].text;
      expect(text).toContain("(Source: gemini.md > Network Hopping Rule)");
    });
  });

  describe("getOnboardCodebaseInstructions", () => {
    it("returns content with one text block", async () => {
      const result = await getOnboardCodebaseInstructions();
      expect(result.content).toHaveLength(1);
      expect(result.content[0]).toEqual({ type: "text", text: expect.any(String) });
    });

    it("includes architecture, onboarding, and getting started keywords", async () => {
      const result = await getOnboardCodebaseInstructions();
      const text = result.content[0].text;
      expect(text.toLowerCase()).toContain("architecture");
      expect(text.toLowerCase()).toContain("onboarding");
      expect(text.toLowerCase()).toContain("getting started");
    });

    it("includes onboarding checklist", async () => {
      const result = await getOnboardCodebaseInstructions();
      const text = result.content[0].text;
      expect(text).toContain("Onboarding checklist");
      expect(text).toContain("[ ]");
    });

    it("includes Socratic questioning", async () => {
      const result = await getOnboardCodebaseInstructions();
      const text = result.content[0].text;
      expect(text).toContain("Ask:");
    });

    it("cites source from gemini.md", async () => {
      const result = await getOnboardCodebaseInstructions();
      const text = result.content[0].text;
      expect(text).toContain("(Source: gemini.md");
    });
  });
});
