---
title: "Quality Assurance"
lastUpdated: "2026-02-10"
---

# Software Quality Assurance

Software Quality Assurance (SQA) is a systematic approach to ensuring that software development processes and products meet defined standards and requirements. It encompasses all activities designed to provide confidence that a software entity will fulfill quality requirements.

---

## What is Software Quality?

Software quality is the degree to which a software product meets specified requirements and user expectations.

### Quality Perspectives

```
+------------------------------------------------------------------+
|                  SOFTWARE QUALITY PERSPECTIVES                    |
+------------------------------------------------------------------+
|                                                                   |
|                      SOFTWARE QUALITY                             |
|                            |                                      |
|         +------------------+------------------+                   |
|         |                  |                  |                   |
|         v                  v                  v                   |
|   +----------+       +----------+       +----------+              |
|   | Product  |       | Process  |       |  User    |              |
|   | Quality  |       | Quality  |       | Quality  |              |
|   +----------+       +----------+       +----------+              |
|   |          |       |          |       |          |              |
|   | - Does it|       | - Was it |       | - Does it|              |
|   |   work?  |       |   built  |       |   meet   |              |
|   | - Is it  |       |   right? |       |   needs? |              |
|   |   reliable?|     | - Follow |       | - Easy to|              |
|   | - Secure?|       |   stds?  |       |   use?   |              |
|   +----------+       +----------+       +----------+              |
|                                                                   |
+------------------------------------------------------------------+
```

### ISO/IEC 25010 Quality Model

```
+------------------------------------------------------------------+
|                ISO/IEC 25010 QUALITY MODEL                        |
+------------------------------------------------------------------+
|                                                                   |
|                     PRODUCT QUALITY                               |
|                          |                                        |
|   +--------+--------+--------+--------+--------+--------+         |
|   |        |        |        |        |        |        |         |
|   v        v        v        v        v        v        v         |
| +----+  +----+  +------+  +----+  +------+  +----+  +------+      |
| |Func|  |Perf|  |Compat|  |Usab|  |Relia|  |Secu|  |Maint |      |
| |tion|  |orm.|  |ibility|  |ility|  |bility|  |rity|  |ain. |      |
| |ality|  |Eff.|  |      |  |    |  |      |  |    |  |      |      |
| +----+  +----+  +------+  +----+  +------+  +----+  +------+      |
|   |       |        |        |        |        |        |          |
|   v       v        v        v        v        v        v          |
| Sub-characteristics:                                              |
|                                                                   |
| Functionality:  Completeness, Correctness, Appropriateness        |
| Performance:    Time behavior, Resource utilization, Capacity     |
| Compatibility:  Co-existence, Interoperability                    |
| Usability:      Learnability, Operability, Accessibility         |
| Reliability:    Maturity, Availability, Fault tolerance          |
| Security:       Confidentiality, Integrity, Non-repudiation      |
| Maintainability: Modularity, Reusability, Analyzability          |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Quality Assurance vs Quality Control

```
+------------------------------------------------------------------+
|              QUALITY ASSURANCE vs QUALITY CONTROL                 |
+------------------------------------------------------------------+
|                                                                   |
|      QUALITY ASSURANCE (QA)        |     QUALITY CONTROL (QC)    |
|      (Process-Oriented)            |     (Product-Oriented)       |
| -----------------------------------|-----------------------------  |
|                                    |                              |
|  - Focuses on PROCESS              |  - Focuses on PRODUCT        |
|  - Proactive (prevent defects)     |  - Reactive (find defects)   |
|  - Everyone's responsibility       |  - QC team responsibility    |
|  - Continuous activity             |  - Testing phase activity    |
|                                    |                              |
|  Activities:                       |  Activities:                 |
|  - Process definition              |  - Testing                   |
|  - Standards establishment         |  - Inspections               |
|  - Audits                          |  - Reviews                   |
|  - Training                        |  - Defect tracking           |
|  - Process improvement             |  - Metrics collection        |
|                                    |                              |
|         +---------------+          |         +---------------+    |
|         |   PREVENTION  |          |         |   DETECTION   |    |
|         +---------------+          |         +---------------+    |
|                                    |                              |
+------------------------------------------------------------------+

