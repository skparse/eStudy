---
title: "Project Planning"
lastUpdated: "2026-02-10"
---

# Software Project Planning

Software project planning involves defining the scope, estimating resources, creating schedules, and establishing processes to ensure successful project completion within constraints of time, cost, and quality.

---

## Project Planning Overview

```
+------------------------------------------------------------------+
|                   PROJECT PLANNING OVERVIEW                       |
+------------------------------------------------------------------+
|                                                                   |
|                     +------------------+                          |
|                     | PROJECT PLANNING |                          |
|                     +--------+---------+                          |
|                              |                                    |
|     +------------+-----------+------------+------------+          |
|     |            |           |            |            |          |
|     v            v           v            v            v          |
| +------+   +--------+   +-------+   +--------+   +--------+      |
| |Scope |   |Estima- |   |Schedu-|   |Resource|   | Risk   |      |
| |Defini|   |tion    |   |ling   |   |Planning|   |Planning|      |
| |tion  |   |        |   |       |   |        |   |        |      |
| +------+   +--------+   +-------+   +--------+   +--------+      |
|                                                                   |
|                     +------------------+                          |
|                     |   PROJECT PLAN   |                          |
|                     +------------------+                          |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Software Estimation

### Why Estimation is Important

- Budget allocation
- Resource planning
- Schedule creation
- Project feasibility assessment
- Client commitment

### Estimation Techniques

```
+------------------------------------------------------------------+
|                  ESTIMATION TECHNIQUES                            |
+------------------------------------------------------------------+
|                                                                   |
|  1. EXPERT JUDGMENT                                               |
|     - Based on experience of experts                              |
|     - Delphi technique for consensus                              |
|                                                                   |
|  2. ANALOGY-BASED                                                 |
|     - Compare with similar past projects                          |
|     - Adjust for differences                                      |
|                                                                   |
|  3. DECOMPOSITION                                                 |
|     - Break down into smaller components                          |
|     - Estimate each component                                     |
|     - Sum up estimates                                            |
|                                                                   |
|  4. ALGORITHMIC MODELS                                            |
|     - COCOMO (Constructive Cost Model)                           |
|     - Function Point Analysis                                     |
|     - Use-Case Points                                             |
|                                                                   |
+------------------------------------------------------------------+
```

---

## COCOMO Model

COCOMO (Constructive Cost Model) is an algorithmic software cost estimation model developed by Barry Boehm.

### COCOMO Levels

```
+------------------------------------------------------------------+
|                      COCOMO LEVELS                                |
+------------------------------------------------------------------+
|                                                                   |
|  +-------------------+                                            |
|  | BASIC COCOMO      |  Uses project size (KLOC) only            |
|  +-------------------+                                            |
|            |                                                      |
|            v                                                      |
|  +-------------------+                                            |
|  | INTERMEDIATE      |  Adds cost drivers (product,              |
|  | COCOMO            |  hardware, personnel, project)            |
|  +-------------------+                                            |
|            |                                                      |
|            v                                                      |
|  +-------------------+                                            |
|  | DETAILED COCOMO   |  Phase-wise estimation with               |
|  |                   |  cost drivers per phase                   |
|  +-------------------+                                            |
|                                                                   |
+------------------------------------------------------------------+
```

### Basic COCOMO Formulas

```
+------------------------------------------------------------------+
|                  BASIC COCOMO FORMULAS                            |
+------------------------------------------------------------------+
|                                                                   |
| Effort (E) = a * (KLOC)^b    [Person-Months]                     |
| Development Time (D) = c * (E)^d    [Months]                      |
| People Required (P) = E / D                                       |
|                                                                   |
| Where KLOC = Thousands of Lines of Code                           |
|                                                                   |
| Project Type Coefficients:                                        |
|                                                                   |
| +-------------+-------+-------+-------+-------+                   |
| | Mode        |   a   |   b   |   c   |   d   |                   |
| +-------------+-------+-------+-------+-------+                   |
| | Organic     |  2.4  | 1.05  |  2.5  | 0.38  |                   |
| | Semi-det.   |  3.0  | 1.12  |  2.5  | 0.35  |                   |
| | Embedded    |  3.6  | 1.20  |  2.5  | 0.32  |                   |
| +-------------+-------+-------+-------+-------+                   |
|                                                                   |
+------------------------------------------------------------------+
```

### COCOMO Project Modes

| Mode | Characteristics | Team | Example |
|------|-----------------|------|---------|
| **Organic** | Small team, familiar domain, flexible requirements | Small, experienced | Internal tools |
| **Semi-detached** | Medium team, mixed experience | Medium | Utility systems |
| **Embedded** | Tight constraints, high reliability | Large | Avionics, medical |

### COCOMO Example Calculation

```
+------------------------------------------------------------------+
|                   COCOMO EXAMPLE                                  |
+------------------------------------------------------------------+
|                                                                   |
| Problem: Estimate effort and time for a 50 KLOC organic project   |
|                                                                   |
| Given:                                                            |
|   - Size = 50 KLOC                                                |
|   - Mode = Organic (a=2.4, b=1.05, c=2.5, d=0.38)                |
|                                                                   |
| Solution:                                                         |
|                                                                   |
| Step 1: Calculate Effort                                          |
|   E = a * (KLOC)^b                                               |
|   E = 2.4 * (50)^1.05                                            |
|   E = 2.4 * 60.95                                                |
|   E = 146.28 Person-Months                                       |
|                                                                   |
| Step 2: Calculate Development Time                                |
|   D = c * (E)^d                                                  |
|   D = 2.5 * (146.28)^0.38                                        |
|   D = 2.5 * 7.47                                                 |
|   D = 18.68 Months                                               |
|                                                                   |
| Step 3: Calculate People Required                                 |
|   P = E / D                                                       |
|   P = 146.28 / 18.68                                             |
|   P = 7.83 ~ 8 People                                            |
|                                                                   |
| Result:                                                           |
|   - Effort: ~146 Person-Months                                    |
|   - Duration: ~19 Months                                          |
|   - Team Size: ~8 People                                          |
|                                                                   |
+------------------------------------------------------------------+
```

### Intermediate COCOMO

```
+------------------------------------------------------------------+
|                 INTERMEDIATE COCOMO                               |
+------------------------------------------------------------------+
|                                                                   |
| E = a * (KLOC)^b * EAF                                           |
|                                                                   |
| Where EAF = Effort Adjustment Factor                              |
|       EAF = Product of all cost driver ratings                    |
|                                                                   |
| COST DRIVERS (15 factors):                                        |
|                                                                   |
| PRODUCT ATTRIBUTES:                                               |
| +---------------------------+--------------------------------+    |
| | RELY | Required software reliability                      |    |
| | DATA | Database size                                      |    |
| | CPLX | Product complexity                                 |    |
| +---------------------------+--------------------------------+    |
|                                                                   |
| HARDWARE ATTRIBUTES:                                              |
| +---------------------------+--------------------------------+    |
| | TIME | Execution time constraint                          |    |
| | STOR | Main storage constraint                            |    |
| | VIRT | Virtual machine volatility                         |    |
| | TURN | Computer turnaround time                           |    |
| +---------------------------+--------------------------------+    |
|                                                                   |
| PERSONNEL ATTRIBUTES:                                             |
| +---------------------------+--------------------------------+    |
| | ACAP | Analyst capability                                 |    |
| | AEXP | Applications experience                            |    |
| | PCAP | Programmer capability                              |    |
| | VEXP | Virtual machine experience                         |    |
| | LEXP | Programming language experience                    |    |
| +---------------------------+--------------------------------+    |
|                                                                   |
| PROJECT ATTRIBUTES:                                               |
| +---------------------------+--------------------------------+    |
| | MODP | Use of modern programming practices                |    |
| | TOOL | Use of software tools                              |    |
| | SCED | Required development schedule                      |    |
| +---------------------------+--------------------------------+    |
|                                                                   |
| Rating Scale: Very Low (0.75) to Very High (1.40)                |
|                                                                   |
+------------------------------------------------------------------+
```

### COCOMO II

```
+------------------------------------------------------------------+
|                       COCOMO II                                   |
+------------------------------------------------------------------+
|                                                                   |
| Modern version for iterative and object-oriented development      |
|                                                                   |
| Three Sub-Models:                                                 |
|                                                                   |
| 1. APPLICATION COMPOSITION MODEL                                  |
|    - For prototyping, GUI builders                                |
|    - Uses Object Points                                           |
|                                                                   |
| 2. EARLY DESIGN MODEL                                             |
|    - Early stages when less is known                              |
|    - Uses Function Points or KLOC                                 |
|    - 7 cost drivers                                               |
|                                                                   |
| 3. POST-ARCHITECTURE MODEL                                        |
|    - After architecture is defined                                |
|    - Most detailed estimation                                     |
|    - 17 cost drivers + 5 scale factors                           |
|                                                                   |
| COCOMO II Formula:                                                |
|                                                                   |
| E = A * (Size)^SF * Product(EM)                                  |
|                                                                   |
| Where:                                                            |
|   A = Calibration constant (2.94)                                |
|   SF = Scale Factor = 0.91 + 0.01 * Sum(SF_i)                    |
|   EM = Effort Multipliers (cost drivers)                         |
|                                                                   |
| Scale Factors:                                                    |
| +------+--------------------------------------------+             |
| | PREC | Precedentedness (familiarity)              |             |
| | FLEX | Development flexibility                    |             |
| | RESL | Architecture/risk resolution               |             |
| | TEAM | Team cohesion                              |             |
| | PMAT | Process maturity (CMM level)               |             |
| +------+--------------------------------------------+             |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Function Point Analysis

