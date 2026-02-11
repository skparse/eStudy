---
title: "McCall Quality Factors"
lastUpdated: "2024-02-10"
---

# McCall's Quality Model

McCall's Quality Model, developed by Jim McCall in 1977, is one of the earliest and most influential software quality models. It provides a framework for specifying and evaluating software quality through a hierarchy of factors, criteria, and metrics.

---

## Overview of McCall's Model

McCall's model organizes software quality into three major perspectives (quality perspectives) with eleven quality factors.

### Three Quality Perspectives

```
+--------------------------------------------------+
|            McCall's Quality Model                |
+--------------------------------------------------+
|                                                  |
|  +----------------+  +----------------+           |
|  |   PRODUCT      |  |   PRODUCT      |          |
|  |   OPERATION    |  |   REVISION     |          |
|  +-------+--------+  +-------+--------+          |
|          |                   |                   |
|  - Correctness       - Maintainability           |
|  - Reliability       - Flexibility               |
|  - Efficiency        - Testability               |
|  - Integrity                                     |
|  - Usability         +----------------+          |
|                      |   PRODUCT      |          |
|                      |   TRANSITION   |          |
|                      +-------+--------+          |
|                              |                   |
|                      - Portability               |
|                      - Reusability               |
|                      - Interoperability          |
+--------------------------------------------------+
```

---

## Product Operation Factors

These factors relate to how well the software operates day-to-day.

### 1. Correctness

**Definition**: The extent to which a program satisfies its specifications and fulfills user objectives.

```
+------------------+     +------------------+     +------------------+
|  Requirements    |---->|  Implementation  |---->|  Expected        |
|  Specification   |     |                  |     |  Results         |
+------------------+     +------------------+     +------------------+
         |                        |                        |
         +------------------------+------------------------+
                                  |
                    +-------------+-------------+
                    |      CORRECTNESS          |
                    |   Specification Match?    |
                    +---------------------------+
```

**Criteria**:
- Traceability
- Completeness
- Consistency

**Metrics**:
| Metric | Formula |
|--------|---------|
| Requirements Match | Implemented Requirements / Total Requirements |
| Defect Density | Defects Found / Size (KLOC or FP) |

### 2. Reliability

**Definition**: The extent to which a program performs its intended function with required precision.

```
+------------------+
|     Software     |
|     System       |
+--------+---------+
         |
         v
+--------+---------+
|  Expected        |
|  Behavior        |
+--------+---------+
         |
    +----+----+
    |         |
    v         v
+---+---+ +---+---+
|Success| |Failure|
+---+---+ +---+---+
    |         |
    v         v
  MTBF      MTTR
```

**Criteria**:
- Error tolerance
- Accuracy
- Simplicity

**Metrics**:
| Metric | Description |
|--------|-------------|
| MTBF | Mean Time Between Failures |
| MTTR | Mean Time To Repair |
| Availability | MTBF / (MTBF + MTTR) |
| Failure Rate | Failures / Operating Time |

### 3. Efficiency

**Definition**: The amount of computing resources required to perform a function.

**Components**:
```
+------------------+
|    EFFICIENCY    |
+--------+---------+
         |
    +----+----+
    |         |
    v         v
+---+----+ +--+-----+
| Time   | |Storage |
|Efficiency|Efficiency|
+--------+ +--------+
    |           |
    v           v
Response    Memory
Time        Usage
```

**Criteria**:
- Execution efficiency
- Storage efficiency

**Metrics**:
| Metric | Measurement |
|--------|-------------|
| Response Time | Time to complete operation |
| Throughput | Transactions per second |
| Memory Usage | RAM consumed |
| CPU Utilization | Processor usage percentage |

### 4. Integrity

**Definition**: The extent to which access to software or data by unauthorized persons can be controlled.

```
+-------------------+
|    INTEGRITY      |
+--------+----------+
         |
    +----+----+
    |         |
    v         v
+---+----+ +--+-----+
| Access | | Audit  |
| Control| | Control|
+--------+ +--------+
    |           |
    v           v
Authentication  Logging
Authorization   Tracking
```

