---
title: "Testing Levels"
lastUpdated: "2026-02-10"
---

# Testing Levels

Testing levels define the stages at which testing is performed during the software development life cycle. Each level focuses on specific aspects of the software and is performed at different phases of development.

---

## Overview of Testing Levels

```
+------------------------------------------------------------------+
|                    TESTING LEVELS                                 |
+------------------------------------------------------------------+
|                                                                   |
|                    +-------------------+                          |
|                    | ACCEPTANCE TESTING|  <-- Does it meet        |
|                    |   (UAT, Alpha,    |      business needs?     |
|                    |    Beta)          |                          |
|                    +--------+----------+                          |
|                             ^                                     |
|                    +--------+----------+                          |
|                    |  SYSTEM TESTING   |  <-- Does the complete   |
|                    |  (End-to-End)     |      system work?        |
|                    +--------+----------+                          |
|                             ^                                     |
|                    +--------+----------+                          |
|                    | INTEGRATION       |  <-- Do modules work     |
|                    | TESTING           |      together?           |
|                    +--------+----------+                          |
|                             ^                                     |
|                    +--------+----------+                          |
|                    |   UNIT TESTING    |  <-- Does each unit      |
|                    |   (Component)     |      work correctly?     |
|                    +-------------------+                          |
|                                                                   |
|   Scope:     Narrow <-----------------------> Broad              |
|   Done By:   Developers <-------------------> Users/Customers     |
|   Phase:     Early <-------------------------> Late              |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 1. Unit Testing

Unit testing is the first level of testing where individual components or modules are tested in isolation.

### Unit Testing Overview

```
+------------------------------------------------------------------+
|                      UNIT TESTING                                 |
+------------------------------------------------------------------+
|                                                                   |
|  What is a Unit?                                                  |
|  - Smallest testable part of software                             |
|  - Function, method, procedure, class                             |
|                                                                   |
|  +--------+    +--------+    +--------+    +--------+            |
|  | Unit A |    | Unit B |    | Unit C |    | Unit D |            |
|  +---+----+    +---+----+    +---+----+    +---+----+            |
|      |             |             |             |                  |
|      v             v             v             v                  |
|  +---+----+    +---+----+    +---+----+    +---+----+            |
|  | Test A |    | Test B |    | Test C |    | Test D |            |
|  +--------+    +--------+    +--------+    +--------+            |
|                                                                   |
|  Each unit tested independently with stubs and drivers            |
|                                                                   |
+------------------------------------------------------------------+
```

### Stubs and Drivers

```
+------------------------------------------------------------------+
|                   STUBS AND DRIVERS                               |
+------------------------------------------------------------------+
|                                                                   |
| DRIVER: Simulates calling module (calls the unit under test)      |
|                                                                   |
|   +----------+                                                    |
|   |  DRIVER  |  (Simulates Module A)                             |
|   +----+-----+                                                    |
|        |                                                          |
|        | calls                                                    |
|        v                                                          |
|   +----+-----+                                                    |
|   | Unit     |  (Unit Under Test)                                |
|   | Under    |                                                    |
|   | Test     |                                                    |
|   +----+-----+                                                    |
|        |                                                          |
|        | calls                                                    |
|        v                                                          |
|   +----+-----+                                                    |
|   |   STUB   |  (Simulates Module B)                             |
|   +----------+                                                    |
|                                                                   |
| STUB: Simulates called module (returns dummy data)                |
|                                                                   |
+------------------------------------------------------------------+
```

### Unit Test Example

```
+------------------------------------------------------------------+
|                  UNIT TEST EXAMPLE                                |
+------------------------------------------------------------------+
|                                                                   |
| Function to Test:                                                 |
|                                                                   |
|   function calculateDiscount(price, percentage) {                 |
|       if (percentage < 0 || percentage > 100) {                  |
|           throw new Error("Invalid percentage");                  |
|       }                                                           |
|       return price - (price * percentage / 100);                 |
|   }                                                               |
|                                                                   |
| Unit Tests:                                                       |
|                                                                   |
|   // Test Case 1: Normal discount                                 |
|   test("10% discount on $100 returns $90", () => {               |
|       expect(calculateDiscount(100, 10)).toBe(90);               |
|   });                                                             |
|                                                                   |
|   // Test Case 2: Zero discount                                   |
|   test("0% discount returns original price", () => {             |
|       expect(calculateDiscount(100, 0)).toBe(100);               |
|   });                                                             |
|                                                                   |
|   // Test Case 3: Full discount                                   |
|   test("100% discount returns 0", () => {                        |
|       expect(calculateDiscount(100, 100)).toBe(0);               |
|   });                                                             |
|                                                                   |
|   // Test Case 4: Invalid percentage                              |
|   test("Negative percentage throws error", () => {               |
|       expect(() => calculateDiscount(100, -10))                  |
|           .toThrow("Invalid percentage");                        |
|   });                                                             |
|                                                                   |
+------------------------------------------------------------------+
```

### Unit Testing Characteristics

| Aspect | Description |
|--------|-------------|
| **Scope** | Single function/method/class |
| **Performed By** | Developers |
| **When** | During development |
| **Environment** | Development environment |
| **Automation** | Highly automated |
| **Speed** | Very fast (milliseconds) |

---

## 2. Integration Testing

Integration testing verifies the interaction between integrated units or modules.

### Integration Testing Approaches

```
+------------------------------------------------------------------+
|               INTEGRATION TESTING APPROACHES                      |
+------------------------------------------------------------------+
|                                                                   |
| 1. BIG BANG INTEGRATION                                           |
|                                                                   |
|    All modules integrated at once                                 |
|                                                                   |
|    +---+  +---+  +---+  +---+                                    |
|    | A |  | B |  | C |  | D |                                    |
|    +---+  +---+  +---+  +---+                                    |
|      \      |      |      /                                       |
|       \     |      |     /                                        |
|        v    v      v    v                                         |
|       +------------------+                                        |
|       |    Integration   |                                        |
|       |      Test        |                                        |
|       +------------------+                                        |
|                                                                   |
|    Pros: Simple, fast for small systems                           |
|    Cons: Difficult to isolate defects, late testing              |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
| 2. TOP-DOWN INTEGRATION                                           |
|                                                                   |
|    Start from top module, use stubs for lower modules             |
|                                                                   |
|    Step 1:        Step 2:        Step 3:                         |
|       +---+          +---+          +---+                        |
|       | A |          | A |          | A |                        |
|       +-+-+          +-+-+          +-+-+                        |
|         |              |              |                           |
|     +---+---+      +---+---+      +---+---+                      |
|     |       |      |       |      |       |                      |
|   [Stub]  [Stub]   +---+ [Stub]   +---+  +---+                   |
|                    | B |          | B |  | C |                   |
|                    +---+          +---+  +---+                   |
|                                                                   |
|    Pros: Early testing of main control logic                      |
|    Cons: Need many stubs, lower modules tested late              |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
| 3. BOTTOM-UP INTEGRATION                                          |
|                                                                   |
|    Start from lowest modules, use drivers for upper modules       |
|                                                                   |
|    Step 1:        Step 2:        Step 3:                         |
|                                     +---+                         |
|                   [Driver]          | A |                        |
|                      |              +-+-+                         |
|                      |                |                           |
|                  +---+---+        +---+---+                       |
|   +---+  +---+   |       |       |       |                       |
|   | C |  | D |   +---+ +---+     +---+ +---+                     |
|   +---+  +---+   | C | | D |     | B | | C |                     |
|                  +---+ +---+     +---+ +---+                     |
|                                     |     |                       |
|                                   +---+ +---+                     |
|                                   | D | | E |                     |
|                                   +---+ +---+                     |
|                                                                   |
|    Pros: No stubs needed, earlier testing of core functions       |
|    Cons: Need many drivers, UI tested late                       |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
| 4. SANDWICH (HYBRID) INTEGRATION                                  |
|                                                                   |
|    Combines top-down and bottom-up approaches                     |
|                                                                   |
|         +---+     Top-down                                        |
|         | A |     (with stubs)                                    |
|         +-+-+                                                     |
|           |                                                       |
|       +---+---+   <-- Target layer                               |
|       |       |       (integration point)                        |
|     +---+   +---+                                                 |
|     | B |   | C |                                                 |
|     +-+-+   +-+-+                                                 |
|       |       |                                                   |
|     +---+   +---+  Bottom-up                                     |
|     | D |   | E |  (with drivers)                                |
|     +---+   +---+                                                 |
|                                                                   |
|    Pros: Parallel development, faster testing                     |
|    Cons: Complex to manage                                        |
|                                                                   |
+------------------------------------------------------------------+
```

### Integration Testing Example

```
+------------------------------------------------------------------+
|              INTEGRATION TEST EXAMPLE                             |
+------------------------------------------------------------------+
|                                                                   |
| E-commerce Order Processing:                                      |
|                                                                   |
|    +----------+     +-----------+     +----------+               |
|    |  Order   |---->| Inventory |---->| Payment  |               |
|    |  Service |     | Service   |     | Service  |               |
|    +----------+     +-----------+     +----------+               |
|                                                                   |
| Integration Tests:                                                |
|                                                                   |
| TC1: Order + Inventory Integration                                |
|   - Create order for available product                            |
|   - Verify inventory is decremented                               |
|   - Verify order status updated                                   |
|                                                                   |
| TC2: Order + Inventory + Payment Integration                      |
|   - Create order for available product                            |
|   - Process payment successfully                                  |
|   - Verify inventory decremented                                  |
|   - Verify order marked as paid                                   |
|                                                                   |
| TC3: Order with insufficient inventory                            |
|   - Create order for out-of-stock product                         |
|   - Verify appropriate error returned                             |
|   - Verify no payment attempted                                   |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 3. System Testing