Function Point Analysis measures software size based on functionality delivered to the user.

### Function Point Components

```
+------------------------------------------------------------------+
|                  FUNCTION POINT ANALYSIS                          |
+------------------------------------------------------------------+
|                                                                   |
| Five Function Types:                                              |
|                                                                   |
| TRANSACTIONAL FUNCTIONS:                                          |
| +------------------+                                              |
| | External Inputs  |  Data entering from outside (screens)       |
| | (EI)             |  Example: User registration form             |
| +------------------+                                              |
| | External Outputs |  Data leaving to outside (reports)          |
| | (EO)             |  Example: Sales report generation           |
| +------------------+                                              |
| | External Inquiries| Query and response (read-only)             |
| | (EQ)             |  Example: Search results display            |
| +------------------+                                              |
|                                                                   |
| DATA FUNCTIONS:                                                   |
| +------------------+                                              |
| | Internal Logical |  Data maintained within system               |
| | Files (ILF)      |  Example: Customer database table           |
| +------------------+                                              |
| | External Interface| Data referenced from external              |
| | Files (EIF)      |  Example: Tax rate lookup table            |
| +------------------+                                              |
|                                                                   |
+------------------------------------------------------------------+
```

### Function Point Weights

```
+------------------------------------------------------------------+
|                  FUNCTION POINT WEIGHTS                           |
+------------------------------------------------------------------+
|                                                                   |
| +------------------+--------+---------+---------+                 |
| | Function Type    | Simple | Average | Complex |                 |
| +------------------+--------+---------+---------+                 |
| | External Inputs  |   3    |    4    |    6    |                 |
| | External Outputs |   4    |    5    |    7    |                 |
| | External Inquiries|  3    |    4    |    6    |                 |
| | Internal Log. Files| 7    |   10    |   15    |                 |
| | External Int. Files| 5    |    7    |   10    |                 |
| +------------------+--------+---------+---------+                 |
|                                                                   |
| Complexity based on:                                              |
| - Data Element Types (DET) - fields                               |
| - Record Element Types (RET) - subtypes                           |
| - File Types Referenced (FTR) - tables accessed                   |
|                                                                   |
+------------------------------------------------------------------+
```

