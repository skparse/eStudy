---
title: "Risk Management"
lastUpdated: "2026-02-10"
---

# Software Risk Management

Risk management is the systematic process of identifying, analyzing, and responding to project risks. It aims to minimize the impact of negative events and maximize the opportunities for project success.

---

## What is Risk?

A risk is an uncertain event or condition that, if it occurs, has a positive or negative effect on a project's objectives.

### Risk Components

```
+------------------------------------------------------------------+
|                     RISK COMPONENTS                               |
+------------------------------------------------------------------+
|                                                                   |
|                         RISK                                      |
|                           |                                       |
|           +---------------+---------------+                       |
|           |                               |                       |
|           v                               v                       |
|   +--------------+               +--------------+                 |
|   | PROBABILITY  |               |   IMPACT     |                 |
|   +--------------+               +--------------+                 |
|   | Likelihood   |               | Severity of  |                 |
|   | of risk      |               | consequences |                 |
|   | occurring    |               | if risk      |                 |
|   |              |               | occurs       |                 |
|   +--------------+               +--------------+                 |
|                                                                   |
|   RISK EXPOSURE = Probability x Impact                            |
|                                                                   |
|   Example:                                                        |
|   - Probability: 30% (0.3)                                        |
|   - Impact: $50,000                                               |
|   - Risk Exposure: 0.3 x $50,000 = $15,000                       |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Risk Management Process

```
+------------------------------------------------------------------+
|                  RISK MANAGEMENT PROCESS                          |
+------------------------------------------------------------------+
|                                                                   |
|   +----------------+                                              |
|   |   1. RISK      |  Identify potential risks                   |
|   | IDENTIFICATION |  - Brainstorming                            |
|   |                |  - Checklists                               |
|   |                |  - Expert interviews                        |
|   +-------+--------+                                              |
|           |                                                       |
|           v                                                       |
|   +-------+--------+                                              |
|   |   2. RISK      |  Analyze probability and impact             |
|   |   ANALYSIS     |  - Qualitative analysis                     |
|   |                |  - Quantitative analysis                    |
|   +-------+--------+                                              |
|           |                                                       |
|           v                                                       |
|   +-------+--------+                                              |
|   |   3. RISK      |  Prioritize risks                           |
|   | PRIORITIZATION |  - Risk matrix                              |
|   |                |  - Risk score                               |
|   +-------+--------+                                              |
|           |                                                       |
|           v                                                       |
|   +-------+--------+                                              |
|   |   4. RISK      |  Plan responses                             |
|   |   RESPONSE     |  - Avoid, Transfer                          |
|   |   PLANNING     |  - Mitigate, Accept                         |
|   +-------+--------+                                              |
|           |                                                       |
|           v                                                       |
|   +-------+--------+                                              |
|   |   5. RISK      |  Track and control risks                    |
|   |   MONITORING   |  - Regular reviews                          |
|   |   & CONTROL    |  - Update risk register                     |
|   +----------------+                                              |
|                                                                   |
|   (Continuous cycle throughout project)                           |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 1. Risk Identification

### Common Software Project Risks

