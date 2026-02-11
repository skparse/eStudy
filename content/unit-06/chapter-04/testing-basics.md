---
title: "Testing Fundamentals"
lastUpdated: "2026-02-10"
---

# Testing Fundamentals

Software testing is the process of evaluating a software application to detect differences between given input and expected output. Testing ensures that the software meets specified requirements and identifies defects before deployment.

---

## What is Software Testing?

Software testing is a verification and validation activity that checks whether software meets its specified requirements and user expectations.

### Testing Definition

```
+------------------------------------------------------------------+
|                    SOFTWARE TESTING                               |
+------------------------------------------------------------------+
|                                                                   |
|  Testing = Verification + Validation                              |
|                                                                   |
|  +---------------------------+   +---------------------------+   |
|  |      VERIFICATION         |   |       VALIDATION          |   |
|  +---------------------------+   +---------------------------+   |
|  |                           |   |                           |   |
|  | "Are we building the      |   | "Are we building the      |   |
|  |  product RIGHT?"          |   |  RIGHT product?"          |   |
|  |                           |   |                           |   |
|  | - Reviews                 |   | - Testing                 |   |
|  | - Walkthroughs            |   | - User acceptance         |   |
|  | - Inspections             |   | - Prototyping             |   |
|  | - Static analysis         |   | - Beta testing            |   |
|  |                           |   |                           |   |
|  | Focus: Process            |   | Focus: Product            |   |
|  +---------------------------+   +---------------------------+   |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Why is Testing Important?

### Cost of Defects

```
+------------------------------------------------------------------+
|               COST OF DEFECTS AT DIFFERENT PHASES                 |
+------------------------------------------------------------------+
|                                                                   |
|  Cost                                                             |
|   ^                                                               |
|   |                                              *                |
|   |                                           *  | 100x           |
|   |                                        *     |                |
|   |                                     *        |                |
|   |                              *               |                |
|   |                        *                     | 10x            |
|   |                  *                           |                |
|   |            *                                 |                |
|   |      *     | 1x                              |                |
|   +------+-----+--------+--------+--------+------+------------->  |
|        Require- Design  Coding  Testing  Release  Maintenance     |
|         ments                                                     |
|                                                                   |
|  The later a defect is found, the more expensive it is to fix!    |
|                                                                   |
+------------------------------------------------------------------+
```

### Testing Benefits

| Benefit | Description |
|---------|-------------|
| **Quality Assurance** | Ensures product meets standards |
| **Risk Reduction** | Identifies issues before deployment |
| **Cost Savings** | Early defect detection is cheaper |
| **Customer Satisfaction** | Delivers reliable software |
| **Compliance** | Meets regulatory requirements |

---

## Testing Terminology

### Key Terms

```
+------------------------------------------------------------------+
|                    TESTING TERMINOLOGY                            |
+------------------------------------------------------------------+
|                                                                   |
| ERROR (Mistake)                                                   |
| +------------------+   Human mistake in understanding or logic    |
| | Developer makes  |   Example: Misunderstanding requirements     |
| | a mistake        |                                              |
| +--------+---------+                                              |
|          |                                                        |
|          v                                                        |
| DEFECT (Bug/Fault)                                                |
| +------------------+   Manifestation of error in code            |
| | Code contains    |   Example: Wrong condition in if statement  |
| | incorrect logic  |                                              |
| +--------+---------+                                              |
|          |                                                        |
|          v (when executed)                                        |
| FAILURE                                                           |
| +------------------+   Observable incorrect behavior              |
| | System behaves   |   Example: Application crashes              |
| | incorrectly      |                                              |
| +------------------+                                              |
|                                                                   |
+------------------------------------------------------------------+
```

### Test Case vs Test Scenario

```
+------------------------------------------------------------------+
|              TEST CASE vs TEST SCENARIO                           |
+------------------------------------------------------------------+
|                                                                   |
| TEST SCENARIO (High-level):                                       |
| +-----------------------------------------------------------+    |
| | "Verify user login functionality"                         |    |
| +-----------------------------------------------------------+    |
|                           |                                       |
|                           v                                       |
| TEST CASES (Detailed):                                            |
| +-----------------------------------------------------------+    |
| | TC-01: Login with valid username and password             |    |
| +-----------------------------------------------------------+    |
| | TC-02: Login with invalid username                        |    |
| +-----------------------------------------------------------+    |
| | TC-03: Login with invalid password                        |    |
| +-----------------------------------------------------------+    |
| | TC-04: Login with empty fields                            |    |
| +-----------------------------------------------------------+    |
| | TC-05: Login with SQL injection attempt                   |    |
| +-----------------------------------------------------------+    |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Test Case Design