**Criteria**:
- Access control
- Access audit

**Metrics**:
| Metric | Formula |
|--------|---------|
| Security Breach Rate | Successful Attacks / Attack Attempts |
| Access Control Coverage | Protected Resources / Total Resources |

### 5. Usability

**Definition**: The effort required to learn, operate, prepare input, and interpret output of a program.

```
+-------------------+
|     USABILITY     |
+--------+----------+
         |
    +----+----+----+
    |    |    |    |
    v    v    v    v
+---++--++---++----+
|Learn||Oper||Input||Output|
|abil-||abil||Prep ||Inter-|
|ity  ||ity ||     ||pret  |
+-----++----++-----++------+
```

**Criteria**:
- Operability
- Training
- Communicativeness

**Metrics**:
| Metric | Description |
|--------|-------------|
| Learning Time | Time to become proficient |
| Error Rate | User errors per task |
| Task Completion | Success rate for tasks |
| User Satisfaction | Survey scores |

---

## Product Revision Factors

These factors relate to making changes to the software.

### 6. Maintainability

**Definition**: The effort required to locate and fix an error in a program.

```
+------------------+
|  MAINTAINABILITY |
+--------+---------+
         |
    +----+----+----+
    |         |    |
    v         v    v
+---+---+ +---+---++---+---+
|Under- | |Modify-||Test-  |
|stand- | |ability||ability|
|ability| |       ||       |
+-------+ +-------++-------+
```

**Criteria**:
- Simplicity
- Conciseness
- Self-descriptiveness
- Modularity

**Metrics**:
| Metric | Description |
|--------|-------------|
| Mean Time to Repair | Average fix time |
| Code Complexity | Cyclomatic complexity |
| Comment Ratio | Comments / Code lines |
| Module Independence | Coupling measure |

### 7. Flexibility

**Definition**: The effort required to modify an operational program.

```
+------------------+
|   FLEXIBILITY    |
+--------+---------+
         |
    +----+----+----+
    |         |    |
    v         v    v
+---+---+ +---+---++---+---+
|General||Expand-||Self-  |
|ity    ||ability||Documen|
|       ||       ||tation |
+-------+ +-------++-------+
```

**Criteria**:
- Modularity
- Generality
- Expandability
- Self-descriptiveness

**Metrics**:
| Metric | Description |
|--------|-------------|
| Change Impact | Files affected per change |
| Extension Points | Pluggable components |
| Configuration Options | Customizable parameters |

### 8. Testability

**Definition**: The effort required to test a program to ensure it performs its intended function.

```
+------------------+     +------------------+     +------------------+
|    Test Input    |---->|    Software      |---->|   Test Output    |
+------------------+     |    Under Test    |     +------------------+
                         +------------------+
                                  |
                         +--------+--------+
                         |   TESTABILITY   |
                         | Easy to verify? |
                         +-----------------+
```

**Criteria**:
- Simplicity
- Instrumentation
- Self-descriptiveness
- Modularity

**Metrics**:
| Metric | Description |
|--------|-------------|
| Test Coverage | Code covered by tests |
| Cyclomatic Complexity | Decision points |
| Testability Index | Composite score |

---

## Product Transition Factors

These factors relate to adapting software to new environments.

### 9. Portability

**Definition**: The effort required to transfer a program from one environment to another.

```
+------------------+     +------------------+
|  Environment A   |     |  Environment B   |
|  +-----------+   |     |   +-----------+  |
|  | Software  |   |====>|   | Software  |  |
|  +-----------+   |     |   +-----------+  |
+------------------+     +------------------+
         |                        |
         +------------------------+
                    |
         +----------+----------+
         |     PORTABILITY     |
         |  Effort to migrate? |
         +---------------------+
```

**Criteria**:
- Self-descriptiveness
- Modularity
- Machine independence
- Software system independence

**Metrics**:
| Metric | Description |
|--------|-------------|
| Platform-Specific Code | % of non-portable code |
| Porting Time | Effort to migrate |
| Environment Dependencies | External dependencies |

