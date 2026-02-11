---
title: "SDLC Models"
lastUpdated: "2026-02-10"
---

# Software Development Life Cycle (SDLC) Models

The Software Development Life Cycle (SDLC) is a systematic process for planning, creating, testing, and deploying software systems. Different SDLC models provide various approaches to organizing these activities.

---

## What is SDLC?

SDLC is a framework that defines the tasks performed at each step in the software development process. It provides a structured sequence of stages from inception to deployment and maintenance.

### Core SDLC Phases

```
+-------------+     +---------+     +--------+     +-------------+
|   Planning  | --> | Analysis| --> | Design | --> |   Coding    |
+-------------+     +---------+     +--------+     +-------------+
                                                          |
                                                          v
+-------------+     +-----------+     +---------+     +--------+
| Maintenance | <-- | Deployment| <-- | Testing | <-- | Coding |
+-------------+     +-----------+     +---------+     +--------+
```

---

## 1. Waterfall Model

The Waterfall Model is the oldest and most straightforward SDLC model. It follows a linear, sequential approach where each phase must be completed before the next begins.

### Waterfall Model Diagram

```
    +---------------------+
    |    Requirements     |
    |      Gathering      |
    +----------+----------+
               |
               v
    +----------+----------+
    |   System Analysis   |
    +----------+----------+
               |
               v
    +----------+----------+
    |   System Design     |
    +----------+----------+
               |
               v
    +----------+----------+
    |   Implementation    |
    |     (Coding)        |
    +----------+----------+
               |
               v
    +----------+----------+
    |      Testing        |
    +----------+----------+
               |
               v
    +----------+----------+
    |    Deployment       |
    +----------+----------+
               |
               v
    +----------+----------+
    |    Maintenance      |
    +---------------------+
```

### Characteristics

| Feature | Description |
|---------|-------------|
| **Flow** | Linear and sequential |
| **Phases** | Each phase completed once |
| **Documentation** | Extensive documentation at each phase |
| **Flexibility** | Low - changes are difficult |
| **Customer Involvement** | Beginning and end only |

### Advantages

- Simple and easy to understand
- Clear milestones and deliverables
- Easy to manage due to rigidity
- Well-documented process
- Works well for smaller projects with clear requirements

### Disadvantages

- No working software until late in the cycle
- High risk and uncertainty
- Not suitable for complex, long projects
- Difficult to accommodate changes
- Poor model for ongoing projects

### When to Use

- Requirements are well-documented and fixed
- Technology is well understood
- Project is short and simple
- No ambiguous requirements exist

---

## 2. V-Model (Verification and Validation Model)

The V-Model is an extension of the Waterfall Model that emphasizes testing at each development stage. Each development phase has a corresponding testing phase.

### V-Model Diagram

```
Requirements          +-----------------------+          Acceptance
  Analysis  --------->|    Requirements       |<---------  Testing
     |                |    Specification      |                |
     |                +-----------------------+                |
     v                                                         ^
System      +-------------------+     +-------------------+    System
Design ---->| High-Level Design |     | System Testing    |<-- Testing
     |      +-------------------+     +-------------------+         |
     |                                                             |
     v                                                             ^
Architecture   +-----------------+     +------------------+   Integration
Design ------->|  Low-Level      |     | Integration      |<---- Testing
     |         |  Design         |     | Testing          |          |
     |         +-----------------+     +------------------+          |
     v                                                               ^
     |                                                               |
     |         +-----------------+     +------------------+          |
     +-------->|     Coding      |---->|  Unit Testing    |----------+
               +-----------------+     +------------------+
```

### Verification vs Validation

| Aspect | Verification | Validation |
|--------|--------------|------------|
| **Question** | "Are we building the product right?" | "Are we building the right product?" |
| **Focus** | Process | Product |
| **Activities** | Reviews, inspections, walkthroughs | Testing, evaluation |
| **Phase** | Development phases | Testing phases |

### Advantages

- Simple and easy to use
- Testing activities start early
- Higher chance of success than Waterfall
- Clear and well-defined phases
- Each phase has specific deliverables

### Disadvantages

- Very rigid, like Waterfall
- No early prototypes
- Difficult to handle concurrent events
- No clear path for problems found during testing

---

## 3. Iterative Model

The Iterative Model develops the system through repeated cycles (iterations), allowing for incremental improvements.

### Iterative Model Diagram