Relationship:
                +------------------+
                |      Quality     |
                |    Management    |
                +--------+---------+
                         |
           +-------------+-------------+
           |                           |
  +--------+--------+        +--------+--------+
  | Quality         |        | Quality         |
  | Assurance (QA)  |        | Control (QC)    |
  +-----------------+        +-----------------+
  | Process-focused |        | Product-focused |
  | Prevention      |        | Detection       |
  +-----------------+        +-----------------+
```

---

## Software Quality Assurance Activities

### SQA Activities Overview

```
+------------------------------------------------------------------+
|                     SQA ACTIVITIES                                |
+------------------------------------------------------------------+
|                                                                   |
| 1. STANDARDS AND PROCEDURES                                       |
|    +----------------------------------------------------------+  |
|    | - Establish coding standards                             |  |
|    | - Define development procedures                          |  |
|    | - Create documentation templates                         |  |
|    | - Set up configuration management                        |  |
|    +----------------------------------------------------------+  |
|                                                                   |
| 2. TECHNICAL REVIEWS                                              |
|    +----------------------------------------------------------+  |
|    | - Code reviews                                           |  |
|    | - Design reviews                                         |  |
|    | - Requirements reviews                                   |  |
|    | - Walkthroughs                                           |  |
|    +----------------------------------------------------------+  |
|                                                                   |
| 3. TESTING                                                        |
|    +----------------------------------------------------------+  |
|    | - Unit testing                                           |  |
|    | - Integration testing                                    |  |
|    | - System testing                                         |  |
|    | - Acceptance testing                                     |  |
|    +----------------------------------------------------------+  |
|                                                                   |
| 4. AUDITS                                                         |
|    +----------------------------------------------------------+  |
|    | - Process audits                                         |  |
|    | - Product audits                                         |  |
|    | - Compliance audits                                      |  |
|    +----------------------------------------------------------+  |
|                                                                   |
| 5. METRICS AND MEASUREMENT                                        |
|    +----------------------------------------------------------+  |
|    | - Collect quality metrics                                |  |
|    | - Analyze trends                                         |  |
|    | - Report to management                                   |  |
|    +----------------------------------------------------------+  |
|                                                                   |
+------------------------------------------------------------------+
```

### Code Review Process

```
+------------------------------------------------------------------+
|                    CODE REVIEW PROCESS                            |
+------------------------------------------------------------------+
|                                                                   |
|         +-------------+                                           |
|         | Code Ready  |                                           |
|         | for Review  |                                           |
|         +------+------+                                           |
|                |                                                  |
|                v                                                  |
|         +------+------+                                           |
|         | Select      |                                           |
|         | Reviewers   |                                           |
|         +------+------+                                           |
|                |                                                  |
|                v                                                  |
|         +------+------+                                           |
|         | Individual  |  Reviewers examine code independently    |
|         | Review      |  - Check against standards               |
|         |             |  - Identify issues                       |
|         +------+------+                                           |
|                |                                                  |
|                v                                                  |
|         +------+------+                                           |
|         | Review      |  Team discusses findings                 |
|         | Meeting     |  - Author responds to comments           |
|         |             |  - Reach consensus on issues             |
|         +------+------+                                           |
|                |                                                  |
|       +--------+--------+                                         |
|       |                 |                                         |
|       v                 v                                         |
| +-----+-----+     +-----+-----+                                   |
| | Approved  |     | Rework    |                                   |
| | (Minor or |     | Required  |                                   |
| | No Issues)|     |           |                                   |
| +-----+-----+     +-----+-----+                                   |
|       |                 |                                         |
|       v                 v                                         |
|  +---------+      +-----+-----+                                   |
|  | Merge   |      | Fix       |                                   |
|  | Code    |      | Issues    |-----> Back to Review             |
|  +---------+      +-----------+                                   |
|                                                                   |
| CODE REVIEW CHECKLIST:                                            |
| [ ] Code follows coding standards                                 |
| [ ] Proper error handling                                         |
| [ ] No security vulnerabilities                                   |
| [ ] Adequate comments and documentation                           |
| [ ] Unit tests included                                           |
| [ ] No code duplication                                           |
| [ ] Efficient algorithms                                          |
| [ ] Proper naming conventions                                     |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Software Quality Metrics

