# PR: feat - AI Active Mentorship & Unit Tests

## Summary
This PR implements the AI Active Mentorship functionality and comprehensive unit tests for the Rubber Ducky MCP server.

## Changes

### Issue #12: AI Active Mentorship (€1000)

**File: `gemini.md`**
- Added "🦆 Duck Mode — Active Mentorship" section
- Implemented Socratic questioning framework
- Added source citation requirements
- Added per-persona tool discovery
- Defined non-judgmental, curious, teaching-oriented tone
- Added System 1 vs System 2 thinking explanation

**File: `src/server.ts`**
- Registered 4 new Duck tools:
  - `Duck_Context_Switch`
  - `Duck_Security_Audit`
  - `Detect_Network_Hopping`
  - `Duck_Onboard_Codebase`

**File: `src/tools/duckTools.ts` (NEW)**
- Implemented `getContextSwitchInstructions()` - Context switching with Jira/Confluence
- Implemented `getSecurityAuditInstructions()` - Security audit with CVE/Dependabot checks
- Implemented `getNetworkHoppingDetectionInstructions()` - Network hopping violation detection
- Implemented `getOnboardCodebaseInstructions()` - Architecture overview and onboarding

### Issue #13: Unit & Integration Tests (€1000)

**File: `src/tests/tools/duckCheck.test.ts` (NEW)**
- 20 unit tests for all 4 Duck tool functions
- Tests verify:
  - Content structure (text blocks)
  - Key terms (jira, confluence, dependabot, CVE, etc.)
  - Socratic questioning presence
  - Tool discovery suggestions
  - Source citations from gemini.md

**File: `src/tests/server.integration.test.ts` (UPDATED)**
- Added 4 new tool name assertions
- Added 4 integration tests for new Duck tools
- All 7 integration tests pass

## Test Results

```
✓ src/tests/tools/duckCheck.test.ts (20 tests)
✓ src/tests/server.integration.test.ts (7 tests)

Test Files  2 passed (2)
Tests  27 passed (27)
```

## Hackathon Category

**Innovation (€2000 total)**
- Moving from "Code Completion" to "Contextual Mentorship"
- Transforming the Rubber Duck into an active organizational agent
- Comprehensive test coverage ensures quality

## Verification

- [x] `npm run build` compiles clean (using esbuild)
- [x] `npm test` passes all 27 tests
- [x] All new tools registered and functional
- [x] Source citations included in all tool outputs
- [x] Socratic questioning implemented
- [x] Tool discovery per persona implemented

## Files Changed

- `gemini.md` - Updated with Active Mentorship section
- `src/server.ts` - Added 4 new tool registrations
- `src/tools/duckTools.ts` - NEW: 4 Duck tool implementations
- `src/tests/tools/duckCheck.test.ts` - NEW: 20 unit tests
- `src/tests/server.integration.test.ts` - Updated with 4 new tests
- `README.md` - Updated with new features
- `package.json` - Dependencies
- `tsconfig.json` - TypeScript config
- `vitest.config.ts` - Test config

---

**Submitted to:** AtlanTec AI Challenge 2026
**Category:** Innovation
**Author:** 王伟 (on behalf of 豆哥)