```
                    +------------------+
                    |  Initial         |
                    |  Planning        |
                    +--------+---------+
                             |
         +-------------------+-------------------+
         |                                       |
         v                                       |
+--------+---------+                             |
|   Requirements   |                             |
|   (Subset)       |                             |
+--------+---------+                             |
         |                                       |
         v                                       |
+--------+---------+                             |
|  Design & Dev    |        Iteration n         |
+--------+---------+            Loop            |
         |                                       |
         v                                       |
+--------+---------+                             |
|   Testing        |                             |
+--------+---------+                             |
         |                                       |
         v                                       |
+--------+---------+                             |
|   Review &       +-----------------------------+
|   Evaluation     |
+--------+---------+
         |
         v
+--------+---------+
|   Final Product  |
+------------------+
```

### Characteristics

- System developed in increments
- Each iteration produces a working version
- Feedback incorporated in next iteration
- Risks identified and resolved during iterations

### Advantages

- Working functionality early
- More flexible than Waterfall
- Easier to test and debug
- Risk management is easier
- Customer feedback incorporated

### Disadvantages

- Requires more resources
- More management attention needed
- System architecture may be affected
- Not suitable for smaller projects

---

## 4. Spiral Model

The Spiral Model, proposed by Barry Boehm, combines iterative development with systematic aspects of Waterfall. It emphasizes risk analysis at each iteration.

### Spiral Model Diagram

```
                           Planning
                              |
                   +----------+----------+
                   |                     |
            +------+                     +------+
            |      |                     |      |
       +----+      |                     |      +----+
       |           |                     |           |
  Risk |    +------+------+       +------+------+    | Customer
Analysis    |   Iteration |       |   Iteration |    | Evaluation
       |    |      1      |       |      2      |    |
       +----+             |       |             +----+
            |   +----+    |       |    +----+   |
            |   |    |    |       |    |    |   |
            +---+    +----+-------+----+    +---+
                |         |       |         |
                |         |       |         |
                +---------+       +---------+
                     |                 |
                Engineering        Engineering
                (Development)      (Development)

        Each loop = One iteration (Phase)

        Quadrants:
        1. Planning       - Objectives, alternatives, constraints
        2. Risk Analysis  - Evaluate alternatives, identify risks
        3. Engineering    - Development and verification
        4. Evaluation     - Customer evaluation, planning next phase
```

### Four Quadrants of Spiral Model

| Quadrant | Activities |
|----------|------------|
| **Planning** | Requirements gathering, objective determination |
| **Risk Analysis** | Risk identification, risk resolution, prototype development |
| **Engineering** | Software development and testing |
| **Evaluation** | Customer evaluation, feedback collection |

### Advantages

- High amount of risk analysis
- Good for large and critical projects
- Software produced early
- Strong approval and documentation control
- Additional functionality added later

### Disadvantages

- Can be costly
- Risk analysis requires expertise
- Doesn't work well for smaller projects
- Large number of intermediate stages

---

## 5. Incremental Model

The Incremental Model divides the system into small portions called increments. Each increment adds functionality to the previous increment.

### Incremental Model Diagram

```
    Requirements
         |
         v
+--------+--------+     +--------+--------+     +--------+--------+
|   Increment 1   |     |   Increment 2   |     |   Increment 3   |
|                 |     |                 |     |                 |
| +-------------+ |     | +-------------+ |     | +-------------+ |
| |   Design    | |     | |   Design    | |     | |   Design    | |
| +------+------+ |     | +------+------+ |     | +------+------+ |
|        |        |     |        |        |     |        |        |
|        v        |     |        v        |     |        v        |
| +------+------+ |     | +------+------+ |     | +------+------+ |
| |    Code     | |     | |    Code     | |     | |    Code     | |
| +------+------+ |     | +------+------+ |     | +------+------+ |
|        |        |     |        |        |     |        |        |
|        v        |     |        v        |     |        v        |
| +------+------+ |     | +------+------+ |     | +------+------+ |
| |    Test     | |     | |    Test     | |     | |    Test     | |
| +-------------+ |     | +-------------+ |     | +-------------+ |
+-----------------+     +-----------------+     +-----------------+
         |                       |                       |
         v                       v                       v
    +----+----+             +----+----+             +----+----+
    | Version |             | Version |             | Version |
    |   1.0   |             |   2.0   |             |   3.0   |
    +---------+             +---------+             +---------+
```

### Advantages

- Working software generated quickly
- More flexible
- Easier to test and debug
- Customer can respond to features
- Lower initial delivery cost

### Disadvantages

- Requires good planning
- Total cost may be higher
- Well-defined module interfaces required

---

## 6. RAD Model (Rapid Application Development)

RAD is a type of incremental model that emphasizes short development cycles (60-90 days) through extensive use of reusable components and tools.

### RAD Model Phases