System testing tests the complete integrated system to verify it meets specified requirements.

### System Testing Types

```
+------------------------------------------------------------------+
|                   SYSTEM TESTING TYPES                            |
+------------------------------------------------------------------+
|                                                                   |
|                    +------------------+                           |
|                    | SYSTEM TESTING   |                           |
|                    +--------+---------+                           |
|                             |                                     |
|      +------+------+--------+--------+------+------+              |
|      |      |      |        |        |      |      |              |
|      v      v      v        v        v      v      v              |
|   +----+ +----+ +------+ +-----+ +----+ +----+ +------+          |
|   |Func| |Perf| |Secur-| |Usab-| |Comp| |Regr| |Smoke |          |
|   |tion| |orm-| |ity   | |ility| |atib| |essi| |/Sanity|         |
|   |al  | |ance| |      | |     | |    | |on  | |      |          |
|   +----+ +----+ +------+ +-----+ +----+ +----+ +------+          |
|                                                                   |
+------------------------------------------------------------------+
```

### Types of System Testing

| Type | Purpose | Example |
|------|---------|---------|
| **Functional** | Verify features work | Login, checkout |
| **Performance** | Speed, scalability | Response time, throughput |
| **Security** | Vulnerability assessment | SQL injection, XSS |
| **Usability** | User experience | Navigation, accessibility |
| **Compatibility** | Cross-platform/browser | Chrome, Firefox, Safari |
| **Regression** | Previous functions still work | After code changes |
| **Smoke** | Basic functionality | Critical path works |
| **Sanity** | Specific functionality | New feature works |