### Test Case Template

```
+------------------------------------------------------------------+
|                    TEST CASE TEMPLATE                             |
+------------------------------------------------------------------+
|                                                                   |
| Test Case ID    : TC-LOGIN-001                                    |
| Test Case Title : Verify successful login with valid credentials  |
| Module          : Authentication                                   |
| Priority        : High                                            |
| Author          : John Doe                                        |
| Created Date    : 2024-01-15                                      |
|                                                                   |
| PRECONDITIONS:                                                    |
| - User is registered with email: test@example.com                 |
| - User is on the login page                                       |
| - Internet connection is available                                |
|                                                                   |
| TEST STEPS:                                                       |
| +----+------------------------------------------+--------------+  |
| | #  | Step                                     | Expected     |  |
| +----+------------------------------------------+--------------+  |
| | 1  | Enter "test@example.com" in email field  | Email shown  |  |
| | 2  | Enter "Password123" in password field    | **** shown   |  |
| | 3  | Click "Login" button                     | Redirect to  |  |
| |    |                                          | dashboard    |  |
| +----+------------------------------------------+--------------+  |
|                                                                   |
| EXPECTED RESULT:                                                  |
| - User is logged in successfully                                  |
| - Dashboard page is displayed                                     |
| - Welcome message shows user's name                               |
|                                                                   |
| ACTUAL RESULT:         [To be filled during execution]            |
| STATUS:                [Pass/Fail/Blocked]                        |
| DEFECT ID:             [If failed, link to defect]                |
|                                                                   |
+------------------------------------------------------------------+
```

### Test Case Best Practices

| Practice | Description |
|----------|-------------|
| **One test, one thing** | Each test case tests one scenario |
| **Clear steps** | Steps should be unambiguous |
| **Independent** | Test cases should not depend on each other |
| **Repeatable** | Same results each time executed |
| **Traceable** | Linked to requirements |
| **Maintainable** | Easy to update when requirements change |

---

## Test Plan

A test plan documents the approach, scope, resources, and schedule for testing activities.

### Test Plan Structure

```
+------------------------------------------------------------------+
|                      TEST PLAN OUTLINE                            |
+------------------------------------------------------------------+
|                                                                   |
| 1. TEST PLAN IDENTIFIER                                           |
|    - Document ID, version, date                                   |
|                                                                   |
| 2. INTRODUCTION                                                   |
|    - Purpose, scope, objectives                                   |
|                                                                   |
| 3. TEST ITEMS                                                     |
|    - What will be tested                                          |
|    - What will NOT be tested                                      |
|                                                                   |
| 4. FEATURES TO BE TESTED                                          |
|    - List of features and priorities                              |
|                                                                   |
| 5. APPROACH/STRATEGY                                              |
|    - Types of testing to be performed                             |
|    - Testing techniques to be used                                |
|                                                                   |
| 6. PASS/FAIL CRITERIA                                             |
|    - Entry criteria                                               |
|    - Exit criteria                                                |
|    - Suspension criteria                                          |
|                                                                   |
| 7. TESTING DELIVERABLES                                           |
|    - Test cases, test reports, defect reports                     |
|                                                                   |
| 8. ENVIRONMENT REQUIREMENTS                                       |
|    - Hardware, software, network                                  |
|                                                                   |
| 9. RESOURCES AND RESPONSIBILITIES                                 |
|    - Team members and roles                                       |
|                                                                   |
| 10. SCHEDULE                                                      |
|     - Timeline, milestones                                        |
|                                                                   |
| 11. RISKS AND MITIGATION                                          |
|     - Identified risks and contingencies                          |
|                                                                   |
+------------------------------------------------------------------+
```