### Categories of Metrics

```
+------------------------------------------------------------------+
|                    SOFTWARE QUALITY METRICS                       |
+------------------------------------------------------------------+
|                                                                   |
|                      QUALITY METRICS                              |
|                           |                                       |
|     +--------------------++-------------------+                   |
|     |                    |                    |                   |
|     v                    v                    v                   |
| +--------+          +--------+          +--------+                |
| |Product |          |Process |          |Project |                |
| |Metrics |          |Metrics |          |Metrics |                |
| +--------+          +--------+          +--------+                |
|                                                                   |
+------------------------------------------------------------------+
```

### Product Metrics

```
+------------------------------------------------------------------+
|                     PRODUCT METRICS                               |
+------------------------------------------------------------------+
|                                                                   |
| 1. SIZE METRICS                                                   |
|    - Lines of Code (LOC)                                          |
|    - Function Points (FP)                                         |
|    - Number of Classes/Modules                                    |
|                                                                   |
| 2. COMPLEXITY METRICS                                             |
|    - Cyclomatic Complexity                                        |
|      V(G) = E - N + 2P                                           |
|    - Halstead Complexity Measures                                 |
|    - Depth of Inheritance                                         |
|                                                                   |
| 3. DEFECT METRICS                                                 |
|                                                                   |
|    Defect Density = Total Defects / Size (KLOC or FP)            |
|                                                                   |
|    Example: 50 defects in 10 KLOC = 5 defects/KLOC               |
|                                                                   |
|    Defect Removal Efficiency (DRE):                               |
|                                                                   |
|           Defects removed before release                          |
|    DRE = ---------------------------------- x 100%               |
|           Total defects (before + after)                          |
|                                                                   |
| 4. MAINTAINABILITY INDEX                                          |
|                                                                   |
|    MI = 171 - 5.2*ln(V) - 0.23*(G) - 16.2*ln(LOC)               |
|                                                                   |
|    Where: V = Halstead Volume                                     |
|           G = Cyclomatic Complexity                               |
|           LOC = Lines of Code                                     |
|                                                                   |
|    Interpretation:                                                |
|    MI > 85 : High maintainability                                 |
|    MI 65-85: Moderate maintainability                             |
|    MI < 65 : Low maintainability (needs attention)               |
|                                                                   |
+------------------------------------------------------------------+
```

### Process Metrics

```
+------------------------------------------------------------------+
|                     PROCESS METRICS                               |
+------------------------------------------------------------------+
|                                                                   |
| 1. DEFECT ARRIVAL RATE                                            |
|                                                                   |
|    Defects                                                        |
|      ^                                                            |
|      |    *                                                       |
|   50 |   * *                                                      |
|      |  *   *                                                     |
|   40 | *     *                                                    |
|      |        *                                                   |
|   30 |         *                                                  |
|      |          * *                                               |
|   20 |             * *                                            |
|      |                * * *                                       |
|   10 |                      * * * *                               |
|      +---+---+---+---+---+---+---+---+--->                        |
|        W1  W2  W3  W4  W5  W6  W7  W8    Week                     |
|                                                                   |
|    Decreasing rate indicates improving quality                    |
|                                                                   |
| 2. DEFECT RESOLUTION TIME                                         |
|                                                                   |
|    Average time to fix defects                                    |
|    By severity: Critical < 24h, High < 72h, Medium < 1 week      |
|                                                                   |
| 3. CODE REVIEW EFFECTIVENESS                                      |
|                                                                   |
|    Review Coverage = Reviewed Code / Total Code x 100%           |
|                                                                   |
|    Defects Found in Review                                        |
|    ------------------------- x 100% = Review Efficiency          |
|    Total Defects Found                                            |
|                                                                   |
| 4. TEST COVERAGE                                                  |
|                                                                   |
|    Code Coverage = Executed LOC / Total LOC x 100%               |
|    Branch Coverage = Executed Branches / Total Branches x 100%   |
|                                                                   |
+------------------------------------------------------------------+
```