### UFP Calculation

```
+------------------------------------------------------------------+
|            UNADJUSTED FUNCTION POINTS (UFP)                       |
+------------------------------------------------------------------+
|                                                                   |
| UFP = Sum of (Count * Weight) for each function type              |
|                                                                   |
| Example Calculation:                                              |
|                                                                   |
| +------------------+----------+--------+-----------+              |
| | Function Type    | Count    | Weight | Subtotal  |              |
| +------------------+----------+--------+-----------+              |
| | EI - Simple      |    5     |   3    |    15     |              |
| | EI - Average     |    3     |   4    |    12     |              |
| | EO - Average     |    4     |   5    |    20     |              |
| | EO - Complex     |    2     |   7    |    14     |              |
| | EQ - Simple      |    6     |   3    |    18     |              |
| | ILF - Average    |    3     |  10    |    30     |              |
| | EIF - Simple     |    2     |   5    |    10     |              |
| +------------------+----------+--------+-----------+              |
| | TOTAL UFP        |          |        |   119     |              |
| +------------------+----------+--------+-----------+              |
|                                                                   |
+------------------------------------------------------------------+
```

### Adjusted Function Points

```
+------------------------------------------------------------------+
|               ADJUSTED FUNCTION POINTS (AFP)                      |
+------------------------------------------------------------------+
|                                                                   |
| AFP = UFP * VAF                                                   |
|                                                                   |
| Where VAF = Value Adjustment Factor                               |
|       VAF = 0.65 + 0.01 * Sum(GSC_i)                             |
|                                                                   |
| GSC = General System Characteristics (14 factors)                 |
|       Each rated 0 (no influence) to 5 (strong influence)        |
|                                                                   |
| +----+--------------------------------+                           |
| | 1  | Data Communications            |                           |
| | 2  | Distributed Data Processing    |                           |
| | 3  | Performance                    |                           |
| | 4  | Heavily Used Configuration     |                           |
| | 5  | Transaction Rate               |                           |
| | 6  | Online Data Entry              |                           |
| | 7  | End User Efficiency            |                           |
| | 8  | Online Update                  |                           |
| | 9  | Complex Processing             |                           |
| | 10 | Reusability                    |                           |
| | 11 | Installation Ease              |                           |
| | 12 | Operational Ease               |                           |
| | 13 | Multiple Sites                 |                           |
| | 14 | Facilitate Change              |                           |
| +----+--------------------------------+                           |
|                                                                   |
| VAF Range: 0.65 (all 0s) to 1.35 (all 5s)                        |
|                                                                   |
| Example:                                                          |
|   If Sum(GSC) = 45                                                |
|   VAF = 0.65 + 0.01 * 45 = 1.10                                  |
|   AFP = 119 * 1.10 = 130.9 ~ 131 FP                              |
|                                                                   |
+------------------------------------------------------------------+
```