### Entry and Exit Criteria

```
+------------------------------------------------------------------+
|              ENTRY AND EXIT CRITERIA                              |
+------------------------------------------------------------------+
|                                                                   |
| ENTRY CRITERIA (Start testing when):                              |
| +------------------------------------------------------------+   |
| | - Test environment is ready                                |   |
| | - Test data is prepared                                    |   |
| | - Code is deployed to test environment                     |   |
| | - Unit testing is complete                                 |   |
| | - Test cases are reviewed and approved                     |   |
| | - Required documentation is available                      |   |
| +------------------------------------------------------------+   |
|                                                                   |
| EXIT CRITERIA (Stop testing when):                                |
| +------------------------------------------------------------+   |
| | - All planned test cases executed                          |   |
| | - Test pass rate >= 95%                                    |   |
| | - All critical/high defects fixed and verified             |   |
| | - No open showstopper defects                              |   |
| | - Test coverage >= 80%                                     |   |
| | - Sign-off from stakeholders                               |   |
| +------------------------------------------------------------+   |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Defect Life Cycle

### Defect States

```
+------------------------------------------------------------------+
|                    DEFECT LIFE CYCLE                              |
+------------------------------------------------------------------+
|                                                                   |
|                        +----------+                               |
|                        |   NEW    |                               |
|                        +----+-----+                               |
|                             |                                     |
|                             v                                     |
|                        +----+-----+                               |
|              +---------|  OPEN    |---------+                     |
|              |         +----+-----+         |                     |
|              |              |               |                     |
|              |              v               |                     |
|         Not Valid      +----+-----+    Duplicate                  |
|              |         | ASSIGNED |         |                     |
|              |         +----+-----+         |                     |
|              |              |               |                     |
|              v              v               v                     |
|        +----+-----+    +----+-----+   +----+-----+                |
|        | REJECTED |    |IN PROGRESS|  |DUPLICATE |                |
|        +----------+    +----+-----+   +----------+                |
|                             |                                     |
|                             v                                     |
|                        +----+-----+                               |
|                        |  FIXED   |                               |
|                        +----+-----+                               |
|                             |                                     |
|                    +--------+--------+                            |
|                    |                 |                            |
|                    v                 v                            |
|              +-----+----+      +-----+----+                       |
|              | VERIFIED |      | REOPENED |                       |
|              +-----+----+      +----------+                       |
|                    |                 |                            |
|                    v                 |                            |
|              +-----+----+            |                            |
|              |  CLOSED  |<-----------+                            |
|              +----------+                                         |
|                                                                   |
+------------------------------------------------------------------+
```

### Defect Report Template

```
+------------------------------------------------------------------+
|                    DEFECT REPORT                                  |
+------------------------------------------------------------------+
|                                                                   |
| Defect ID       : BUG-2024-0042                                   |
| Title           : Login fails with special characters in password |
| Severity        : High                                            |
| Priority        : P1                                              |
| Status          : Open                                            |
| Reported By     : Jane Smith                                      |
| Reported Date   : 2024-01-20                                      |
| Assigned To     : Development Team                                |
|                                                                   |
| ENVIRONMENT:                                                      |
| - OS: Windows 11                                                  |
| - Browser: Chrome 120.0                                           |
| - Build: v2.3.1                                                   |
|                                                                   |
| DESCRIPTION:                                                      |
| When attempting to login with a password containing special       |
| characters like @#$%, the system displays an error message        |
| "Invalid credentials" even though the credentials are correct.    |
|                                                                   |
| STEPS TO REPRODUCE:                                               |
| 1. Navigate to login page                                         |
| 2. Enter username: testuser@example.com                           |
| 3. Enter password: Test@123#                                      |
| 4. Click Login button                                             |
|                                                                   |
| EXPECTED RESULT:                                                  |
| User should be logged in successfully                             |
|                                                                   |
| ACTUAL RESULT:                                                    |
| Error message "Invalid credentials" displayed                     |
|                                                                   |
| ATTACHMENTS:                                                      |
| - screenshot_error.png                                            |
| - console_logs.txt                                                |
|                                                                   |
+------------------------------------------------------------------+
```

### Defect Severity vs Priority

```
+------------------------------------------------------------------+
|                SEVERITY vs PRIORITY                               |
+------------------------------------------------------------------+
|                                                                   |
| SEVERITY (Impact on system):                                      |
| +------------+----------------------------------------------+     |
| | Critical   | System crash, data loss, no workaround       |     |
| | High       | Major function not working, limited workaround|    |
| | Medium     | Function partially working                    |     |
| | Low        | Minor issue, cosmetic                         |     |
| +------------+----------------------------------------------+     |
|                                                                   |
| PRIORITY (Business urgency):                                      |
| +------------+----------------------------------------------+     |
| | P1         | Fix immediately, blocks release              |     |
| | P2         | Fix before release                           |     |
| | P3         | Fix in next release if possible              |     |
| | P4         | Fix when time permits                        |     |
| +------------+----------------------------------------------+     |
|                                                                   |
| EXAMPLES:                                                         |
| +----------------+-----------------+-----------------------------+ |
| | Severity       | Priority        | Example                     | |
| +----------------+-----------------+-----------------------------+ |
| | High           | High            | Payment processing fails    | |
| | High           | Low             | Admin feature crashes       | |
| |                |                 | (rarely used)               | |
| | Low            | High            | Company logo wrong on       | |
| |                |                 | home page (brand impact)    | |
| | Low            | Low             | Minor typo in help text     | |
| +----------------+-----------------+-----------------------------+ |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Testing Metrics

