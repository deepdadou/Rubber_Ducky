/**
 * Detect_Network_Hopping Tool
 * 
 * Automated test guardrail - Static analysis to detect network calls in Unit/Component tests.
 * Enforces the "No Network Hopping Rule" from the 2025-2027 Quality Strategy.
 * 
 * PRD Mapping: "No Network Hopping Rule" - Tech Excellence Category (€2,000)
 */

import { z } from "zod";

export const getDetectNetworkHoppingInstructions = async (args: {
  testFiles?: string[];
  strictMode?: boolean;
}) => {
  const strictMode = args.strictMode ?? true;
  const testFiles = args.testFiles || ["all test files in current context"];
  
  return {
    content: [
      {
        type: "text" as const,
        text: `## 🚫 Detect Network Hopping: Automated Test Guardrail

**Files to Analyze:** ${testFiles.join(", ")}  
**Mode:** ${strictMode ? "STRICT (FAIL on any violation)" : "WARNING (report violations)"}

### The Golden Rule
> **Developer Confidence Tests (Unit, Component) MUST NOT hop the network.**
> They must run on \`localhost\` or a GHA runner without external dependencies.

### What is "Network Hopping"?
Network hopping occurs when a test:
- ❌ Makes real HTTP requests to external APIs
- ❌ Connects to a real database (not in-memory)
- ❌ Calls external services (email, SMS, payment gateways)
- ❌ Accesses file system outside temp directories
- ❌ Uses system time instead of mocked time
- ❌ Relies on environment-specific configuration

### What is ALLOWED?
- ✅ In-memory databases (e.g., SQLite in-memory, H2)
- ✅ Mocked HTTP clients (e.g., nock, MSW, fetch-mock)
- ✅ Test doubles for external services
- ✅ Localhost services started in test setup
- ✅ Mocked system time (e.g., jest.useFakeTimers)
- ✅ Environment variables from test config

### Step 1: Static Analysis - Import Detection
Scan test files for dangerous imports:

**RED FLAGS (Immediate FAIL in strict mode):**
\`\`\`typescript
import fetch from 'node-fetch'          // ❌ Real HTTP client
import axios from 'axios'               // ❌ Real HTTP client
import { Pool } from 'pg'              // ❌ Real DB connection
import { MongoClient } from 'mongodb'  // ❌ Real DB connection
import nodemailer from 'nodemailer'    // ❌ Real email service
import stripe from 'stripe'            // ❌ Real payment API
import AWS from 'aws-sdk'              // ❌ Real cloud service
\`\`\`

**GREEN FLAGS (Allowed with proper mocking):**
\`\`\`typescript
import nock from 'nock'                 // ✅ HTTP mocking
import { MockAgent } from 'undici'     // ✅ HTTP mocking
import { jest } from '@jest/globals'   // ✅ Mocking framework
import { vi } from 'vitest'            // ✅ Mocking framework
import { createMock } from '@golevelup/ts-jest' // ✅ Test utilities
\`\`\`

### Step 2: Pattern Detection - Code Analysis
Look for network hopping patterns:

**FAIL Patterns:**
\`\`\`typescript
// ❌ Direct fetch/axios calls
await fetch('https://api.example.com/data')
await axios.get('http://localhost:3000/api')

// ❌ Real database connections
const client = new Pool({ connectionString: process.env.DATABASE_URL })
await mongoose.connect(process.env.MONGODB_URI)

// ❌ Unmocked service calls
const result = await paymentService.charge(card)
await emailService.send(email)

// ❌ System time dependencies
const now = Date.now()
const today = new Date()
\`\`\`

**PASS Patterns:**
\`\`\`typescript
// ✅ Mocked HTTP
nock('https://api.example.com')
  .get('/data')
  .reply(200, { data: 'mocked' })

// ✅ In-memory database
const db = new MemoryDatabase()
await db.connect() // Uses in-memory store

// ✅ Test doubles
const mockPaymentService = {
  charge: vi.fn().mockResolvedValue({ success: true })
}

// ✅ Mocked time
jest.useFakeTimers()
jest.setSystemTime(new Date('2024-01-01'))
\`\`\`

### Step 3: Test Classification
Classify each test to determine if network hopping is allowed:

| Test Type | Network Allowed? | Location |
|-----------|-----------------|----------|
| **Unit Test** | ❌ NEVER | Base of pyramid |
| **Service Component** | ❌ NEVER | Base of pyramid |
| **Multi-Service Component** | ❌ NEVER | Base of pyramid |
| **UI Component** | ❌ NEVER | Base of pyramid |
| **Service API Integration** | ✅ Sandbox only | Intermediate |
| **Hybrid UI** | ⚠️ Limited | Intermediate |
| **User Level API Integration** | ✅ Staging/Prod | User Confidence |
| **E2E** | ✅ Critical paths only | User Confidence |

### Step 4: Generate Report

\`\`\`markdown
## Network Hopping Detection Report

### 📊 Summary
- **Files Analyzed:** [count]
- **Tests Found:** [count]
- **Violations:** [count]
- **Status:** ${strictMode ? "STRICT - Will FAIL on violations" : "WARNING - Reporting only"}

### ${strictMode ? "🚨 CRITICAL VIOLATIONS (Must Fix)" : "⚠️ Violations Found"}
| File | Test | Violation Type | Line | Severity |
|------|------|----------------|------|----------|
| user.test.ts | createUser | Real HTTP call | 23 | HIGH |
| payment.test.ts | processPayment | Real DB connection | 45 | HIGH |

### ✅ Compliant Tests
| File | Test | Type | Network Status |
|------|------|------|----------------|
| auth.test.ts | testLogin | Unit | ✅ Isolated |
| api.test.ts | testEndpoint | Component | ✅ Mocked |

### 🔧 Recommended Fixes
1. **user.test.ts:23** - Replace \`fetch()\` with \`nock\` mock
   \`\`\`typescript
   // Before:
   await fetch('https://api.example.com/user')
   
   // After:
   nock('https://api.example.com')
     .get('/user')
     .reply(200, { id: 1, name: 'Test' })
   \`\`\`

2. **payment.test.ts:45** - Use in-memory database
   \`\`\`typescript
   // Before:
   const db = new Database(process.env.TEST_DB_URL)
   
   // After:
   const db = new InMemoryDatabase()
   \`\`\`

### 📈 Test Pyramid Compliance
- **Unit Tests:** [count] ([%]) - ${/* check */ ''}
- **Component Tests:** [count] ([%]) - ${/* check */ ''}
- **Integration Tests:** [count] ([%]) - ${/* check */ ''}
- **E2E Tests:** [count] ([%]) - ${/* check */ ''}
\`\`\`

### Step 5: CI/CD Integration
For CI/CD guardrails, add this check to your pipeline:

\`\`\`yaml
# .github/workflows/test-guardrails.yml
- name: Detect Network Hopping
  run: |
    npm run test:network-check
    # FAILS if any unit/component test hops the network
\`\`\`

### Decision Logic
\`\`\`
IF (testType == "Unit" OR testType == "Component") AND hasNetworkCall:
    IF strictMode:
        RETURN "FAIL - Network hopping detected in ${strictMode ? "unit/component" : "test"}"
    ELSE:
        RETURN "WARNING - Consider mocking this dependency"
ELSE:
    RETURN "PASS - Test is compliant"
\`\`\`

**Enforcement:** This tool enforces the **2025-2027 Quality Strategy** and the **3 W's of Testing** (What, Where, When).

**Reference:** See PRD Section 4 - "The Audit Trigger"`,
      },
    ],
  };
};

export const detectNetworkHoppingSchema = {
  testFiles: z
    .array(z.string())
    .optional()
    .describe("List of test file paths to analyze. Analyzes all test files if omitted."),
  strictMode: z
    .boolean()
    .optional()
    .describe("If true, FAIL on any violation. If false, report warnings only. Defaults to true."),
};
