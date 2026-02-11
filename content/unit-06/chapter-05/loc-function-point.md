---
title: "LOC and Function Point Estimation"
lastUpdated: "2024-02-10"
---

# LOC and Function Point Estimation

Software estimation is crucial for project planning, resource allocation, and cost management. Lines of Code (LOC) and Function Points (FP) are two fundamental metrics used for software size estimation.

---

## Why Software Estimation?

```
+-------------------+     +-------------------+     +-------------------+
|   Project         |     |   Resource        |     |   Cost            |
|   Planning        |---->|   Allocation      |---->|   Estimation      |
+-------------------+     +-------------------+     +-------------------+
         |                         |                         |
         v                         v                         v
    Timeline              Team Size,              Budget
    Milestones            Skills                  Pricing
```

---

## Lines of Code (LOC)

### What is LOC?

Lines of Code is a direct measure of software size, counting the physical lines in source code.

### Types of LOC

| Type | Description | Example |
|------|-------------|---------|
| **Physical LOC** | Total lines in source file | Includes blanks, comments |
| **Logical LOC** | Executable statements | Excludes blanks, comments |
| **KLOC** | Thousand lines of code | 10 KLOC = 10,000 lines |

### LOC Counting Example

```c
// Sample C Code
#include <stdio.h>        // Line 1 (Physical)

int main() {              // Line 2 (Physical), Statement 1 (Logical)
    int x = 5;            // Line 3, Statement 2
    int y = 10;           // Line 4, Statement 3

    // Calculate sum      // Line 5 (Comment only)
    int sum = x + y;      // Line 6, Statement 4

    printf("%d", sum);    // Line 7, Statement 5
    return 0;             // Line 8, Statement 6
}                         // Line 9 (Physical)

Physical LOC: 9
Logical LOC (SLOC): 6
Comment Lines: 2
Blank Lines: 2
```

### LOC Productivity Metrics

| Metric | Formula | Interpretation |
|--------|---------|----------------|
| **Productivity** | LOC / Person-Month | Lines produced per month |
| **Cost per LOC** | Total Cost / LOC | Development cost per line |
| **Defect Density** | Defects / KLOC | Quality measure |

### Language Comparison

| Language | LOC per Function Point | Relative Productivity |
|----------|----------------------|----------------------|
| Assembly | 320 | Very Low |
| C | 128 | Low |
| C++ | 64 | Medium |
| Java | 53 | Medium-High |
| Python | 32 | High |
| SQL | 12 | Very High |

---

## Advantages and Disadvantages of LOC

### Advantages

| Advantage | Description |
|-----------|-------------|
| **Simple** | Easy to count and understand |
| **Automated** | Tools can count automatically |
| **Historical Data** | Organizations have LOC data |
| **Direct Measure** | Measures actual output |

### Disadvantages

| Disadvantage | Description |
|--------------|-------------|
| **Language Dependent** | Varies by programming language |
| **Penalizes Efficiency** | More lines != better code |
| **Early Estimation** | Difficult before coding begins |
| **Quality Ignored** | Doesn't measure code quality |
| **Different Counting** | No standard counting rules |

---

## Function Point Analysis (FPA)

### What are Function Points?

Function Points measure software size based on the functionality delivered to the user, independent of the implementation language.

### FPA was developed by Allan Albrecht at IBM in 1979

```
+-------------------+
|  Function Point   |
|     Analysis      |
+--------+----------+
         |
         v
+--------+----------+
| Count Function    |
| Types             |
+--------+----------+
         |
         v
+--------+----------+
| Determine         |
| Complexity        |
+--------+----------+
         |
         v
+--------+----------+
| Apply Complexity  |
| Adjustment Factor |
+--------+----------+
         |
         v
+--------+----------+
|  Adjusted         |
|  Function Points  |
+-------------------+
```

---

## Function Point Components

### Five Function Types

| Function Type | Description | Direction |
|---------------|-------------|-----------|
| **External Inputs (EI)** | Data entering system | Inbound |
| **External Outputs (EO)** | Data leaving system | Outbound |
| **External Inquiries (EQ)** | Input/Output combination | Both |
| **Internal Logical Files (ILF)** | Data maintained by system | Internal |
| **External Interface Files (EIF)** | Data referenced from external | External |

### Function Type Diagram

```
                        +-------------------+
                        |                   |
       External Input   |                   |   External Output
       (EI)             |                   |   (EO)
  +------------------->|    Application     |------------------>
                        |                   |
       External Inquiry |                   |
       (EQ)             |                   |
  <===================>|                   |
                        |                   |
                        |  +-------------+  |
                        |  |   ILF       |  |
                        |  | (Internal   |  |
                        |  |  Logical    |  |
                        |  |  Files)     |  |
                        |  +-------------+  |
                        |                   |
                        |        ^          |
                        |        |          |
                        +--------+----------+
                                 |
                        +--------+----------+
                        |       EIF         |
                        | (External         |
                        |  Interface Files) |
                        +-------------------+
```

---

## Complexity Weights

### Standard Weight Matrix