### Common Metrics

```
+------------------------------------------------------------------+
|                    TESTING METRICS                                |
+------------------------------------------------------------------+
|                                                                   |
| 1. TEST EXECUTION METRICS                                         |
|                                                                   |
|    Test Case Execution Rate = Executed Tests / Total Tests x 100  |
|                                                                   |
|    Test Pass Rate = Passed Tests / Executed Tests x 100           |
|                                                                   |
|    Example:                                                       |
|    Total: 100, Executed: 90, Passed: 85, Failed: 5                |
|    Execution Rate = 90/100 = 90%                                  |
|    Pass Rate = 85/90 = 94.4%                                      |
|                                                                   |
| 2. DEFECT METRICS                                                 |
|                                                                   |
|    Defect Density = Total Defects / Size (KLOC or FP)            |
|                                                                   |
|    Example: 50 defects in 10 KLOC = 5 defects/KLOC               |
|                                                                   |
|    Defect Removal Efficiency (DRE):                               |
|    DRE = Defects Found Before Release / Total Defects x 100       |
|                                                                   |
|    Example: Found 45 of 50 total defects                          |
|    DRE = 45/50 = 90%                                              |
|                                                                   |
| 3. TEST COVERAGE                                                  |
|                                                                   |
|    Requirement Coverage = Tested Requirements / Total Req x 100   |
|                                                                   |
|    Code Coverage = Executed Lines / Total Lines x 100             |
|                                                                   |
+------------------------------------------------------------------+
```

### Metrics Dashboard Example