### Performance Testing Types

```
+------------------------------------------------------------------+
|                PERFORMANCE TESTING TYPES                          |
+------------------------------------------------------------------+
|                                                                   |
| 1. LOAD TESTING                                                   |
|    Test under expected load                                       |
|                                                                   |
|    Users                                                          |
|      ^      Expected Load                                         |
|      |    +--------------+                                        |
|    100|----+              +----                                   |
|      |    |              |                                        |
|      +----+--------------+-----------> Time                       |
|                                                                   |
| 2. STRESS TESTING                                                 |
|    Test beyond normal capacity                                    |
|                                                                   |
|    Users            Breaking Point                                |
|      ^                   *                                        |
|      |                 * |                                        |
|      |              *    |                                        |
|      |           *       |                                        |
|      |        *          |                                        |
|      |     *             |                                        |
|      +----+--------------+-----------> Time                       |
|                                                                   |
| 3. SPIKE TESTING                                                  |
|    Test sudden increase in load                                   |
|                                                                   |
|    Users                                                          |
|      ^      +--+                                                  |
|      |      |  |                                                  |
|      |      |  |                                                  |
|    --+------+  +--+------+--+--> Time                             |
|                                                                   |
| 4. ENDURANCE/SOAK TESTING                                         |
|    Test over extended period                                      |
|                                                                   |
|    Users                                                          |
|      ^    +----------------------------------+                    |
|      |    |                                  |                    |
|      +----+----------------------------------+---> Time           |
|           |<-------- Extended Period ------->|                    |
|                                                                   |
+------------------------------------------------------------------+
```