| Function Type | Low | Average | High |
|---------------|-----|---------|------|
| External Inputs (EI) | 3 | 4 | 6 |
| External Outputs (EO) | 4 | 5 | 7 |
| External Inquiries (EQ) | 3 | 4 | 6 |
| Internal Logical Files (ILF) | 7 | 10 | 15 |
| External Interface Files (EIF) | 5 | 7 | 10 |

### Complexity Determination

**For EI, EO, EQ:**

| Data Element Types (DET) | File Types Referenced (FTR) |
|--------------------------|----------------------------|
|                         | 0-1 | 2 | 3+ |
| 1-4                     | Low | Low | Avg |
| 5-15                    | Low | Avg | High |
| 16+                     | Avg | High | High |

**For ILF, EIF:**

| Data Element Types (DET) | Record Element Types (RET) |
|--------------------------|---------------------------|
|                         | 1 | 2-5 | 6+ |
| 1-19                    | Low | Low | Avg |
| 20-50                   | Low | Avg | High |
| 51+                     | Avg | High | High |

---

## Calculating Unadjusted Function Points (UFP)

### UFP Formula

```
UFP = Sum of (Count x Weight) for all function types

UFP = (EI_count x EI_weight) +
      (EO_count x EO_weight) +
      (EQ_count x EQ_weight) +
      (ILF_count x ILF_weight) +
      (EIF_count x EIF_weight)
```

### Example Calculation

| Function Type | Count | Complexity | Weight | Total |
|---------------|-------|------------|--------|-------|
| EI | 5 | Average | 4 | 20 |
| EO | 8 | Low | 4 | 32 |
| EQ | 3 | High | 6 | 18 |
| ILF | 4 | Average | 10 | 40 |
| EIF | 2 | Low | 5 | 10 |
| **UFP** | | | | **120** |

---

## Value Adjustment Factor (VAF)

### 14 General System Characteristics (GSC)

| # | Characteristic | Description |
|---|----------------|-------------|
| 1 | Data Communications | Degree of communication |
| 2 | Distributed Data Processing | Distributed data/functions |
| 3 | Performance | Response time requirements |
| 4 | Heavily Used Configuration | Hardware constraints |
| 5 | Transaction Rate | Transaction frequency |
| 6 | Online Data Entry | Interactive data entry |
| 7 | End-User Efficiency | User interface design |
| 8 | Online Update | Online data update |
| 9 | Complex Processing | Complex logic/calculations |
| 10 | Reusability | Code designed for reuse |
| 11 | Installation Ease | Conversion requirements |
| 12 | Operational Ease | Operational procedures |
| 13 | Multiple Sites | Multiple installation sites |
| 14 | Facilitate Change | Change accommodation |

### Rating Scale

| Rating | Meaning |
|--------|---------|
| 0 | Not present or no influence |
| 1 | Incidental influence |
| 2 | Moderate influence |
| 3 | Average influence |
| 4 | Significant influence |
| 5 | Strong influence throughout |

### VAF Calculation

```
Total Degree of Influence (TDI) = Sum of all 14 GSC ratings

VAF = 0.65 + (0.01 x TDI)

VAF Range: 0.65 to 1.35
(when TDI ranges from 0 to 70)
```

---

## Adjusted Function Points (AFP)

### AFP Formula

```
AFP = UFP x VAF

Where:
- AFP = Adjusted Function Points
- UFP = Unadjusted Function Points
- VAF = Value Adjustment Factor (0.65 to 1.35)
```

### Complete Example

```
Step 1: Calculate UFP
UFP = 120 (from previous example)

Step 2: Calculate TDI
GSC Ratings: 3,2,4,1,3,4,3,4,2,2,1,2,1,3
TDI = 35

Step 3: Calculate VAF
VAF = 0.65 + (0.01 x 35) = 1.00

Step 4: Calculate AFP
AFP = 120 x 1.00 = 120 Function Points
```

---

## Function Point Productivity Metrics

### Key Metrics

| Metric | Formula | Use |
|--------|---------|-----|
| **Productivity** | FP / Person-Month | Team productivity |
| **Cost per FP** | Total Cost / FP | Cost estimation |
| **Delivery Rate** | FP / Calendar Month | Schedule estimation |
| **Defect Density** | Defects / FP | Quality measure |

### Industry Benchmarks

| Industry | FP per Person-Month |
|----------|---------------------|
| Government | 5-10 |
| Insurance | 8-12 |
| Banking | 10-15 |
| Manufacturing | 12-18 |
| IT Services | 15-25 |

---

## Converting FP to LOC

### Conversion Formula

```
LOC = FP x Language Factor

Where Language Factor varies by programming language
```

### Language Factors (LOC per FP)

| Language | LOC/FP |
|----------|--------|
| Assembly | 320 |
| C | 128 |
| COBOL | 105 |
| Fortran | 105 |
| Pascal | 91 |
| Ada | 71 |
| C++ | 64 |
| Java | 53 |
| C# | 54 |
| Visual Basic | 32 |
| Python | 32 |
| Perl | 27 |
| SQL | 12 |

### Example Conversion

```
Given: 100 Function Points for Java application

LOC = 100 FP x 53 LOC/FP = 5,300 Lines of Code
```