```
+------------------------------------------------------------------+
|                  COMMON SOFTWARE RISKS                            |
+------------------------------------------------------------------+
|                                                                   |
| TECHNICAL RISKS:                                                  |
| +------------------------------------------------------------+   |
| | - Technology is new/unfamiliar                             |   |
| | - Integration complexity                                    |   |
| | - Performance issues                                        |   |
| | - Security vulnerabilities                                  |   |
| | - Platform compatibility                                    |   |
| | - Technical debt accumulation                              |   |
| +------------------------------------------------------------+   |
|                                                                   |
| PROJECT MANAGEMENT RISKS:                                         |
| +------------------------------------------------------------+   |
| | - Unrealistic schedule                                      |   |
| | - Scope creep                                               |   |
| | - Budget overrun                                            |   |
| | - Poor communication                                        |   |
| | - Inadequate planning                                       |   |
| +------------------------------------------------------------+   |
|                                                                   |
| ORGANIZATIONAL RISKS:                                             |
| +------------------------------------------------------------+   |
| | - Resource availability                                     |   |
| | - Skill gaps in team                                        |   |
| | - Staff turnover                                            |   |
| | - Organizational restructuring                              |   |
| | - Conflicting priorities                                    |   |
| +------------------------------------------------------------+   |
|                                                                   |
| EXTERNAL RISKS:                                                   |
| +------------------------------------------------------------+   |
| | - Vendor/supplier issues                                    |   |
| | - Regulatory changes                                        |   |
| | - Market changes                                            |   |
| | - Economic factors                                          |   |
| | - Third-party dependencies                                  |   |
| +------------------------------------------------------------+   |
|                                                                   |
+------------------------------------------------------------------+
```

### Risk Identification Techniques

| Technique | Description |
|-----------|-------------|
| **Brainstorming** | Team generates risk ideas |
| **Delphi Technique** | Anonymous expert opinions |
| **Checklists** | Review common risk categories |
| **SWOT Analysis** | Strengths, Weaknesses, Opportunities, Threats |
| **Historical Data** | Review past project issues |
| **Root Cause Analysis** | Identify sources of risk |

---

## 2. Risk Analysis

### Qualitative Risk Analysis

```
+------------------------------------------------------------------+
|                QUALITATIVE RISK ANALYSIS                          |
+------------------------------------------------------------------+
|                                                                   |
| PROBABILITY SCALE:                                                |
| +-------+------------------+----------------------------+         |
| | Level |  Description     |   Probability Range        |         |
| +-------+------------------+----------------------------+         |
| | High  | Likely to occur  |   > 70%                   |         |
| | Medium| Possible         |   30% - 70%               |         |
| | Low   | Unlikely         |   < 30%                   |         |
| +-------+------------------+----------------------------+         |
|                                                                   |
| IMPACT SCALE:                                                     |
| +-------+------------------+----------------------------+         |
| | Level |  Description     |   Schedule/Cost Impact    |         |
| +-------+------------------+----------------------------+         |
| | High  | Severe impact    |   > 20% overrun           |         |
| | Medium| Moderate impact  |   10% - 20% overrun       |         |
| | Low   | Minor impact     |   < 10% overrun           |         |
| +-------+------------------+----------------------------+         |
|                                                                   |
+------------------------------------------------------------------+
```

### Probability-Impact Matrix

```
+------------------------------------------------------------------+
|                PROBABILITY-IMPACT MATRIX                          |
+------------------------------------------------------------------+
|                                                                   |
|                        IMPACT                                     |
|              Low        Medium        High                        |
|           +----------+----------+----------+                      |
|    High   |  Medium  |   High   | Critical |                      |
|           |   (M)    |   (H)    |   (C)    |                      |
| P         +----------+----------+----------+                      |
| R  Medium |   Low    |  Medium  |   High   |                      |
| O         |   (L)    |   (M)    |   (H)    |                      |
| B         +----------+----------+----------+                      |
|    Low    | Negligible|  Low    |  Medium  |                      |
|           |   (N)    |   (L)    |   (M)    |                      |
|           +----------+----------+----------+                      |
|                                                                   |
| Risk Priority:                                                    |
| - Critical (C): Immediate action required                         |
| - High (H): High priority, close monitoring                       |
| - Medium (M): Monitor regularly                                   |
| - Low (L): Accept or monitor occasionally                         |
| - Negligible (N): Can be ignored                                  |
|                                                                   |
+------------------------------------------------------------------+
```

### Quantitative Risk Analysis