### Quality Dashboard

```
+------------------------------------------------------------------+
|                    QUALITY DASHBOARD                              |
+------------------------------------------------------------------+
|                                                                   |
| Project: E-Commerce Platform           Sprint: 5                  |
| Date: 2024-02-10                                                  |
|                                                                   |
| +---------------------+-------------------+---------------------+ |
| |   DEFECT METRICS    |   CODE QUALITY    |  PROCESS METRICS   | |
| +---------------------+-------------------+---------------------+ |
| |                     |                   |                     | |
| | Open Defects: 15    | Code Coverage: 82%| Review Coverage: 95%| |
| | Critical: 1         | Branch Coverage:  | Tests Automated: 78%| |
| | High: 4             |  75%              | CI/CD Success: 92%  | |
| | Medium: 7           |                   |                     | |
| | Low: 3              | Maintainability:  | Build Freq: 5/day   | |
| |                     | Index: 78 (Good)  |                     | |
| | Defect Density:     |                   | Avg Fix Time:       | |
| | 3.2 per KLOC        | Cyclomatic        | Critical: 4h        | |
| |                     | Complexity: 12    | High: 18h           | |
| | DRE: 94%            | (Acceptable)      | Medium: 48h         | |
| +---------------------+-------------------+---------------------+ |
|                                                                   |
| TREND INDICATORS:                                                 |
| +-------------------------------------------------------------+  |
| | Metric              | Last Week | This Week | Trend         |  |
| +---------------------+-----------+-----------+---------------+  |
| | Open Defects        |    18     |    15     |  v (Better)   |  |
| | Code Coverage       |    80%    |    82%    |  ^ (Better)   |  |
| | Build Success Rate  |    95%    |    92%    |  v (Worse)    |  |
| +---------------------+-----------+-----------+---------------+  |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Capability Maturity Model (CMM/CMMI)

CMM/CMMI provides a framework for process improvement.

### CMMI Maturity Levels

```
+------------------------------------------------------------------+
|                    CMMI MATURITY LEVELS                           |
+------------------------------------------------------------------+
|                                                                   |
|  Level 5: OPTIMIZING                                              |
|  +----------------------------------------------------------+    |
|  | - Continuous process improvement                          |    |
|  | - Innovative ideas implemented                            |    |
|  | - Defect prevention focus                                 |    |
|  +----------------------------------------------------------+    |
|                         ^                                         |
|                         |                                         |
|  Level 4: QUANTITATIVELY MANAGED                                  |
|  +----------------------------------------------------------+    |
|  | - Processes measured and controlled                       |    |
|  | - Statistical process control                             |    |
|  | - Quality predictions possible                            |    |
|  +----------------------------------------------------------+    |
|                         ^                                         |
|                         |                                         |
|  Level 3: DEFINED                                                 |
|  +----------------------------------------------------------+    |
|  | - Standard processes documented                           |    |
|  | - Processes tailored for projects                        |    |
|  | - Organization-wide standards                             |    |
|  +----------------------------------------------------------+    |
|                         ^                                         |
|                         |                                         |
|  Level 2: MANAGED                                                 |
|  +----------------------------------------------------------+    |
|  | - Basic project management                                |    |
|  | - Requirements managed                                    |    |
|  | - Project planning and tracking                          |    |
|  +----------------------------------------------------------+    |
|                         ^                                         |
|                         |                                         |
|  Level 1: INITIAL                                                 |
|  +----------------------------------------------------------+    |
|  | - Ad hoc processes                                        |    |
|  | - Success depends on individuals                         |    |
|  | - Chaotic, unpredictable                                  |    |
|  +----------------------------------------------------------+    |
|                                                                   |
+------------------------------------------------------------------+
```

### CMMI Process Areas by Level

| Level | Process Areas |
|-------|--------------|
| **Level 2** | Requirements Management, Project Planning, Project Monitoring, Configuration Management, Quality Assurance |
| **Level 3** | Requirements Development, Technical Solution, Product Integration, Verification, Validation, Risk Management |
| **Level 4** | Quantitative Project Management, Organizational Process Performance |
| **Level 5** | Organizational Innovation, Causal Analysis and Resolution |

---

## ISO 9001 for Software

### ISO 9001 Principles

```
+------------------------------------------------------------------+
|                  ISO 9001 QUALITY PRINCIPLES                      |
+------------------------------------------------------------------+
|                                                                   |
|  1. CUSTOMER FOCUS                                                |
|     Meet and exceed customer requirements                         |
|                                                                   |
|  2. LEADERSHIP                                                    |
|     Leaders establish unity of purpose                            |
|                                                                   |
|  3. ENGAGEMENT OF PEOPLE                                          |
|     Competent, empowered people at all levels                    |
|                                                                   |
|  4. PROCESS APPROACH                                              |
|     Activities managed as interrelated processes                  |
|                                                                   |
|  5. IMPROVEMENT                                                   |
|     Ongoing focus on improvement                                  |
|                                                                   |
|  6. EVIDENCE-BASED DECISION MAKING                               |
|     Decisions based on data analysis                              |
|                                                                   |
|  7. RELATIONSHIP MANAGEMENT                                       |
|     Manage relationships with interested parties                  |
|                                                                   |
+------------------------------------------------------------------+
```

### ISO 9001 PDCA Cycle

```
+------------------------------------------------------------------+
|                      PDCA CYCLE                                   |
+------------------------------------------------------------------+
|                                                                   |
|                    +--------+                                     |
|                    |  PLAN  |                                     |
|                    | Establish                                    |
|                    | objectives                                   |
|                    +----+---+                                     |
|                         |                                         |
|            +------------+------------+                            |
|            |                         |                            |
|       +----+---+               +-----+----+                       |
|       |  ACT   |               |    DO    |                       |
|       | Take   |               | Implement|                       |
|       | action |               | processes|                       |
|       +----+---+               +----+-----+                       |
|            |                        |                             |
|            +------------+------------+                            |
|                         |                                         |
|                    +----+---+                                     |
|                    | CHECK  |                                     |
|                    | Monitor|                                     |
|                    | results|                                     |
|                    +--------+                                     |
|                                                                   |
|  PLAN: Establish objectives and processes                        |
|  DO:   Implement processes                                        |
|  CHECK: Monitor and measure against objectives                    |
|  ACT:  Take actions to improve performance                        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Quality Improvement Techniques