```
+------------------------------------------------------------------+
|                 TEST METRICS DASHBOARD                            |
+------------------------------------------------------------------+
|                                                                   |
|  Project: E-Commerce v2.0        Sprint: Sprint 5                |
|  Date: 2024-01-25                                                 |
|                                                                   |
|  TEST EXECUTION:                                                  |
|  +----------------------------------------------------------+    |
|  |  Total Tests: 200                                         |    |
|  |  Executed:    180 [====================        ] 90%      |    |
|  |  Passed:      165 [=====================       ] 92%      |    |
|  |  Failed:       10                                         |    |
|  |  Blocked:       5                                         |    |
|  +----------------------------------------------------------+    |
|                                                                   |
|  DEFECT STATUS:                                                   |
|  +----------------------------------------------------------+    |
|  |  Open: 15    In Progress: 8    Fixed: 12    Closed: 45    |    |
|  |                                                           |    |
|  |  By Severity:                                             |    |
|  |  Critical: 2   High: 8   Medium: 12   Low: 58             |    |
|  +----------------------------------------------------------+    |
|                                                                   |
|  COVERAGE:                                                        |
|  +----------------------------------------------------------+    |
|  |  Requirement Coverage: 95%                                |    |
|  |  Code Coverage:        82%                                |    |
|  +----------------------------------------------------------+    |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Testing Principles

### Seven Principles of Software Testing

```
+------------------------------------------------------------------+
|              SEVEN PRINCIPLES OF SOFTWARE TESTING                 |
+------------------------------------------------------------------+
|                                                                   |
| 1. TESTING SHOWS PRESENCE OF DEFECTS                              |
|    Testing can show defects exist, but cannot prove they don't    |
|                                                                   |
| 2. EXHAUSTIVE TESTING IS IMPOSSIBLE                               |
|    Cannot test all input combinations; use risk-based approach    |
|                                                                   |
| 3. EARLY TESTING                                                  |
|    Start testing as early as possible in SDLC                     |
|                                                                   |
| 4. DEFECT CLUSTERING                                              |
|    Small number of modules contain most defects (80/20 rule)      |
|                                                                   |
| 5. PESTICIDE PARADOX                                              |
|    Same tests repeated won't find new bugs; update test cases     |
|                                                                   |
| 6. TESTING IS CONTEXT DEPENDENT                                   |
|    Testing approach varies by application type                    |
|                                                                   |
| 7. ABSENCE OF ERRORS FALLACY                                      |
|    Bug-free software is useless if it doesn't meet user needs     |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Test Environment

### Test Environment Setup

```
+------------------------------------------------------------------+
|                  TEST ENVIRONMENT                                 |
+------------------------------------------------------------------+
|                                                                   |
|  Development -----> Test -----> Staging -----> Production         |
|     (DEV)          (QA)         (UAT)           (PROD)            |
|                                                                   |
|  +---------------+                                                |
|  | DEV           |  Developer testing, unit tests                 |
|  | Environment   |  Frequent changes                              |
|  +---------------+                                                |
|         |                                                         |
|         v                                                         |
|  +---------------+                                                |
|  | TEST/QA       |  System testing, integration testing           |
|  | Environment   |  Stable builds                                 |
|  +---------------+                                                |
|         |                                                         |
|         v                                                         |
|  +---------------+                                                |
|  | STAGING/UAT   |  User acceptance testing                       |
|  | Environment   |  Production-like                               |
|  +---------------+                                                |
|         |                                                         |
|         v                                                         |
|  +---------------+                                                |
|  | PRODUCTION    |  Live system                                   |
|  | Environment   |  Real users                                    |
|  +---------------+                                                |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- Testing is essential for ensuring software quality
- Verification confirms we're building the product right
- Validation confirms we're building the right product
- Test cases should be clear, independent, and traceable
- Defects have severity (impact) and priority (urgency)
- The cost of fixing defects increases later in SDLC
- Testing metrics help track progress and quality
- Testing cannot prove absence of defects

---

## Key Terms

| Term | Definition |
|------|------------|
| **Error** | Human mistake in development |
| **Defect/Bug** | Flaw in the software |
| **Failure** | Observable incorrect behavior |
| **Test Case** | Set of conditions to verify feature |
| **Test Plan** | Document describing test approach |
| **Verification** | Are we building the product right? |
| **Validation** | Are we building the right product? |
| **Severity** | Impact of defect on system |
| **Priority** | Business urgency to fix defect |