### FP to LOC Conversion

```
+------------------------------------------------------------------+
|                    FP TO LOC CONVERSION                           |
+------------------------------------------------------------------+
|                                                                   |
| LOC = FP * Language Factor                                        |
|                                                                   |
| +--------------------+-----------------+                          |
| | Language           | LOC per FP      |                          |
| +--------------------+-----------------+                          |
| | Assembly           |    320          |                          |
| | C                  |    128          |                          |
| | COBOL              |    105          |                          |
| | C++                |     64          |                          |
| | Java               |     53          |                          |
| | C#                 |     54          |                          |
| | JavaScript         |     47          |                          |
| | Python             |     35          |                          |
| | SQL                |     13          |                          |
| +--------------------+-----------------+                          |
|                                                                   |
| Example:                                                          |
|   FP = 131                                                        |
|   Language = Java (53 LOC/FP)                                    |
|   LOC = 131 * 53 = 6,943 lines of code                           |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Work Breakdown Structure (WBS)

WBS is a hierarchical decomposition of the project into manageable work packages.

### WBS Structure

```
+------------------------------------------------------------------+
|                WORK BREAKDOWN STRUCTURE                           |
+------------------------------------------------------------------+
|                                                                   |
|                    [Project]                                      |
|                    E-Commerce                                     |
|                    Website                                        |
|                        |                                          |
|        +-------+-------+-------+-------+                          |
|        |       |       |       |       |                          |
|        v       v       v       v       v                          |
|   [Phase 1] [Phase 2] [Phase 3] [Phase 4] [Phase 5]              |
|   Analysis  Design   Develop   Testing  Deploy                   |
|        |                                                          |
|   +----+----+                                                     |
|   |         |                                                     |
|   v         v                                                     |
| [1.1]     [1.2]                                                  |
| Require-  Use Case                                               |
| ments     Analysis                                               |
|   |                                                               |
| +-+-+                                                             |
| |   |                                                             |
| v   v                                                             |
|[1.1.1] [1.1.2]                                                   |
|Stake-  Document                                                  |
|holder  Require-                                                  |
|Mtgs    ments                                                     |
|                                                                   |
| WBS Dictionary:                                                   |
| +--------+--------------------------------+--------+              |
| | WBS ID | Description                    | Hours  |              |
| +--------+--------------------------------+--------+              |
| | 1.1.1  | Stakeholder interviews         |   40   |              |
| | 1.1.2  | Document requirements          |   24   |              |
| | 1.2    | Use case analysis              |   60   |              |
| +--------+--------------------------------+--------+              |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Project Scheduling

### Gantt Chart

```
+------------------------------------------------------------------+
|                      GANTT CHART                                  |
+------------------------------------------------------------------+
|                                                                   |
| Task         |Week 1|Week 2|Week 3|Week 4|Week 5|Week 6|Week 7|  |
| -------------+------+------+------+------+------+------+------+  |
| Requirements |======|======|      |      |      |      |      |  |
| Design       |      |======|======|      |      |      |      |  |
| Development  |      |      |======|======|======|      |      |  |
| Testing      |      |      |      |======|======|======|      |  |
| Deployment   |      |      |      |      |      |======|======|  |
|                                                                   |
| Legend:                                                           |
| ====== = Task duration                                            |
|                                                                   |
| Benefits:                                                         |
| - Visual timeline                                                 |
| - Easy to understand                                              |
| - Shows task duration and overlap                                 |
|                                                                   |
| Limitations:                                                      |
| - Doesn't show dependencies clearly                               |
| - Hard to see critical path                                       |
|                                                                   |
+------------------------------------------------------------------+
```

### PERT/CPM Network

