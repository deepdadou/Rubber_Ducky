/**
 * Unit & Integration Tests for AtlanTec Hackathon Tools
 * 
 * Tests for:
 * - Duck_Context_Switch
 * - Duck_Security_Audit
 * - Detect_Network_Hopping
 * - Duck_Onboard_Codebase
 * 
 * Run: npm test
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getDuckContextSwitchInstructions } from '../src/tools/contextSwitch.js';
import { getDuckSecurityAuditInstructions } from '../src/tools/securityAudit.js';
import { getDetectNetworkHoppingInstructions } from '../src/tools/networkHopping.js';
import { getDuckOnboardCodebaseInstructions } from '../src/tools/onboardCodebase.js';

describe('AtlanTec Hackathon Tools', () => {
  
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ============================================================================
  // Duck_Context_Switch Tests
  // ============================================================================

  describe('Duck_Context_Switch', () => {
    it('should generate context switch briefing with ticket ID', async () => {
      const result = await getDuckContextSwitchInstructions({ ticketId: 'PROJ-123' });
      
      expect(result.content).toBeDefined();
      expect(result.content.length).toBeGreaterThan(0);
      expect(result.content[0].text).toContain('PROJ-123');
      expect(result.content[0].text).toContain('Duck Context Switch');
    });

    it('should handle missing ticket ID gracefully', async () => {
      const result = await getDuckContextSwitchInstructions({});
      
      expect(result.content[0].text).toContain('current ticket in context');
    });

    it('should include all required sections', async () => {
      const result = await getDuckContextSwitchInstructions({ ticketId: 'PROJ-456' });
      const text = result.content[0].text;
      
      // Check for key sections
      expect(text).toContain('Jira Ticket Analysis');
      expect(text).toContain('Confluence Knowledge Retrieval');
      expect(text).toContain('GitHub Context');
      expect(text).toContain('Synthesize Briefing');
      expect(text).toContain('Output Format');
    });

    it('should provide structured output format', async () => {
      const result = await getDuckContextSwitchInstructions({ ticketId: 'PROJ-789' });
      const text = result.content[0].text;
      
      expect(text).toContain('## Ticket Briefing:');
      expect(text).toContain('### 📋 Summary');
      expect(text).toContain('### 🎯 Acceptance Criteria');
      expect(text).toContain('### 🔗 Dependencies');
    });
  });

  // ============================================================================
  // Duck_Security_Audit Tests
  // ============================================================================

  describe('Duck_Security_Audit', () => {
    it('should generate security audit report with default settings', async () => {
      const result = await getDuckSecurityAuditInstructions({});
      
      expect(result.content).toBeDefined();
      expect(result.content[0].text).toContain('Duck Security Audit');
      expect(result.content[0].text).toContain('Quick (5 min)');
    });

    it('should support full scan type', async () => {
      const result = await getDuckSecurityAuditInstructions({ scanType: 'full' });
      const text = result.content[0].text;
      
      expect(text).toContain('Full (15 min)');
      expect(text).toContain('Extended Security Checks');
      expect(text).toContain('OWASP Top 10 Compliance');
    });

    it('should include all security check steps', async () => {
      const result = await getDuckSecurityAuditInstructions({ scanType: 'quick' });
      const text = result.content[0].text;
      
      expect(text).toContain('SonarQube Security Analysis');
      expect(text).toContain('GitHub Security Advisories');
      expect(text).toContain('Dependency Vulnerability Scan');
      expect(text).toContain('Secret Detection');
      expect(text).toContain('Security Best Practices Check');
    });

    it('should provide prioritized report format', async () => {
      const result = await getDuckSecurityAuditInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('🚨 Critical Issues');
      expect(text).toContain('⚠️ High Priority Issues');
      expect(text).toContain('📊 Security Metrics');
      expect(text).toContain('🎯 Recommended Actions');
    });

    it('should include custom repo and branch', async () => {
      const result = await getDuckSecurityAuditInstructions({
        repo: 'org/repo',
        branch: 'develop'
      });
      const text = result.content[0].text;
      
      expect(text).toContain('org/repo');
      expect(text).toContain('develop');
    });
  });

  // ============================================================================
  // Detect_Network_Hopping Tests
  // ============================================================================

  describe('Detect_Network_Hopping', () => {
    it('should generate network hopping detection report', async () => {
      const result = await getDetectNetworkHoppingInstructions({});
      
      expect(result.content).toBeDefined();
      expect(result.content[0].text).toContain('Detect Network Hopping');
      expect(result.content[0].text).toContain('STRICT');
    });

    it('should explain what network hopping is', async () => {
      const result = await getDetectNetworkHoppingInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('What is "Network Hopping"?');
      expect(text).toContain('What is ALLOWED?');
    });

    it('should provide red flag examples', async () => {
      const result = await getDetectNetworkHoppingInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('RED FLAGS');
      expect(text).toContain('fetch');
      expect(text).toContain('axios');
    });

    it('should provide green flag examples', async () => {
      const result = await getDetectNetworkHoppingInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('GREEN FLAGS');
      expect(text).toContain('nock');
      expect(text).toContain('MockAgent');
    });

    it('should support warning mode', async () => {
      const result = await getDetectNetworkHoppingInstructions({ strictMode: false });
      const text = result.content[0].text;
      
      expect(text).toContain('WARNING');
      expect(text).toContain('report violations');
    });

    it('should classify test types correctly', async () => {
      const result = await getDetectNetworkHoppingInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('Unit Test');
      expect(text).toContain('Service Component');
      expect(text).toContain('E2E');
      expect(text).toContain('Network Allowed?');
    });
  });

  // ============================================================================
  // Duck_Onboard_Codebase Tests
  // ============================================================================

  describe('Duck_Onboard_Codebase', () => {
    it('should generate onboarding briefing for junior developer', async () => {
      const result = await getDuckOnboardCodebaseInstructions({ developerLevel: 'junior' });
      
      expect(result.content).toBeDefined();
      expect(result.content[0].text).toContain('Junior Developer Instant Briefing');
    });

    it('should support different developer levels', async () => {
      const junior = await getDuckOnboardCodebaseInstructions({ developerLevel: 'junior' });
      const senior = await getDuckOnboardCodebaseInstructions({ developerLevel: 'senior' });
      
      expect(junior.content[0].text).toContain('Junior');
      expect(senior.content[0].text).toContain('Senior');
    });

    it('should include all onboarding sections', async () => {
      const result = await getDuckOnboardCodebaseInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('Repository Structure Analysis');
      expect(text).toContain('Architectural Decision Records');
      expect(text).toContain('Active Development Areas');
      expect(text).toContain('Team Knowledge Map');
      expect(text).toContain('First Ticket Recommendations');
      expect(text).toContain('Development Environment Setup');
    });

    it('should provide codebase map', async () => {
      const result = await getDuckOnboardCodebaseInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('## Codebase Map');
      expect(text).toContain('Directory Structure');
      expect(text).toContain('Entry Points');
    });

    it('should suggest first tickets', async () => {
      const result = await getDuckOnboardCodebaseInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('Recommended First Tickets');
      expect(text).toContain('Perfect for Day 1');
      expect(text).toContain('Week 1 Goals');
    });

    it('should provide setup checklist', async () => {
      const result = await getDuckOnboardCodebaseInstructions({});
      const text = result.content[0].text;
      
      expect(text).toContain('Setup Checklist');
      expect(text).toContain('Prerequisites');
      expect(text).toContain('Verification');
    });

    it('should support focus area customization', async () => {
      const result = await getDuckOnboardCodebaseInstructions({ 
        focusArea: 'frontend development' 
      });
      const text = result.content[0].text;
      
      expect(text).toContain('frontend development');
    });
  });

  // ============================================================================
  // Integration Tests
  // ============================================================================

  describe('Integration: Tool Orchestration', () => {
    it('should support complete onboarding flow', async () => {
      // Step 1: Onboard developer
      const onboard = await getDuckOnboardCodebaseInstructions({ developerLevel: 'junior' });
      expect(onboard.content[0].text).toContain('Welcome Aboard');
      
      // Step 2: Get context for first ticket
      const context = await getDuckContextSwitchInstructions({ ticketId: 'PROJ-101' });
      expect(context.content[0].text).toContain('Ticket Briefing');
      
      // Step 3: Run security check on code
      const security = await getDuckSecurityAuditInstructions({ scanType: 'quick' });
      expect(security.content[0].text).toContain('Security Audit Report');
      
      // Step 4: Check tests for network hopping
      const network = await getDetectNetworkHoppingInstructions({ strictMode: true });
      expect(network.content[0].text).toContain('Network Hopping Detection Report');
    });

    it('should support security-focused workflow', async () => {
      // Full security audit
      const fullAudit = await getDuckSecurityAuditInstructions({ scanType: 'full' });
      expect(fullAudit.content[0].text).toContain('OWASP Top 10');
      
      // Network hopping check
      const networkCheck = await getDetectNetworkHoppingInstructions({ strictMode: true });
      expect(networkCheck.content[0].text).toContain('STRICT');
    });

    it('should maintain consistent formatting across tools', async () => {
      const tools = [
        await getDuckContextSwitchInstructions({ ticketId: 'TEST-1' }),
        await getDuckSecurityAuditInstructions({}),
        await getDetectNetworkHoppingInstructions({}),
        await getDuckOnboardCodebaseInstructions({})
      ];
      
      // All tools should return content array
      tools.forEach(tool => {
        expect(tool.content).toBeDefined();
        expect(Array.isArray(tool.content)).toBe(true);
        expect(tool.content.length).toBeGreaterThan(0);
      });
    });
  });

  // ============================================================================
  // Edge Cases & Error Handling
  // ============================================================================

  describe('Edge Cases', () => {
    it('should handle empty ticket ID', async () => {
      const result = await getDuckContextSwitchInstructions({ ticketId: '' });
      expect(result.content[0].text).toBeDefined();
    });

    it('should handle very long repo names', async () => {
      const result = await getDuckSecurityAuditInstructions({
        repo: 'very-long-organization-name/very-long-repository-name'
      });
      expect(result.content[0].text).toContain('very-long-organization-name');
    });

    it('should handle special characters in inputs', async () => {
      const result = await getDuckContextSwitchInstructions({
        ticketId: 'PROJ-123-special!@#$%'
      });
      expect(result.content[0].text).toContain('PROJ-123-special');
    });

    it('should work with minimal parameters', async () => {
      const result1 = await getDuckContextSwitchInstructions({});
      const result2 = await getDuckSecurityAuditInstructions({});
      const result3 = await getDetectNetworkHoppingInstructions({});
      const result4 = await getDuckOnboardCodebaseInstructions({});
      
      [result1, result2, result3, result4].forEach(result => {
        expect(result.content).toBeDefined();
        expect(result.content.length).toBeGreaterThan(0);
      });
    });
  });

  // ============================================================================
  // PRD Compliance Tests
  // ============================================================================

  describe('PRD Compliance', () => {
    it('should align with "Reclaim Focus Debt" vision', async () => {
      const result = await getDuckContextSwitchInstructions({ ticketId: 'PROJ-1' });
      const text = result.content[0].text;
      
      // Should reduce interruptions by providing complete context
      expect(text).toContain('without requiring human interruption');
      expect(text).toContain('Key Contacts');
      expect(text).toContain('Relevant Documentation');
    });

    it('should align with "Shift-Left Assistant" vision', async () => {
      const result = await getDuckSecurityAuditInstructions({});
      const text = result.content[0].text;
      
      // Should catch issues early in development
      expect(text).toContain('Background Security Posture Scan');
      expect(text).toContain('Recommended Actions');
    });

    it('should enforce "No Network Hopping Rule"', async () => {
      const result = await getDetectNetworkHoppingInstructions({ strictMode: true });
      const text = result.content[0].text;
      
      expect(text).toContain('MUST NOT hop the network');
      expect(text).toContain('FAIL immediately if found');
    });

    it('should support "Faster Onboarding" KPI', async () => {
      const result = await getDuckOnboardCodebaseInstructions({ developerLevel: 'junior' });
      const text = result.content[0].text;
      
      expect(text).toContain('Time-to-First-PR');
      expect(text).toContain('First Day Plan');
      expect(text).toContain('30-Day Learning Path');
    });
  });
});
