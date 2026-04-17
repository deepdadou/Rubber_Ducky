/**
 * Duck_Context_Switch Tool
 * 
 * Zero ramp-up ticket briefing - Orchestrates Jira → Confluence → GitHub → Splunk
 * to provide complete context for a ticket without human interruption.
 * 
 * PRD Mapping: "Reclaim Focus Debt" - Innovation Category (€1,000)
 */

import { z } from "zod";

export const getDuckContextSwitchInstructions = async (args: {
  ticketId?: string;
  userId?: string;
}) => {
  const ticketId = args.ticketId || "current ticket in context";
  
  return {
    content: [
      {
        type: "text" as const,
        text: `## 🔄 Duck Context Switch: Zero Ramp-Up Briefing for ${ticketId}

**Goal:** Provide complete context for this ticket without requiring human interruption.

### Step 1: Jira Ticket Analysis
Use the Jira MCP to:
1. Fetch the full ticket details for ${ticketId}
2. Extract: summary, description, acceptance criteria, priority, assignee
3. Find linked tickets (blocks, is blocked by, relates to)
4. Get historical comments and decisions

### Step 2: Confluence Knowledge Retrieval
Search Confluence for:
1. Related ADRs (Architectural Decision Records)
2. Technical documentation mentioned in the ticket
3. Team runbooks or playbooks
4. Past retrospective items related to this feature

### Step 3: GitHub Context
Query GitHub for:
1. Recent commits mentioning this ticket ID
2. Open/closed PRs related to this feature
3. Code owners who might have context
4. Recent changes to related files

### Step 4: Splunk Log Analysis (if applicable)
If this ticket relates to an incident or bug:
1. Search for error patterns in the last 7 days
2. Identify affected services/endpoints
3. Find related incidents or alerts

### Step 5: Synthesize Briefing
Produce a structured briefing with:
- **What:** Clear problem statement
- **Why:** Business context and impact
- **Where:** Affected services/components
- **Dependencies:** Blocking/blocked-by tickets
- **Historical Context:** Previous attempts or related work
- **Key Contacts:** Who has worked on this before
- **Documentation:** Links to relevant ADRs/docs

### Output Format
\`\`\`markdown
## Ticket Briefing: [TICKET-ID]

### 📋 Summary
[2-3 sentence overview]

### 🎯 Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

### 🔗 Dependencies
- Blocks: [list]
- Blocked by: [list]
- Related: [list]

### 📚 Relevant Documentation
- [ADR-XXX](link)
- [Runbook](link)

### 👥 Key Contacts
- [Name] - worked on [related feature]
- [Name] - code owner of [component]

### ⚠️ Watch-outs
- [Known pitfalls or gotchas]

### 🚀 Suggested First Steps
1. [Action 1]
2. [Action 2]
\`\`\`

**Ethical Note:** All information is sourced from public organizational data. No private communications are accessed.`,
      },
    ],
  };
};

export const duckContextSwitchSchema = {
  ticketId: z
    .string()
    .optional()
    .describe("Jira ticket ID (e.g., 'PROJ-123'). If omitted, uses current ticket in context."),
  userId: z
    .string()
    .optional()
    .describe("User requesting context (for personalization)."),
};