```
+------------------------------------------------------------------+
|               QUANTITATIVE RISK ANALYSIS                          |
+------------------------------------------------------------------+
|                                                                   |
| 1. EXPECTED MONETARY VALUE (EMV)                                  |
|                                                                   |
|    EMV = Probability x Impact (in $)                             |
|                                                                   |
|    Example:                                                       |
|    +------------------+------+----------+---------+               |
|    | Risk             | Prob | Impact   | EMV     |               |
|    +------------------+------+----------+---------+               |
|    | Server failure   | 0.20 | $50,000  | $10,000 |               |
|    | Key person leaves| 0.30 | $30,000  | $9,000  |               |
|    | Vendor delay     | 0.40 | $20,000  | $8,000  |               |
|    +------------------+------+----------+---------+               |
|    | Total EMV                          | $27,000 |               |
|    +------------------+------+----------+---------+               |
|                                                                   |
| 2. DECISION TREE ANALYSIS                                         |
|                                                                   |
|                                Success (0.7)                      |
|                               /  +$100,000                        |
|    Decision  --> Option A --<                                     |
|       |          (-$20,000)  \                                    |
|       |                       Failure (0.3)                       |
|       |                        -$30,000                           |
|       |                                                           |
|       |                      Success (0.9)                        |
|       |                     /  +$60,000                           |
|       +---> Option B ------<                                      |
|             (-$10,000)      \                                     |
|                              Failure (0.1)                        |
|                               -$20,000                            |
|                                                                   |
|    EMV(A) = 0.7(100,000) + 0.3(-30,000) - 20,000 = $41,000       |
|    EMV(B) = 0.9(60,000) + 0.1(-20,000) - 10,000 = $42,000        |
|                                                                   |
|    Decision: Choose Option B (higher EMV)                         |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 3. Risk Response Strategies

### Response Strategies for Threats (Negative Risks)

```
+------------------------------------------------------------------+
|              RISK RESPONSE STRATEGIES - THREATS                   |
+------------------------------------------------------------------+
|                                                                   |
| 1. AVOID                                                          |
|    Eliminate the risk entirely                                    |
|                                                                   |
|    +------------------+    +------------------+                   |
|    |     RISK         | -> |  Change plan to  |                  |
|    | New technology   |    |  use proven tech |                  |
|    +------------------+    +------------------+                   |
|                                                                   |
| 2. TRANSFER                                                       |
|    Shift risk to third party                                      |
|                                                                   |
|    +------------------+    +------------------+                   |
|    |     RISK         | -> | Buy insurance or |                  |
|    | Hardware failure |    | outsource        |                  |
|    +------------------+    +------------------+                   |
|                                                                   |
| 3. MITIGATE                                                       |
|    Reduce probability or impact                                   |
|                                                                   |
|    +------------------+    +------------------+                   |
|    |     RISK         | -> | Add training,    |                  |
|    | Skill shortage   |    | hire expert      |                  |
|    +------------------+    +------------------+                   |
|                                                                   |
| 4. ACCEPT                                                         |
|    Accept consequences if risk occurs                             |
|                                                                   |
|    Active acceptance: Create contingency plan                     |
|    Passive acceptance: Deal with it when it happens              |
|                                                                   |
|    +------------------+    +------------------+                   |
|    |     RISK         | -> | Document risk,   |                  |
|    | Minor delay      |    | set aside buffer |                  |
|    +------------------+    +------------------+                   |
|                                                                   |
+------------------------------------------------------------------+
```

### Response Strategies for Opportunities (Positive Risks)

```
+------------------------------------------------------------------+
|            RISK RESPONSE STRATEGIES - OPPORTUNITIES               |
+------------------------------------------------------------------+
|                                                                   |
| 1. EXPLOIT                                                        |
|    Ensure opportunity is realized                                 |
|    Example: Assign best resources to critical feature             |
|                                                                   |
| 2. SHARE                                                          |
|    Partner with another party to realize benefit                  |
|    Example: Joint venture to enter new market                     |
|                                                                   |
| 3. ENHANCE                                                        |
|    Increase probability or impact                                 |
|    Example: Add resources to finish early for bonus               |
|                                                                   |
| 4. ACCEPT                                                         |
|    Take advantage if it happens, but don't pursue                |
|    Example: Acknowledge potential early completion                |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Risk Register