### Security Testing Types

```
+------------------------------------------------------------------+
|                 SECURITY TESTING TYPES                            |
+------------------------------------------------------------------+
|                                                                   |
| 1. VULNERABILITY SCANNING                                         |
|    Automated tools scan for known vulnerabilities                 |
|    Tools: OWASP ZAP, Nessus, Qualys                              |
|                                                                   |
| 2. PENETRATION TESTING                                            |
|    Simulated attack to find exploitable vulnerabilities           |
|    Types: Black box, White box, Grey box                         |
|                                                                   |
| 3. SECURITY AUDITING                                              |
|    Review of code, configurations, and policies                   |
|    Compliance: PCI-DSS, HIPAA, SOC2                              |
|                                                                   |
| COMMON VULNERABILITIES (OWASP Top 10):                           |
| +----+----------------------------------------+                   |
| | 1  | Injection (SQL, Command)              |                   |
| | 2  | Broken Authentication                 |                   |
| | 3  | Sensitive Data Exposure               |                   |
| | 4  | XML External Entities (XXE)           |                   |
| | 5  | Broken Access Control                 |                   |
| | 6  | Security Misconfiguration             |                   |
| | 7  | Cross-Site Scripting (XSS)            |                   |
| | 8  | Insecure Deserialization              |                   |
| | 9  | Using Components with Vulnerabilities |                   |
| | 10 | Insufficient Logging & Monitoring     |                   |
| +----+----------------------------------------+                   |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 4. Acceptance Testing

Acceptance testing determines whether the system satisfies the business requirements and is ready for delivery.

### Types of Acceptance Testing

```
+------------------------------------------------------------------+
|              ACCEPTANCE TESTING TYPES                             |
+------------------------------------------------------------------+
|                                                                   |
|                 ACCEPTANCE TESTING                                |
|                        |                                          |
|         +--------------+--------------+                           |
|         |              |              |                           |
|         v              v              v                           |
|    +--------+     +--------+     +--------+                       |
|    |  User  |     | Alpha  |     |  Beta  |                       |
|    |Accept. |     | Testing|     | Testing|                       |
|    | (UAT)  |     |        |     |        |                       |
|    +--------+     +--------+     +--------+                       |
|                                                                   |
| UAT (User Acceptance Testing):                                    |
| - Done by end users                                               |
| - Validates business requirements                                 |
| - Uses real-world scenarios                                       |
|                                                                   |
| Alpha Testing:                                                    |
| - Done at developer's site                                        |
| - By internal users or QA team                                    |
| - Controlled environment                                          |
|                                                                   |
| Beta Testing:                                                     |
| - Done at customer's site                                         |
| - By external users                                               |
| - Real environment                                                |
|                                                                   |
+------------------------------------------------------------------+
```

### Alpha vs Beta Testing

```
+------------------------------------------------------------------+
|                 ALPHA vs BETA TESTING                             |
+------------------------------------------------------------------+
|                                                                   |
|        ALPHA TESTING              BETA TESTING                    |
|                                                                   |
|  +------------------+       +------------------+                  |
|  |  Developer Site  |       |  Customer Site   |                  |
|  +------------------+       +------------------+                  |
|           |                          |                            |
|           v                          v                            |
|  +------------------+       +------------------+                  |
|  | Internal Users   |       | External Users   |                  |
|  | (Dev/QA Team)    |       | (Real Customers) |                  |
|  +------------------+       +------------------+                  |
|           |                          |                            |
|           v                          v                            |
|  +------------------+       +------------------+                  |
|  | Controlled Env.  |       |  Real World Env. |                  |
|  +------------------+       +------------------+                  |
|           |                          |                            |
|           v                          v                            |
|  +------------------+       +------------------+                  |
|  | Bugs fixed       |       | Final feedback   |                  |
|  | immediately      |       | before release   |                  |
|  +------------------+       +------------------+                  |
|                                                                   |
+------------------------------------------------------------------+