```
+------------------------------------------------------------------+
|                    PERT/CPM NETWORK                               |
+------------------------------------------------------------------+
|                                                                   |
| PERT = Program Evaluation and Review Technique                    |
| CPM = Critical Path Method                                        |
|                                                                   |
| Network Diagram:                                                  |
|                                                                   |
|          B (3)                                                    |
|         /    \                                                    |
|        /      \                                                   |
|   A(2)/        \D(4)                                             |
|      /    C(5)  \                                                 |
|     *-------->----*-------->F(3)---->*                           |
|     1             3         5        6                            |
|      \          /                                                 |
|       \   E(2)/                                                   |
|        \    /                                                     |
|         \  /                                                      |
|          *                                                        |
|          4                                                        |
|                                                                   |
| Paths:                                                            |
| Path 1: A -> B -> D -> F = 2 + 3 + 4 + 3 = 12 days               |
| Path 2: A -> C -> F = 2 + 5 + 3 = 10 days                        |
| Path 3: A -> E -> C -> F = 2 + 2 + 5 + 3 = 12 days               |
|                                                                   |
| Critical Path: Longest path = 12 days                             |
| (Path 1 or Path 3)                                                |
|                                                                   |
+------------------------------------------------------------------+
```

### PERT Time Estimates

```
+------------------------------------------------------------------+
|                   PERT TIME ESTIMATES                             |
+------------------------------------------------------------------+
|                                                                   |
| PERT uses three time estimates:                                   |
|                                                                   |
| O = Optimistic time (best case)                                   |
| M = Most likely time (normal case)                                |
| P = Pessimistic time (worst case)                                 |
|                                                                   |
| Expected Time (TE):                                               |
|                                                                   |
|        O + 4M + P                                                 |
| TE = -------------                                                |
|            6                                                      |
|                                                                   |
| Standard Deviation (SD):                                          |
|                                                                   |
|       P - O                                                       |
| SD = -------                                                      |
|         6                                                         |
|                                                                   |
| Variance = SD^2                                                   |
|                                                                   |
| Example:                                                          |
| Task A: O = 2 days, M = 4 days, P = 8 days                       |
|                                                                   |
| TE = (2 + 4*4 + 8) / 6 = 26/6 = 4.33 days                        |
| SD = (8 - 2) / 6 = 1 day                                         |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Resource Planning

### Resource Allocation Matrix

```
+------------------------------------------------------------------+
|                RESOURCE ALLOCATION MATRIX                         |
+------------------------------------------------------------------+
|                                                                   |
| +------------------+-----+-----+-----+-----+-----+-----+         |
| | Task / Resource  | Dev1| Dev2| Dev3| QA1 | QA2 | PM  |         |
| +------------------+-----+-----+-----+-----+-----+-----+         |
| | Requirements     |     |     |     |     |     |  P  |         |
| | Design           |  R  |  R  |     |     |     |  A  |         |
| | Frontend Dev     |  R  |     |     |     |     |     |         |
| | Backend Dev      |     |  R  |  R  |     |     |     |         |
| | Unit Testing     |  R  |  R  |  R  |     |     |     |         |
| | Integration Test |     |     |     |  R  |  R  |     |         |
| | UAT Support      |     |     |     |  R  |     |  A  |         |
| | Deployment       |  R  |     |  R  |     |     |  A  |         |
| +------------------+-----+-----+-----+-----+-----+-----+         |
|                                                                   |
| Legend:                                                           |
| R = Responsible (does the work)                                   |
| A = Accountable (approves/owns)                                   |
| C = Consulted (provides input)                                    |
| I = Informed (kept updated)                                       |
| P = Primary responsibility                                        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- Project planning includes scope, estimation, scheduling, and resource planning
- COCOMO models estimate effort based on size (KLOC) and cost drivers
- Basic COCOMO: E = a * (KLOC)^b, Time = c * (E)^d
- Function Points measure size based on functionality
- FP = UFP * VAF where VAF adjusts for system characteristics
- WBS breaks project into manageable work packages
- Gantt charts show timeline; PERT/CPM shows dependencies
- Critical path is the longest path through network

---

## Key Terms

| Term | Definition |
|------|------------|
| **COCOMO** | Constructive Cost Model for estimation |
| **KLOC** | Thousands of Lines of Code |
| **Function Point** | Size measure based on functionality |
| **WBS** | Work Breakdown Structure |
| **Gantt Chart** | Visual timeline of tasks |
| **PERT** | Program Evaluation and Review Technique |
| **CPM** | Critical Path Method |
| **Critical Path** | Longest path through network |
| **EAF** | Effort Adjustment Factor |
| **UFP** | Unadjusted Function Points |