---

## Estimation Using FP

### Effort Estimation

```
Effort (Person-Months) = FP / Productivity Rate

Example:
- Project Size: 500 FP
- Team Productivity: 10 FP/Person-Month
- Effort = 500 / 10 = 50 Person-Months
```

### Duration Estimation

```
Duration (Months) = Effort / Team Size

Example:
- Effort: 50 Person-Months
- Team Size: 5 people
- Duration = 50 / 5 = 10 Months
```

### Cost Estimation

```
Cost = Effort x Cost per Person-Month

Example:
- Effort: 50 Person-Months
- Cost per PM: $10,000
- Total Cost = 50 x $10,000 = $500,000
```

---

## LOC vs Function Points Comparison

| Aspect | LOC | Function Points |
|--------|-----|-----------------|
| **Measurement** | Physical code | Logical functionality |
| **Language Dependency** | High | None |
| **Early Estimation** | Difficult | Possible from requirements |
| **Quality Consideration** | No | Partial (through VAF) |
| **Automation** | Easy | Requires training |
| **Standardization** | Various standards | IFPUG standard |
| **Historical Data** | Widely available | Growing availability |

---

## IFPUG Counting Practice

### International Function Point Users Group (IFPUG)

IFPUG maintains the Counting Practices Manual (CPM) as the standard for FP counting.

### Counting Process

```
1. Gather Documentation
         |
         v
2. Identify Application Boundary
         |
         v
3. Count Data Functions (ILF, EIF)
         |
         v
4. Count Transactional Functions (EI, EO, EQ)
         |
         v
5. Calculate UFP
         |
         v
6. Apply VAF for AFP
```

---

## Practical Example: Library Management System

### System Requirements

- Member registration
- Book catalog management
- Issue/Return books
- Fine calculation
- Reports generation

### Function Point Count

| Component | Type | Count | Complexity | Weight | FP |
|-----------|------|-------|------------|--------|-----|
| Member Registration | EI | 1 | Average | 4 | 4 |
| Add Book | EI | 1 | Average | 4 | 4 |
| Update Book | EI | 1 | Low | 3 | 3 |
| Delete Book | EI | 1 | Low | 3 | 3 |
| Issue Book | EI | 1 | High | 6 | 6 |
| Return Book | EI | 1 | Average | 4 | 4 |
| Book List Report | EO | 1 | Average | 5 | 5 |
| Fine Report | EO | 1 | High | 7 | 7 |
| Overdue Report | EO | 1 | Average | 5 | 5 |
| Member Search | EQ | 1 | Low | 3 | 3 |
| Book Search | EQ | 1 | Average | 4 | 4 |
| Member File | ILF | 1 | Average | 10 | 10 |
| Book File | ILF | 1 | Average | 10 | 10 |
| Transaction File | ILF | 1 | High | 15 | 15 |
| Publisher Data | EIF | 1 | Low | 5 | 5 |
| **Total UFP** | | | | | **88** |

### Estimation

```
UFP = 88 Function Points

VAF Calculation:
TDI = 32 (assumed from GSC ratings)
VAF = 0.65 + (0.01 x 32) = 0.97

AFP = 88 x 0.97 = 85.36 ≈ 85 Function Points

If productivity = 8 FP/Person-Month
Effort = 85 / 8 = 10.6 Person-Months

If team size = 2 people
Duration = 10.6 / 2 = 5.3 Months
```

---

## Exam Tips

1. **Know the Formula**: AFP = UFP x VAF, VAF = 0.65 + (0.01 x TDI)
2. **Memorize Weights**: Standard weights for all five function types
3. **Understand Components**: EI, EO, EQ, ILF, EIF definitions
4. **14 GSCs**: Know the general system characteristics
5. **LOC vs FP**: Understand advantages and disadvantages
6. **Language Factors**: Common LOC/FP ratios
7. **Calculation Practice**: Work through complete examples

---

## Common Exam Questions

### Type 1: UFP Calculation
Given counts and complexities, calculate UFP using weight matrix.

### Type 2: AFP Calculation
Given UFP and TDI, calculate VAF and AFP.

### Type 3: Effort Estimation
Given FP and productivity rate, calculate effort and duration.

### Type 4: LOC Conversion
Convert FP to LOC using language factors.

---

## Summary

- LOC measures physical code size (language-dependent)
- Function Points measure logical functionality (language-independent)
- UFP = Sum of (Count x Weight) for five function types
- VAF ranges from 0.65 to 1.35 based on 14 GSCs
- AFP = UFP x VAF
- Function Points enable early estimation from requirements
- Industry benchmarks help validate estimates
- IFPUG provides standard counting practices

---

## Key Terms

| Term | Definition |
|------|------------|
| **LOC** | Lines of Code - physical size measure |
| **KLOC** | Thousand Lines of Code |
| **FP** | Function Point - functionality measure |
| **UFP** | Unadjusted Function Points |
| **AFP** | Adjusted Function Points |
| **VAF** | Value Adjustment Factor |
| **TDI** | Total Degree of Influence |
| **GSC** | General System Characteristics |
| **IFPUG** | International Function Point Users Group |