### Root Cause Analysis

```
+------------------------------------------------------------------+
|                   ROOT CAUSE ANALYSIS                             |
+------------------------------------------------------------------+
|                                                                   |
| FISHBONE (ISHIKAWA) DIAGRAM:                                      |
|                                                                   |
|     People          Process           Technology                  |
|         \             |                /                          |
|          \            |               /                           |
|           +           +              +                            |
|            \          |             /                             |
|             \         |            /                              |
|              +--------+--------+--+                               |
|                       |                                           |
|                       v                                           |
|                 +-----------+                                     |
|                 |  PROBLEM  |                                     |
|                 |  (Effect) |                                     |
|                 +-----------+                                     |
|                       ^                                           |
|              +--------+--------+--+                               |
|             /         |            \                              |
|            /          |             \                             |
|           +           +              +                            |
|          /            |               \                           |
|         /             |                \                          |
|    Environment     Methods           Materials                    |
|                                                                   |
|                                                                   |
| 5 WHYS TECHNIQUE:                                                 |
|                                                                   |
| Problem: Application crashed in production                        |
|                                                                   |
| Why 1: Memory exceeded limit                                      |
|    Why 2: Memory leak in code                                     |
|       Why 3: Objects not released after use                       |
|          Why 4: No garbage collection trigger                     |
|             Why 5: Code review missed the issue                   |
|                                                                   |
| Root Cause: Inadequate code review process                        |
| Solution: Enhance code review checklist for memory management    |
|                                                                   |
+------------------------------------------------------------------+
```

### Pareto Analysis

