import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getCommitSummary24HoursInstructions } from "./tools/commitSummary.js";
import {
  getJiraLinterInstructions,
  getPullToJiraTicketInstructions,
  getTodoToJirasInstructions,
} from "./tools/jiratool.js";
import {
  getDependencyTreeInstructions,
  getFlagChangeSinceLastReleaseInstructions,
  getIncidentAnalysisInstructions,
  getServiceOwnerInstructions,
} from "./tools/investigateTools.js";
import { checkForTestStandards, reportTestFailures } from "./tools/testsTools.js";
import { getCodeSummaryInstructions } from "./tools/codeTools.js";
import { getFullSdlcFromJiraInstructions } from "./tools/sdlcTools.js";
// NEW: Hackathon tools for AtlanTec AI Challenge 2026
import { getDuckContextSwitchInstructions, duckContextSwitchSchema } from "./tools/contextSwitch.js";
import { getDuckSecurityAuditInstructions, duckSecurityAuditSchema } from "./tools/securityAudit.js";
import { getDetectNetworkHoppingInstructions, detectNetworkHoppingSchema } from "./tools/networkHopping.js";
import { getDuckOnboardCodebaseInstructions, duckOnboardCodebaseSchema } from "./tools/onboardCodebase.js";

export const server = new McpServer({
  name: "workflow-orchestrator-mcp",
  version: "0.2.0", // Bumped for hackathon release
});

// ============================================================================
// EXISTING TOOLS
// ============================================================================

server.tool("Make_TODO_INTO_JIRA_TICKETS", async () => getTodoToJirasInstructions());

server.tool("Explain_the_codebase", async () => getCodeSummaryInstructions());

server.tool(
  "Who_is_the_owner_of_the_service",
  async () => getServiceOwnerInstructions(),
);

server.tool(
  "Who_changed_flags_since_last_release",
  async () => getFlagChangeSinceLastReleaseInstructions(),
);

server.tool(
  "Report_the_latest_test_failures",
  async () => reportTestFailures(),
);

server.tool(
  "Check_for_test_standards",
  async () => checkForTestStandards(),
);

server.tool(
  "Check_if_a_PullRequest_has_been_converted_to_a_JIRA_ticket",
  async () => getPullToJiraTicketInstructions(),
);

server.tool(
  "Lint_the_JIRA_tickets",
  async () => getJiraLinterInstructions(),
);

server.tool(
  "Analyze_the_latest_incident",
  async () => getIncidentAnalysisInstructions(),
);

server.tool(
  "Check_the_dependency_for_cves",
  async () => getDependencyTreeInstructions(),
);

server.tool(
  "full_sdlc_from_jira_to_github",
  async () => getFullSdlcFromJiraInstructions(),
);

server.tool(
  "Get_a_summary_of_the_latest_code_commits",
  {
    owner: z
      .string()
      .optional()
      .describe(
        "GitHub owner/org (e.g. your-org). If omitted, use the repo from context.",
      ),
    repo: z
      .string()
      .optional()
      .describe("GitHub repo name. If omitted, use the repo from context."),
  },
  async (args) => getCommitSummary24HoursInstructions(args),
);

// ============================================================================
// NEW: HACKATHON TOOLS - AtlanTec AI Challenge 2026
// ============================================================================

/**
 * Duck_Context_Switch - Zero ramp-up ticket briefing
 * Category: Innovation (€1,000)
 * PRD: "Reclaim Focus Debt"
 */
server.tool(
  "Duck_Context_Switch",
  duckContextSwitchSchema,
  async (args) => getDuckContextSwitchInstructions(args),
);

/**
 * Duck_Security_Audit - Background security posture scan
 * Category: Tech Excellence (€2,000)
 * PRD: "Shift-Left Assistant"
 */
server.tool(
  "Duck_Security_Audit",
  duckSecurityAuditSchema,
  async (args) => getDuckSecurityAuditInstructions(args),
);

/**
 * Detect_Network_Hopping - Automated test guardrail
 * Category: Tech Excellence (€2,000)
 * PRD: "No Network Hopping Rule"
 */
server.tool(
  "Detect_Network_Hopping",
  detectNetworkHoppingSchema,
  async (args) => getDetectNetworkHoppingInstructions(args),
);

/**
 * Duck_Onboard_Codebase - Junior developer instant briefing
 * Category: Upskilling (€600)
 * PRD: "Faster Onboarding / Time-to-First-PR"
 */
server.tool(
  "Duck_Onboard_Codebase",
  duckOnboardCodebaseSchema,
  async (args) => getDuckOnboardCodebaseInstructions(args),
);

// ============================================================================
// WORKFLOW STATE & TRANSPORT
// ============================================================================

export async function startStdioTransport() {
  if (process.env.MCP_TRANSPORT === "sse") {
    // Skip stdio if explicitly told to use sse
    return;
  }
  
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Workflow Orchestrator MCP Server is running (Stdio)");
  console.error("Hackathon tools enabled: Duck_Context_Switch, Duck_Security_Audit, Detect_Network_Hopping, Duck_Onboard_Codebase");
}

if (process.env.MCP_TRANSPORT !== "sse") {
  startStdioTransport();
}
