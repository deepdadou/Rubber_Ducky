/**
 * Duck_Onboard_Codebase Tool
 * 
 * Junior developer instant briefing - Rapid codebase navigation and knowledge indexing.
 * Dramatically reduces "Time-to-First-PR" for new team members.
 * 
 * PRD Mapping: "Faster Onboarding / Time-to-First-PR" - Upskilling Category (€600)
 */

import { z } from "zod";

export const getDuckOnboardCodebaseInstructions = async (args: {
  developerLevel?: "junior" | "mid" | "senior";
  focusArea?: string;
  days?: number;
}) => {
  const level = args.developerLevel || "junior";
  const focusArea = args.focusArea || "general onboarding";
  const days = args.days || 30;
  
  return {
    content: [
      {
        type: "text" as const,
        text: `## 🦆 Duck Onboard: Junior Developer Instant Briefing

**Developer Level:** ${level.charAt(0).toUpperCase() + level.slice(1)}  
**Focus Area:** ${focusArea}  
**Time Window:** Last ${days} days of activity

### Goal
Get a new developer productive on their first day by providing:
1. Codebase structure overview
2. Key architectural patterns
3. Active development areas
4. Who to ask for help
5. First ticket recommendations

---

### Step 1: Repository Structure Analysis
Use GitHub MCP to analyze the codebase:

\`\`\`
1. List top-level directories and their purposes
2. Identify main entry points (src/, app/, lib/)
3. Find configuration files (package.json, tsconfig.json, etc.)
4. Locate test directories and patterns
5. Identify documentation (README.md, docs/, CONTRIBUTING.md)
\`\`\`

**Output Structure:**
\`\`\`markdown
## Codebase Map

### 📁 Directory Structure
\`\`\`
repo/
├── src/           # Main source code
│   ├── components/ # React components
│   ├── services/   # Business logic
│   └── utils/      # Shared utilities
├── tests/         # Test suites
├── docs/          # Documentation
└── config/        # Configuration files
\`\`\`

### 🚪 Entry Points
- **Main App:** \`src/index.tsx\`
- **API Server:** \`src/server.ts\`
- **CLI Tool:** \`bin/cli.js\`

### 📦 Key Dependencies
- [Dependency 1] - Used for [purpose]
- [Dependency 2] - Used for [purpose]
\`\`\`

---

### Step 2: Architectural Decision Records (ADRs)
Search Confluence/GitHub for ADRs:

\`\`\`
1. Find all ADR documents
2. Extract key architectural decisions
3. Identify design patterns in use
4. Note any deprecated patterns to avoid
\`\`\`

**Output:**
\`\`\`markdown
## Architecture Overview

### 🏗️ Key ADRs
| ADR # | Title | Decision | Impact |
|-------|-------|----------|--------|
| 001 | Microservices vs Monolith | Microservices | All new services follow this pattern |
| 002 | React vs Vue | React | Frontend must use React 18+ |
| 003 | PostgreSQL vs MongoDB | PostgreSQL | Relational data only |

### 📐 Design Patterns
- **Dependency Injection:** Used throughout services
- **Repository Pattern:** Data access layer
- **CQRS:** For complex domains
- **Observer:** Event handling

### ⚠️ Anti-Patterns to Avoid
- ❌ Direct database calls in controllers
- ❌ Business logic in UI components
- ❌ Hardcoded configuration values
\`\`\`

---

### Step 3: Active Development Areas
Analyze recent commits and PRs:

\`\`\`
1. Get commits from last ${days} days
2. Identify most-modified files/directories
3. Find active feature branches
4. Note upcoming deadlines from Jira
\`\`\`

**Output:**
\`\`\`markdown
## Active Development Zones

### 🔥 Hot Files (Most Changed)
| File | Changes | Last Modified | Owner |
|------|---------|---------------|-------|
| src/auth/login.ts | 15 | 2 days ago | @alice |
| src/api/users.ts | 12 | 1 day ago | @bob |

### 🚧 In-Progress Features
- [Feature A] - 80% complete, needs testing help
- [Feature B] - Just started, good for learning

### 📅 Upcoming Deadlines
- [Date]: [Milestone/Release]
- [Date]: [Sprint Review]
\`\`\`

---

### Step 4: Team Knowledge Map
Identify who knows what:

\`\`\`
1. Find code owners for key directories
2. Identify top contributors per module
3. Locate subject matter experts
4. Note team roles and responsibilities
\`\`\`

**Output:**
\`\`\`markdown
## Who to Ask

### 👥 Subject Matter Experts
| Person | Expertise | Best For | Slack |
|--------|-----------|----------|-------|
| Alice | Authentication | Login, OAuth, security | @alice |
| Bob | Database | Schema design, queries | @bob |
| Carol | Frontend | React, UI/UX | @carol |

### 📚 Documentation Owners
- **Onboarding Guide:** Maintained by @tech-lead
- **API Docs:** Maintained by @backend-team
- **UI Components:** Maintained by @frontend-team
\`\`\`

---

### Step 5: First Ticket Recommendations
Suggest appropriate first tickets:

\`\`\`
1. Find "good first issue" labeled tickets
2. Identify low-risk, high-learning tickets
3. Match to developer's current skill level
4. Consider tickets with clear acceptance criteria
\`\`\`

**Output:**
\`\`\`markdown
## Recommended First Tickets

### 🎯 Perfect for Day 1
| Ticket | Title | Complexity | Why This One? |
|--------|-------|------------|---------------|
| PROJ-101 | Fix typo in error message | ⭐ | Safe, builds confidence |
| PROJ-102 | Add unit test for utility | ⭐⭐ | Learn testing patterns |

### 🚀 Week 1 Goals
| Ticket | Title | Complexity | Learning Outcome |
|--------|-------|------------|------------------|
| PROJ-105 | Add new API endpoint | ⭐⭐⭐ | Full-stack development |
| PROJ-108 | Update documentation | ⭐⭐ | Understand system architecture |

### 📋 30-Day Learning Path
**Week 1:** Orientation + small fixes  
**Week 2:** First feature ticket  
**Week 3:** Complex feature with mentorship  
**Week 4:** Independent ticket + code review
\`\`\`

---

### Step 6: Development Environment Setup
Provide setup checklist:

\`\`\`markdown
## 🛠️ Setup Checklist

### Prerequisites
- [ ] Node.js v22+ installed
- [ ] Docker Desktop running
- [ ] IDE with TypeScript support
- [ ] Git configured with SSH keys

### One-Time Setup
\`\`\`bash
git clone git@github.com:org/repo.git
cd repo
npm install
npm run dev
\`\`\`

### Configuration
- [ ] Copy \`.env.example\` to \`.env\`
- [ ] Request API tokens from [team]
- [ ] Join Slack channels: #dev, #help, #random
- [ ] Access Jira/Confluence (ask manager)

### Verification
\`\`\`bash
npm test          # Should pass all tests
npm run lint      # Should have no errors
npm run dev       # Should start without errors
\`\`\`

### Common Setup Issues
| Issue | Solution |
|-------|----------|
| Port 3000 in use | Change PORT in .env |
| Database connection failed | Run \`docker-compose up\` |
| Missing certificates | Run \`npm run setup:certs\` |
\`\`\`
\`\`\`

---

### Final Output: Complete Onboarding Brief

\`\`\`markdown
# Welcome Aboard! 🦆

## Quick Stats
- **Codebase Size:** [X] files, [Y] lines of code
- **Active Developers:** [N] contributors
- **Recent Activity:** [M] commits in last ${days} days
- **Test Coverage:** [Z]%

## Your First Day Plan
1. ✅ Complete setup (30 min)
2. ✅ Read ADR-001, ADR-002 (20 min)
3. ✅ Pick ticket PROJ-101 (5 min)
4. ✅ Ask @mentor for quick intro (15 min)
5. ✅ Start coding! 🚀

## Success Metrics
- **Day 1:** Environment setup complete
- **Day 2:** First PR submitted
- **Week 1:** First PR merged
- **Month 1:** Independent feature delivered

## Need Help?
- **Technical Questions:** Ask in #help Slack channel
- **Code Review:** Tag @tech-lead on PRs
- **Process Questions:** Check Confluence "Developer Guide"
- **Emergency:** Ping @on-call

**Remember:** Every question is a good question. The Duck is here to help you succeed! 🌟
\`\`\`

**Ethical Note:** This briefing uses only public organizational data. No private communications are accessed.

**Alignment:** This tool directly supports **Upskilling Excellence** by reducing junior developer time-to-contribution.`,
      },
    ],
  };
};

export const duckOnboardCodebaseSchema = {
  developerLevel: z
    .enum(["junior", "mid", "senior"])
    .optional()
    .describe("Developer experience level. Tailors recommendations accordingly. Defaults to 'junior'."),
  focusArea: z
    .string()
    .optional()
    .describe("Specific area of focus (e.g., 'frontend', 'backend', 'DevOps'). Defaults to 'general onboarding'."),
  days: z
    .number()
    .optional()
    .describe("Number of days of activity to analyze. Defaults to 30."),
};