```
+-------------------+     +-------------------+     +-------------------+
|  Business         |     |  Data Modeling    |     |  Process          |
|  Modeling         |---->|                   |---->|  Modeling         |
|                   |     |                   |     |                   |
| - Business flow   |     | - Data objects    |     | - Process         |
| - Information     |     | - Relationships   |     |   descriptions    |
|   flow            |     | - Attributes      |     | - Business rules  |
+-------------------+     +-------------------+     +-------------------+
                                                             |
                                                             v
+-------------------+     +-------------------+     +-------------------+
|  Deployment       |     |  Testing &        |     |  Application      |
|                   |<----|  Turnover         |<----|  Generation       |
|                   |     |                   |     |                   |
| - Training        |     | - Component       |     | - Reuse           |
| - Installation    |     |   testing         |     | - Automation      |
| - Data conversion |     | - Interface test  |     | - 4GL tools       |
+-------------------+     +-------------------+     +-------------------+
```

### RAD Characteristics

| Feature | Description |
|---------|-------------|
| **Development Time** | 60-90 days |
| **Tools** | 4GL, CASE tools, code generators |
| **Team Size** | Small, skilled teams |
| **Customer Involvement** | High and continuous |
| **Components** | Reusable components heavily used |

---

## SDLC Models Comparison Table

| Model | Flexibility | Risk Handling | Customer Involvement | Best For |
|-------|-------------|---------------|---------------------|----------|
| **Waterfall** | Low | Poor | Low | Small, well-defined projects |
| **V-Model** | Low | Medium | Low | Projects requiring high reliability |
| **Iterative** | Medium | Good | Medium | Large projects with changing requirements |
| **Spiral** | High | Excellent | High | Large, high-risk projects |
| **Incremental** | Medium | Good | Medium | Projects with clear modules |
| **RAD** | High | Medium | Very High | Projects with tight deadlines |
| **Agile** | Very High | Good | Very High | Dynamic projects with evolving requirements |

---

## Choosing the Right Model

### Decision Factors

```
+------------------+     +------------------+     +------------------+
|   Requirements   |     |     Project      |     |      Team        |
|   Clarity        |     |     Size         |     |     Skills       |
+--------+---------+     +--------+---------+     +--------+---------+
         |                        |                        |
         |                        |                        |
         v                        v                        v
+--------+---------+     +--------+---------+     +--------+---------+
|    Timeline &    |     |      Risk        |     |    Customer      |
|    Budget        |     |     Level        |     |   Availability   |
+--------+---------+     +--------+---------+     +--------+---------+
         |                        |                        |
         +------------------------+------------------------+
                                  |
                                  v
                    +-------------+-------------+
                    |    Select SDLC Model      |
                    +---------------------------+
```

### Selection Guide

| If... | Consider... |
|-------|-------------|
| Requirements are clear and fixed | Waterfall, V-Model |
| Requirements likely to change | Agile, Iterative |
| Project is large and complex | Spiral, Incremental |
| High risk involved | Spiral |
| Need quick delivery | RAD, Agile |
| Customer available continuously | Agile, RAD |
| Reliability is critical | V-Model |

---

## Practical Example: E-Commerce Platform Development

### Scenario Analysis

An organization wants to develop an e-commerce platform. Let's analyze which SDLC model to choose:

| Factor | Analysis |
|--------|----------|
| **Requirements** | Likely to evolve based on market trends |
| **Timeline** | 12 months with phased delivery |
| **Risk** | Medium - competitive market |
| **Customer Involvement** | Available for regular feedback |
| **Team** | Experienced with agile practices |

**Recommended Model**: Agile with Incremental delivery

### Implementation Approach

```
Phase 1 (3 months):
- User registration/authentication
- Product catalog
- Basic search

Phase 2 (3 months):
- Shopping cart
- Payment integration
- Order management

Phase 3 (3 months):
- Advanced search/filters
- Reviews and ratings
- Wish list

Phase 4 (3 months):
- Analytics dashboard
- Recommendation engine
- Performance optimization
```

---

## Summary

- SDLC provides a systematic approach to software development
- Different models suit different project needs
- Waterfall is linear; Spiral is risk-driven; Agile is iterative
- Choose the model based on requirements stability, project size, and risk level
- Modern projects often use hybrid approaches combining multiple models

---

## Key Terms

| Term | Definition |
|------|------------|
| **SDLC** | Framework defining tasks in software development |
| **Waterfall** | Linear, sequential development model |
| **V-Model** | Testing-focused extension of Waterfall |
| **Spiral** | Risk-driven iterative model |
| **Iteration** | One complete development cycle |
| **Increment** | A portion of functionality delivered |
| **RAD** | Rapid development using reusable components |