A risk register is a document that tracks all identified risks, their analysis, and response plans.

```
+------------------------------------------------------------------+
|                      RISK REGISTER                                |
+------------------------------------------------------------------+
|                                                                   |
| Project: E-Commerce Platform    Date: 2024-01-20                 |
|                                                                   |
| +----+------------------+------+------+-------+----------+-----+ |
| |ID  |Risk Description  |Prob  |Impact|Score  |Response  |Owner| |
| +----+------------------+------+------+-------+----------+-----+ |
| |R01 |Key developer     | H    | H    | 9     |Mitigate  |PM   | |
| |    |leaves project    |      |      |(3x3)  |Cross-    |     | |
| |    |                  |      |      |       |train team|     | |
| +----+------------------+------+------+-------+----------+-----+ |
| |R02 |Third-party API   | M    | H    | 6     |Transfer  |Tech | |
| |    |becomes unavailable|     |      |(2x3)  |Use backup|Lead | |
| |    |                  |      |      |       |provider  |     | |
| +----+------------------+------+------+-------+----------+-----+ |
| |R03 |Scope creep from  | H    | M    | 6     |Avoid     |PM   | |
| |    |stakeholders      |      |      |(3x2)  |Strict    |     | |
| |    |                  |      |      |       |change ctrl|    | |
| +----+------------------+------+------+-------+----------+-----+ |
| |R04 |Performance issues| L    | H    | 3     |Mitigate  |Tech | |
| |    |under high load   |      |      |(1x3)  |Load test |Lead | |
| |    |                  |      |      |       |early     |     | |
| +----+------------------+------+------+-------+----------+-----+ |
| |R05 |Budget overrun    | M    | M    | 4     |Accept    |PM   | |
| |    |                  |      |      |(2x2)  |10% buffer|     | |
| +----+------------------+------+------+-------+----------+-----+ |
|                                                                   |
| Score: H=3, M=2, L=1; Risk Score = Probability x Impact          |
|                                                                   |
+------------------------------------------------------------------+
```

### Detailed Risk Entry

