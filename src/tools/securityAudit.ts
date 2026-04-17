/**
 * Duck_Security_Audit Tool
 * 
 * Background security posture scan - Orchestrates SonarQube + GitHub + Dependency checks
 * to provide continuous security monitoring.
 * 
 * PRD Mapping: "Shift-Left Assistant" - Tech Excellence Category (€2,000)
 */

import { z } from "zod";

export const getDuckSecurityAuditInstructions = async (args: {
  repo?: string;
  branch?: string;
  scanType?: "quick" | "full";
}) => {
  const repo = args.repo || "current repository in context";
  const branch = args.branch || "main";
  const scanType = args.scanType || "quick";
  
  return {
    content: [
      {
        type: "text" as const,
        text: `## 🔒 Duck Security Audit: Background Security Posture Scan

**Repository:** ${repo}  
**Branch:** ${branch}  
**Scan Type:** ${scanType === "quick" ? "Quick (5 min)" : "Full (15 min)"}

### Step 1: SonarQube Security Analysis
Use the SonarQube MCP to:
1. Fetch latest security hotspots
2. Get code smells and vulnerabilities by severity
3. Check security rating (A/B/C/D/E)
4. Identify new issues since last release
5. Check for security code smells in changed files

### Step 2: GitHub Security Advisories
Query GitHub Security for:
1. Dependabot alerts (critical/high severity)
2. Code scanning alerts (CodeQL findings)
3. Secret scanning alerts
4. Repository security advisories
5. Check if security updates are available

### Step 3: Dependency Vulnerability Scan
Analyze dependencies:
1. List all direct and transitive dependencies
2. Check for known CVEs (using dependency tree tool)
3. Identify outdated packages with security fixes
4. Flag any packages with active security advisories

### Step 4: Secret Detection
Scan for exposed secrets:
1. Check for hardcoded API keys in recent commits
2. Look for exposed credentials in config files
3. Scan for private keys or certificates
4. Check .env files accidentally committed

### Step 5: Security Best Practices Check
Verify:
1. Security headers in place (if web app)
2. Authentication/authorization implemented
3. Input validation present
4. SQL injection prevention
5. XSS protection mechanisms
6. CSRF tokens implemented

### Step 6: Generate Security Report
Produce a prioritized report:

\`\`\`markdown
## Security Audit Report

### 🚨 Critical Issues (Immediate Action Required)
| Issue | Location | Severity | Remediation |
|-------|----------|----------|-------------|
| [CVE-XXXX-XXXX] | package.json | Critical | Upgrade to v2.3.1 |

### ⚠️ High Priority Issues
| Issue | Location | Severity | Remediation |
|-------|----------|----------|-------------|
| SQL Injection risk | src/db/query.ts | High | Use parameterized queries |

### 📊 Security Metrics
- **SonarQube Rating:** [A/B/C/D/E]
- **Open Vulnerabilities:** [count]
- **Security Hotspots:** [count]
- **Dependency CVEs:** [count]

### ✅ What's Good
- [Positive security practices found]

### 🎯 Recommended Actions (Next Sprint)
1. [Action 1 - Critical]
2. [Action 2 - High]
3. [Action 3 - Medium]

### 📈 Trend Analysis
- Vulnerabilities: [↑↓→] [count] since last scan
- Security rating: [improved/stable/declined]
\`\`\`

### ${scanType === "full" ? "Full Scan Additional Steps:" : ""}
${scanType === "full" ? `
#### Extended Security Checks:
1. **OWASP Top 10 Compliance:** Check for all OWASP Top 10 vulnerabilities
2. **Access Control Audit:** Verify RBAC/ABAC implementation
3. **Data Protection:** Check encryption at rest and in transit
4. **Audit Logging:** Verify security event logging
5. **Rate Limiting:** Check for DoS protection
6. **Session Management:** Analyze session handling
7. **Third-party Risk:** Assess external service integrations
` : ""}

**Ethical Note:** This audit only scans public repository data and configured security tools. No production data is accessed. All findings should be reported responsibly.

**Compliance:** This scan aligns with:
- OWASP Top 10 2021
- CWE/SANS Top 25
- Company Security Policy v2.3`,
      },
    ],
  };
};

export const duckSecurityAuditSchema = {
  repo: z
    .string()
    .optional()
    .describe("GitHub repository to audit (e.g., 'org/repo'). Uses current repo if omitted."),
  branch: z
    .string()
    .optional()
    .describe("Branch to audit. Defaults to 'main'."),
  scanType: z
    .enum(["quick", "full"])
    .optional()
    .describe("Scan depth: 'quick' (5 min) or 'full' (15 min). Defaults to 'quick'."),
};