### 10. Reusability

**Definition**: The extent to which a program or parts can be reused in other applications.

```
+------------------+
|   Application A  |
|  +-----------+   |
|  | Component |---+----+
|  +-----------+   |    |
+------------------+    |
                        v
+------------------+ +--+---------------+
|   Application B  | |  Reusable       |
|  +-----------+   | |  Component      |
|  | Component |<--+ |  Library        |
|  +-----------+   | +-----------------+
+------------------+
```

**Criteria**:
- Generality
- Modularity
- Self-descriptiveness
- Software system independence

**Metrics**:
| Metric | Description |
|--------|-------------|
| Reuse Ratio | Reused code / Total code |
| Component Independence | Coupling measure |
| Documentation Quality | Completeness score |

### 11. Interoperability

**Definition**: The effort required to couple one system with another.

```
+------------------+     +------------------+
|    System A      |<--->|    System B      |
+------------------+     +------------------+
         |                        |
         +------------------------+
                    |
         +----------+----------+
         |  INTEROPERABILITY   |
         | Integration effort? |
         +---------------------+
```

**Criteria**:
- Modularity
- Communication commonality
- Data commonality

**Metrics**:
| Metric | Description |
|--------|-------------|
| API Compliance | Standards adherence |
| Data Format Compatibility | Common formats used |
| Protocol Support | Standard protocols |

---

## McCall's Quality Hierarchy

```
+------------------+
|     FACTORS      |
|  (What to assess)|
+--------+---------+
         |
         v
+--------+---------+
|    CRITERIA      |
|  (How to assess) |
+--------+---------+
         |
         v
+--------+---------+
|     METRICS      |
| (Measurement)    |
+------------------+
```

### Relationship Example

```
Factor: Maintainability
    |
    +-- Criteria: Simplicity
    |       |
    |       +-- Metric: Cyclomatic Complexity
    |       +-- Metric: Module Size
    |
    +-- Criteria: Modularity
    |       |
    |       +-- Metric: Coupling
    |       +-- Metric: Cohesion
    |
    +-- Criteria: Self-descriptiveness
            |
            +-- Metric: Comment Ratio
            +-- Metric: Naming Conventions
```

---

## Summary Table of Quality Factors

| Perspective | Factor | Focus | Key Question |
|-------------|--------|-------|--------------|
| **Operation** | Correctness | Specifications | Does it do what's required? |
| | Reliability | Dependability | Does it work consistently? |
| | Efficiency | Performance | Does it use resources well? |
| | Integrity | Security | Is it secure? |
| | Usability | User Experience | Is it easy to use? |
| **Revision** | Maintainability | Bug fixing | Can errors be fixed easily? |
| | Flexibility | Modifications | Can it be changed easily? |
| | Testability | Testing | Can it be tested easily? |
| **Transition** | Portability | Platform change | Can it be moved easily? |
| | Reusability | Component reuse | Can parts be reused? |
| | Interoperability | Integration | Can it work with others? |

---

## Criteria Mapping

| Criterion | Related Factors |
|-----------|-----------------|
| **Traceability** | Correctness |
| **Completeness** | Correctness |
| **Consistency** | Correctness |
| **Error Tolerance** | Reliability |
| **Accuracy** | Correctness, Reliability |
| **Simplicity** | Maintainability, Testability |
| **Execution Efficiency** | Efficiency |
| **Storage Efficiency** | Efficiency |
| **Access Control** | Integrity |
| **Access Audit** | Integrity |
| **Operability** | Usability |
| **Training** | Usability |
| **Communicativeness** | Usability |
| **Conciseness** | Maintainability |
| **Self-descriptiveness** | All revision/transition factors |
| **Modularity** | Most factors |
| **Generality** | Flexibility, Reusability |
| **Expandability** | Flexibility |
| **Instrumentation** | Testability |
| **Machine Independence** | Portability |
| **Software System Independence** | Portability, Reusability |
| **Communication Commonality** | Interoperability |
| **Data Commonality** | Interoperability |

---

## Practical Application

### Quality Assessment Process