```
+------------------------------------------------------------------+
|                   DETAILED RISK ENTRY                             |
+------------------------------------------------------------------+
|                                                                   |
| Risk ID: R01                                                      |
| Risk Title: Key Developer Leaves Project                          |
| Category: Resource/Personnel                                      |
| Date Identified: 2024-01-15                                       |
| Owner: Project Manager                                            |
|                                                                   |
| DESCRIPTION:                                                      |
| The lead backend developer has received external job offers       |
| and may leave before project completion.                          |
|                                                                   |
| ANALYSIS:                                                         |
| - Probability: High (70%) - Developer has expressed interest     |
| - Impact: High - 4-6 week delay, significant rework              |
| - Risk Score: 9 (High)                                           |
|                                                                   |
| RESPONSE PLAN:                                                    |
| Strategy: Mitigate                                                |
| Actions:                                                          |
| 1. Cross-train two other developers on critical modules          |
| 2. Document all architectural decisions and code                 |
| 3. Discuss retention options with HR                             |
| 4. Identify potential replacement candidates                      |
|                                                                   |
| CONTINGENCY PLAN (if risk occurs):                               |
| 1. Redistribute work among remaining developers                   |
| 2. Engage contractor with similar skills                         |
| 3. Prioritize critical path items                                 |
|                                                                   |
| TRIGGER:                                                          |
| Developer announces resignation                                   |
|                                                                   |
| STATUS TRACKING:                                                  |
| +------------+----------------------------------+                  |
| | Date       | Status Update                   |                  |
| +------------+----------------------------------+                  |
| | 2024-01-15 | Risk identified                 |                  |
| | 2024-01-20 | Cross-training started          |                  |
| | 2024-02-01 | Documentation 50% complete      |                  |
| +------------+----------------------------------+                  |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 5. Risk Monitoring and Control

### Risk Tracking Dashboard

```
+------------------------------------------------------------------+
|                   RISK TRACKING DASHBOARD                         |
+------------------------------------------------------------------+
|                                                                   |
| Project: E-Commerce Platform           Date: 2024-02-01          |
|                                                                   |
| RISK STATUS SUMMARY:                                              |
| +------------------+-------+                                      |
| | Critical Risks   |   1   |  [====]                             |
| | High Risks       |   3   |  [==========]                       |
| | Medium Risks     |   5   |  [================]                 |
| | Low Risks        |   4   |  [============]                     |
| | Closed Risks     |   2   |  [======]                           |
| +------------------+-------+                                      |
|                                                                   |
| TOP 5 RISKS BY SCORE:                                             |
| +------+---------------------------+-------+----------+           |
| | Rank | Risk                      | Score | Trend    |           |
| +------+---------------------------+-------+----------+           |
| | 1    | Key developer leaves      |   9   |   -->    |           |
| | 2    | Scope creep               |   6   |   ^      |           |
| | 3    | Third-party API failure   |   6   |   v      |           |
| | 4    | Budget overrun            |   4   |   -->    |           |
| | 5    | Performance issues        |   3   |   -->    |           |
| +------+---------------------------+-------+----------+           |
|                                                                   |
| Trend: ^ Increasing  v Decreasing  --> Stable                     |
|                                                                   |
| RISK EXPOSURE OVER TIME:                                          |
|                                                                   |
| Exposure                                                          |
|    ^                                                              |
|    |    *                                                         |
| 50K|   * *                                                        |
|    |  *   *                                                       |
| 40K| *     *                                                      |
|    |        *                                                     |
| 30K|         * *                                                  |
|    |            * *                                               |
| 20K|               * *                                            |
|    +---+---+---+---+---+---+---+--->                             |
|      W1  W2  W3  W4  W5  W6  W7   Week                            |
|                                                                   |
+------------------------------------------------------------------+
```

### Risk Review Meeting Agenda

```
+------------------------------------------------------------------+
|                 RISK REVIEW MEETING AGENDA                        |
+------------------------------------------------------------------+
|                                                                   |
| 1. REVIEW OPEN RISKS (15 min)                                     |
|    - Status update on each active risk                            |
|    - Changes in probability or impact                             |
|    - Effectiveness of mitigation actions                          |
|                                                                   |
| 2. NEW RISKS (10 min)                                             |
|    - Identify any new risks                                       |
|    - Initial assessment                                           |
|    - Assign owners                                                |
|                                                                   |
| 3. TRIGGERED RISKS (10 min)                                       |
|    - Risks that have occurred                                     |
|    - Contingency plan activation                                  |
|    - Lessons learned                                              |
|                                                                   |
| 4. RISKS TO CLOSE (5 min)                                         |
|    - Risks no longer applicable                                   |
|    - Successfully mitigated risks                                 |
|                                                                   |
| 5. ACTION ITEMS (5 min)                                           |
|    - Assign new action items                                      |
|    - Review pending actions                                       |
|                                                                   |
| Frequency: Weekly during high-risk phases                         |
|            Bi-weekly during stable phases                         |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Risk Management Best Practices