Comparison Table:

| Aspect       | Alpha Testing        | Beta Testing          |
|--------------|---------------------|-----------------------|
| Location     | Developer's site    | Customer's site       |
| Testers      | Internal team       | External users        |
| Environment  | Lab/Test environment| Real environment      |
| Timing       | Before beta         | After alpha           |
| Feedback     | Immediate fixes     | Collected for release |
| Focus        | Functionality       | Real-world usage      |
```

### UAT Process

```
+------------------------------------------------------------------+
|                      UAT PROCESS                                  |
+------------------------------------------------------------------+
|                                                                   |
|  +-------------+                                                  |
|  | UAT Planning|                                                  |
|  |             |                                                  |
|  | - Define    |                                                  |
|  |   scope     |                                                  |
|  | - Identify  |                                                  |
|  |   testers   |                                                  |
|  | - Prepare   |                                                  |
|  |   test data |                                                  |
|  +------+------+                                                  |
|         |                                                         |
|         v                                                         |
|  +------+------+                                                  |
|  | Design UAT  |                                                  |
|  | Test Cases  |                                                  |
|  |             |                                                  |
|  | Based on:   |                                                  |
|  | - Business  |                                                  |
|  |   scenarios |                                                  |
|  | - User      |                                                  |
|  |   stories   |                                                  |
|  +------+------+                                                  |
|         |                                                         |
|         v                                                         |
|  +------+------+                                                  |
|  | Execute     |                                                  |
|  | UAT Tests   |                                                  |
|  |             |                                                  |
|  | - End users |                                                  |
|  |   execute   |                                                  |
|  | - Record    |                                                  |
|  |   results   |                                                  |
|  +------+------+                                                  |
|         |                                                         |
|         v                                                         |
|  +------+------+                                                  |
|  | UAT Sign-off|                                                  |
|  |             |                                                  |
|  | - Review    |                                                  |
|  |   results   |                                                  |
|  | - Business  |                                                  |
|  |   approval  |                                                  |
|  | - Go/No-go  |                                                  |
|  +-------------+                                                  |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Regression Testing

Regression testing ensures that new changes haven't broken existing functionality.