```
1. Identify relevant quality factors
         |
         v
2. Select criteria for each factor
         |
         v
3. Define metrics for each criterion
         |
         v
4. Collect measurement data
         |
         v
5. Analyze and evaluate
         |
         v
6. Generate quality report
```

### Example: E-Commerce System

| Factor | Weight | Score (1-10) | Weighted Score |
|--------|--------|--------------|----------------|
| Correctness | 0.15 | 8 | 1.20 |
| Reliability | 0.15 | 9 | 1.35 |
| Efficiency | 0.10 | 7 | 0.70 |
| Integrity | 0.15 | 9 | 1.35 |
| Usability | 0.10 | 8 | 0.80 |
| Maintainability | 0.10 | 6 | 0.60 |
| Flexibility | 0.05 | 7 | 0.35 |
| Testability | 0.05 | 7 | 0.35 |
| Portability | 0.05 | 6 | 0.30 |
| Reusability | 0.05 | 5 | 0.25 |
| Interoperability | 0.05 | 8 | 0.40 |
| **Total** | **1.00** | | **7.65** |

---

## Limitations of McCall's Model

| Limitation | Description |
|------------|-------------|
| **Subjective Metrics** | Some criteria difficult to measure objectively |
| **Overlap** | Some factors and criteria overlap |
| **Dated** | Developed in 1977, missing modern concerns |
| **No Weights** | Doesn't specify factor importance |
| **Implementation Gaps** | Some metrics lack standard definitions |

---

## Comparison with Other Models

| Aspect | McCall | Boehm | ISO 9126 |
|--------|--------|-------|----------|
| **Year** | 1977 | 1978 | 1991 |
| **Factors** | 11 | 7 primary | 6 |
| **Hierarchy** | 3 levels | 3 levels | 2 levels |
| **Focus** | User perspective | Maintainability | Comprehensive |
| **Standard** | De facto | Academic | International |

---

## Exam Tips

1. **Know All 11 Factors**: Be able to name and define each factor
2. **Three Perspectives**: Operation, Revision, Transition
3. **Factor Classification**: Which factors belong to which perspective
4. **Criteria-Factor Mapping**: Know which criteria support which factors
5. **Hierarchy**: Factors -> Criteria -> Metrics
6. **MTBF/MTTR**: Know formulas for reliability metrics
7. **Practical Examples**: Apply factors to real scenarios

---

## Quick Reference Card

### Product Operation (Day-to-day Use)
- **C**orrectness - Does it work right?
- **R**eliability - Does it always work?
- **E**fficiency - Does it work fast?
- **I**ntegrity - Is it secure?
- **U**sability - Is it easy to use?

**Mnemonic**: **CREIU** (Create)

### Product Revision (Making Changes)
- **M**aintainability - Easy to fix?
- **F**lexibility - Easy to modify?
- **T**estability - Easy to test?

**Mnemonic**: **MFT** (Microsoft)

### Product Transition (New Environments)
- **P**ortability - Easy to move?
- **R**eusability - Easy to reuse?
- **I**nteroperability - Easy to integrate?

**Mnemonic**: **PRI** (Priority)

---

## Summary

- McCall's Model (1977) is a pioneering software quality model
- Three perspectives: Product Operation, Revision, Transition
- Eleven quality factors organized hierarchically
- Factors decompose into criteria, which are measured by metrics
- Product Operation: Correctness, Reliability, Efficiency, Integrity, Usability
- Product Revision: Maintainability, Flexibility, Testability
- Product Transition: Portability, Reusability, Interoperability
- Model provides framework for quality assessment and improvement

---

## Key Terms

| Term | Definition |
|------|------------|
| **Quality Factor** | Top-level quality attribute |
| **Criterion** | Attribute that contributes to a factor |
| **Metric** | Quantitative measure of a criterion |
| **MTBF** | Mean Time Between Failures |
| **MTTR** | Mean Time To Repair |
| **Modularity** | Division into independent modules |
| **Cohesion** | Degree of module focus |
| **Coupling** | Degree of inter-module dependency |