```
+------------------------------------------------------------------+
|                     PARETO ANALYSIS                               |
+------------------------------------------------------------------+
|                                                                   |
| 80/20 Rule: 80% of problems come from 20% of causes              |
|                                                                   |
| Defect Count                              Cumulative %            |
|    ^                                                   100%       |
| 50 |####                                        -----*-----       |
|    |####                                   ----*               80%|
| 40 |####  ----                        ----*                       |
|    |#### |####|                  ----*                             |
| 30 |#### |####|  ----       ----*                                 |
|    |#### |####| |####| ----*                                      |
| 20 |#### |####| |####|*----                                       |
|    |#### |####| |####|                                            |
| 10 |#### |####| |####| ----                                       |
|    |#### |####| |####||####| ----                                |
|  0 +-----+-----+-----+-----+-----+----->                          |
|     Input  Null  Auth  UI    Net                                 |
|     Valid  Ptr   Error Bug   Issue                               |
|                                                                   |
| Focus on top 20% causes (Input Validation, Null Pointer)         |
| to fix 80% of defects                                             |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Software Quality Standards Comparison

| Standard | Focus | Key Features |
|----------|-------|--------------|
| **CMMI** | Process maturity | 5 maturity levels, process areas |
| **ISO 9001** | Quality management | Customer focus, PDCA cycle |
| **ISO/IEC 25010** | Product quality | Quality characteristics |
| **IEEE 730** | SQA plans | SQA plan contents |
| **Six Sigma** | Defect reduction | DMAIC methodology |

---

## SQA Plan Contents (IEEE 730)

```
+------------------------------------------------------------------+
|                    SQA PLAN CONTENTS                              |
+------------------------------------------------------------------+
|                                                                   |
| 1. PURPOSE                                                        |
|    - Scope of SQA activities                                      |
|    - Quality objectives                                           |
|                                                                   |
| 2. REFERENCE DOCUMENTS                                            |
|    - Standards and procedures                                     |
|    - Related project documents                                    |
|                                                                   |
| 3. MANAGEMENT                                                     |
|    - Organization structure                                       |
|    - Tasks and responsibilities                                   |
|                                                                   |
| 4. DOCUMENTATION                                                  |
|    - Required documents                                           |
|    - Document reviews                                             |
|                                                                   |
| 5. STANDARDS, PRACTICES, CONVENTIONS                             |
|    - Coding standards                                             |
|    - Design standards                                             |
|                                                                   |
| 6. REVIEWS AND AUDITS                                             |
|    - Types of reviews                                             |
|    - Audit schedule                                               |
|                                                                   |
| 7. TESTING                                                        |
|    - Test planning                                                |
|    - Test coverage                                                |
|                                                                   |
| 8. PROBLEM REPORTING                                              |
|    - Defect tracking                                              |
|    - Corrective actions                                           |
|                                                                   |
| 9. TOOLS AND TECHNIQUES                                           |
|    - Quality tools                                                |
|    - Metrics collection                                           |
|                                                                   |
| 10. RECORDS                                                       |
|     - Quality records                                             |
|     - Retention policies                                          |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- SQA is a systematic approach to ensuring software quality
- Quality has multiple perspectives: product, process, and user
- QA focuses on process (prevention); QC focuses on product (detection)
- Key SQA activities: reviews, testing, audits, metrics
- CMMI provides maturity levels for process improvement
- ISO 9001 emphasizes customer focus and continuous improvement
- Quality metrics help measure and track quality
- Root cause analysis identifies underlying issues
- SQA plan documents quality activities and responsibilities

---

## Key Terms

| Term | Definition |
|------|------------|
| **SQA** | Software Quality Assurance |
| **QC** | Quality Control |
| **CMMI** | Capability Maturity Model Integration |
| **ISO 9001** | Quality management standard |
| **Code Review** | Systematic examination of code |
| **Defect Density** | Defects per unit size |
| **DRE** | Defect Removal Efficiency |
| **PDCA** | Plan-Do-Check-Act cycle |
| **Root Cause** | Fundamental reason for a problem |
| **Audit** | Independent examination of process/product |