```
+------------------------------------------------------------------+
|               RISK MANAGEMENT BEST PRACTICES                      |
+------------------------------------------------------------------+
|                                                                   |
| 1. START EARLY                                                    |
|    - Begin risk identification in planning phase                  |
|    - Easier and cheaper to address early                          |
|                                                                   |
| 2. INVOLVE THE TEAM                                               |
|    - Different perspectives identify more risks                   |
|    - Team buy-in for risk responses                              |
|                                                                   |
| 3. DOCUMENT EVERYTHING                                            |
|    - Maintain comprehensive risk register                         |
|    - Track all decisions and changes                             |
|                                                                   |
| 4. REVIEW REGULARLY                                               |
|    - Risks change over time                                       |
|    - New risks emerge as project progresses                      |
|                                                                   |
| 5. COMMUNICATE PROACTIVELY                                        |
|    - Keep stakeholders informed                                   |
|    - No surprises when risks materialize                         |
|                                                                   |
| 6. LEARN FROM EXPERIENCE                                          |
|    - Conduct post-mortems                                         |
|    - Build organizational risk knowledge                         |
|                                                                   |
| 7. USE CONTINGENCY RESERVES                                       |
|    - Budget for unknown risks (management reserve)               |
|    - Time buffer for schedule risks                              |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Software Risk Items (Boehm's Top 10)

Barry Boehm identified the top 10 software risk items:

```
+------------------------------------------------------------------+
|               BOEHM'S TOP 10 SOFTWARE RISKS                       |
+------------------------------------------------------------------+
|                                                                   |
| +----+----------------------------------+------------------------+|
| | #  | Risk Item                        | Management Technique   ||
| +----+----------------------------------+------------------------+|
| | 1  | Personnel shortfalls             | Staffing with top      ||
| |    |                                  | talent, team building  ||
| +----+----------------------------------+------------------------+|
| | 2  | Unrealistic schedules and budgets| Detailed estimation,   ||
| |    |                                  | incremental development||
| +----+----------------------------------+------------------------+|
| | 3  | Developing wrong functions       | Requirements analysis, ||
| |    |                                  | prototyping, user      ||
| |    |                                  | involvement            ||
| +----+----------------------------------+------------------------+|
| | 4  | Developing wrong user interface  | Prototyping, user      ||
| |    |                                  | interface standards    ||
| +----+----------------------------------+------------------------+|
| | 5  | Gold plating (over-engineering)  | Requirements scrubbing,||
| |    |                                  | design to cost         ||
| +----+----------------------------------+------------------------+|
| | 6  | Continuing stream of requirement | Change control,        ||
| |    | changes                          | incremental delivery   ||
| +----+----------------------------------+------------------------+|
| | 7  | Shortfalls in externally         | Reference checking,    ||
| |    | furnished components             | compatibility analysis ||
| +----+----------------------------------+------------------------+|
| | 8  | Shortfalls in externally         | Reference checking,    ||
| |    | performed tasks                  | pre-award audits       ||
| +----+----------------------------------+------------------------+|
| | 9  | Real-time performance shortfalls | Simulation, modeling,  ||
| |    |                                  | prototyping            ||
| +----+----------------------------------+------------------------+|
| | 10 | Straining computer science       | Technical analysis,    ||
| |    | capabilities                     | cost-benefit analysis  ||
| +----+----------------------------------+------------------------+|
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- Risk management is a continuous process throughout the project
- Risks have two components: probability and impact
- Risk exposure = Probability x Impact
- Four response strategies for threats: Avoid, Transfer, Mitigate, Accept
- Risk register tracks all identified risks and responses
- Regular monitoring ensures risks are controlled
- Early risk identification is more cost-effective
- Team involvement improves risk identification and response

---

## Key Terms

| Term | Definition |
|------|------------|
| **Risk** | Uncertain event with positive or negative impact |
| **Probability** | Likelihood of risk occurring |
| **Impact** | Severity of consequences |
| **Risk Exposure** | Probability x Impact |
| **Mitigation** | Actions to reduce probability or impact |
| **Contingency** | Plan activated if risk occurs |
| **Risk Register** | Document tracking all risks |
| **Trigger** | Event indicating risk has occurred |
| **Risk Owner** | Person responsible for managing risk |