```
+------------------------------------------------------------------+
|                   REGRESSION TESTING                              |
+------------------------------------------------------------------+
|                                                                   |
|  When to Perform:                                                 |
|  - After bug fixes                                                |
|  - After new feature addition                                     |
|  - After code refactoring                                         |
|  - After environment changes                                      |
|                                                                   |
|  Regression Test Selection Strategies:                            |
|                                                                   |
|  +------------------+                                             |
|  | Retest All       |  Run all existing tests                    |
|  | (Comprehensive)  |  Pros: Thorough                            |
|  |                  |  Cons: Time-consuming                      |
|  +------------------+                                             |
|                                                                   |
|  +------------------+                                             |
|  | Test Selection   |  Run tests for changed areas               |
|  | (Selective)      |  Pros: Faster                              |
|  |                  |  Cons: May miss affected areas             |
|  +------------------+                                             |
|                                                                   |
|  +------------------+                                             |
|  | Test Prioritization| Run high-priority tests first           |
|  | (Risk-based)     |  Pros: Efficient                           |
|  |                  |  Cons: Low-priority bugs may be missed     |
|  +------------------+                                             |
|                                                                   |
|  Regression Test Suite:                                           |
|  +------------------------------------------------------+        |
|  |  Critical Path Tests (Always Run)                    |        |
|  |  +------------------------------------------------+  |        |
|  |  |  Feature-specific Tests (Run for changes)      |  |        |
|  |  |  +------------------------------------------+  |  |        |
|  |  |  |  Extended Tests (Run periodically)       |  |  |        |
|  |  |  +------------------------------------------+  |  |        |
|  |  +------------------------------------------------+  |        |
|  +------------------------------------------------------+        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Testing Level Comparison

| Aspect | Unit | Integration | System | Acceptance |
|--------|------|-------------|--------|------------|
| **Scope** | Single unit | Multiple units | Entire system | Business requirements |
| **Performed By** | Developers | Developers/Testers | Testers | End users |
| **Environment** | Development | Test | Staging | Production-like |
| **Focus** | Code logic | Interface | Requirements | Business needs |
| **Automation** | High | Medium | Medium | Low |
| **When** | Development | After unit tests | After integration | Before release |

---

## V-Model and Testing Levels

```
+------------------------------------------------------------------+
|                    V-MODEL TESTING                                |
+------------------------------------------------------------------+
|                                                                   |
| Requirements          +------------------+        Acceptance      |
|   Analysis  --------->| Business Require.|<------- Testing       |
|     |                 |    ments         |           ^            |
|     |                 +------------------+           |            |
|     v                                                |            |
| System      +------------------+        +------------------+      |
| Design ---->| System           |        | System Testing   |      |
|     |       | Specification    |        |                  |      |
|     |       +------------------+        +------------------+      |
|     v                                          ^                  |
| Architecture  +------------------+      +------------------+      |
| Design ------>| Architecture     |      | Integration      |      |
|     |         | Document         |      | Testing          |      |
|     |         +------------------+      +------------------+      |
|     v                                          ^                  |
| Module    +------------------+          +------------------+      |
| Design -->| Module           |          | Unit Testing     |      |
|     |     | Specification    |          |                  |      |
|     |     +------------------+          +------------------+      |
|     v                                          ^                  |
|     +------------------+                       |                  |
|     |     Coding       |-----------------------+                  |
|     +------------------+                                          |
|                                                                   |
|  Each development phase has corresponding test phase              |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- Unit testing tests individual components in isolation
- Integration testing verifies interaction between components
- System testing tests the complete system end-to-end
- Acceptance testing validates business requirements with users
- Alpha testing is internal; Beta testing is external
- Regression testing ensures changes don't break existing functionality
- Each testing level has specific scope, timing, and responsibility
- V-Model shows correspondence between development and testing phases

---

## Key Terms

| Term | Definition |
|------|------------|
| **Unit Testing** | Testing individual components |
| **Integration Testing** | Testing interaction between components |
| **System Testing** | Testing complete integrated system |
| **Acceptance Testing** | Validating business requirements |
| **Alpha Testing** | Internal testing at developer site |
| **Beta Testing** | External testing at customer site |
| **UAT** | User Acceptance Testing |
| **Regression Testing** | Testing after changes |
| **Stub** | Simulates called module |
| **Driver** | Simulates calling module |
