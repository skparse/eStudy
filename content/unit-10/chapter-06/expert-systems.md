---
title: "Expert System Architecture"
lastUpdated: "2026-02-10"
---

# Expert System Architecture

## Introduction

An **Expert System** is an AI program that emulates the decision-making ability of a human expert in a specific domain. It captures and uses domain knowledge to solve problems that normally require human expertise.

```
Expert System Concept:

Human Expert              Expert System
+-------------+          +------------------+
| • Years of  |          | • Knowledge Base |
|   experience| ───────▶ | • Inference      |
| • Domain    |          |   Engine         |
|   knowledge |          | • User Interface |
| • Reasoning |          +------------------+
|   ability   |                  │
+-------------+                  │
                                 ▼
                    Problems solved without
                    human expert present
```

## Expert System Architecture

### Components

```
+------------------------------------------------------------+
|                     EXPERT SYSTEM                           |
+------------------------------------------------------------+
|                                                             |
|  ┌──────────────────┐         ┌──────────────────────────┐ |
|  │  USER INTERFACE  │◀───────▶│      KNOWLEDGE BASE       │ |
|  │                  │         │  ┌────────────────────┐   │ |
|  │  • Questions     │         │  │   FACTS            │   │ |
|  │  • Explanations  │         │  │   (Data about      │   │ |
|  │  • Results       │         │  │    the domain)     │   │ |
|  └────────┬─────────┘         │  └────────────────────┘   │ |
|           │                   │  ┌────────────────────┐   │ |
|           │                   │  │   RULES            │   │ |
|           ▼                   │  │   (IF-THEN rules   │   │ |
|  ┌──────────────────┐         │  │    from experts)   │   │ |
|  │ INFERENCE ENGINE │◀───────▶│  └────────────────────┘   │ |
|  │                  │         └──────────────────────────┘ |
|  │  • Reasoning     │                                      |
|  │  • Rule matching │         ┌──────────────────────────┐ |
|  │  • Conflict      │◀───────▶│    WORKING MEMORY        │ |
|  │    resolution    │         │  (Current facts and      │ |
|  └────────┬─────────┘         │   intermediate results)  │ |
|           │                   └──────────────────────────┘ |
|           │                                                |
|           ▼                   ┌──────────────────────────┐ |
|  ┌──────────────────┐         │   EXPLANATION FACILITY   │ |
|  │ KNOWLEDGE        │◀───────▶│  (How and Why answers)   │ |
|  │ ACQUISITION      │         └──────────────────────────┘ |
|  │ FACILITY         │                                      |
|  └──────────────────┘                                      |
+------------------------------------------------------------+
```

## Knowledge Base

### Facts

```
Facts represent known information about the domain:

Examples (Medical Domain):
  patient_has(john, fever)
  temperature(john, 102)
  symptom(john, sore_throat)
  symptom(john, headache)
  patient_age(john, 35)

Facts can be:
• Static: Don't change during consultation
• Dynamic: Change based on user input or inference
```

### Rules

```
Rules capture expert knowledge as IF-THEN statements:

General Format:
IF <condition(s)> THEN <action(s)>

Examples:
Rule 1: Strep Throat Diagnosis
IF   patient has fever AND
     patient has sore throat AND
     patient has swollen glands
THEN conclude strep_throat with certainty 0.7

Rule 2: Flu Diagnosis
IF   patient has fever > 101°F AND
     patient has body aches AND
     patient has fatigue AND
     season is winter
THEN conclude influenza with certainty 0.8

Rule 3: Treatment Recommendation
IF   diagnosis is strep_throat
THEN recommend antibiotic_treatment
```

### Rule Structure

```
+---------------------------------------------------+
|                    RULE                           |
+---------------------------------------------------+
| Name:        strep_throat_diagnosis               |
| Priority:    10 (higher = more important)         |
| Conditions:  symptom(Patient, fever)              |
|              symptom(Patient, sore_throat)        |
|              symptom(Patient, swollen_glands)     |
| Actions:     assert(diagnosis(strep_throat, 0.7)) |
|              recommend(see_doctor)                |
| Explanation: "Strep throat often presents with    |
|              fever, sore throat, and swollen      |
|              lymph nodes."                        |
+---------------------------------------------------+
```

## Inference Engine

### Function

The inference engine is the "brain" that applies rules to facts to derive new conclusions.

```
Inference Engine Cycle:

    ┌─────────────────────────────────────┐
    │                                     │
    ▼                                     │
+--------+   +----------+   +---------+   │
| Match  |──▶| Conflict |──▶| Execute |───┘
| Rules  |   |Resolution|   |  Rule   |
+--------+   +----------+   +---------+

1. MATCH: Find all rules whose conditions are satisfied
2. CONFLICT RESOLUTION: Select which rule(s) to fire
3. EXECUTE: Perform the action part of selected rule(s)
4. REPEAT: Until goal reached or no rules match
```

### Forward Chaining (Data-Driven)

```
Forward Chaining: Start with facts, derive conclusions

Algorithm:
function FORWARD-CHAIN(knowledge_base, facts)
    working_memory ← facts
    agenda ← []

    repeat until no new facts or goal reached:
        for each rule R in knowledge_base:
            if all conditions of R satisfied by working_memory:
                add R to agenda

        if agenda is empty:
            return working_memory

        rule ← select_rule(agenda)  // conflict resolution
        new_facts ← execute(rule)
        add new_facts to working_memory

    return working_memory

Example:
Facts: A, B
Rules: R1: A → C
       R2: B → D
       R3: C ∧ D → E

Step 1: Facts = {A, B}
        R1 matches (A present) → assert C
        R2 matches (B present) → assert D

Step 2: Facts = {A, B, C, D}
        R3 matches (C ∧ D present) → assert E

Step 3: Facts = {A, B, C, D, E}
        No new rules match → STOP

             A           B
             │           │
         (R1)│           │(R2)
             ▼           ▼
             C           D
              \         /
               \(R3)  /
                \   /
                 ▼ ▼
                  E
```

### Backward Chaining (Goal-Driven)

```
Backward Chaining: Start with goal, work backwards to facts

Algorithm:
function BACKWARD-CHAIN(knowledge_base, goal, facts)
    if goal is in facts:
        return TRUE

    for each rule R where goal is in R's conclusions:
        subgoals ← conditions of R
        all_satisfied ← TRUE

        for each subgoal S in subgoals:
            if not BACKWARD-CHAIN(knowledge_base, S, facts):
                all_satisfied ← FALSE
                break

        if all_satisfied:
            add goal to facts
            return TRUE

    return FALSE

Example:
Goal: E
Rules: R1: A → C
       R2: B → D
       R3: C ∧ D → E
Facts: A, B

Backward chain for E:
├── Need E
│   └── R3: C ∧ D → E
│       ├── Need C
│       │   └── R1: A → C
│       │       └── Need A ✓ (in facts)
│       │       └── C proven!
│       └── Need D
│           └── R2: B → D
│               └── Need B ✓ (in facts)
│               └── D proven!
│       └── E proven!

Goal E: ACHIEVED
```

### Forward vs Backward Chaining

| Aspect | Forward Chaining | Backward Chaining |
|--------|------------------|-------------------|
| Direction | Data → Goals | Goals → Data |
| Best for | Multiple goals, exploration | Specific goal, verification |
| Efficiency | May derive irrelevant facts | Only checks relevant rules |
| Control | Less focused | More focused |
| Example systems | CLIPS, OPS5 | Prolog, MYCIN |

## Conflict Resolution Strategies

When multiple rules can fire, the system must choose:

```
Conflict Resolution Strategies:

1. Priority/Salience
   • Higher priority rules fire first
   • Expert assigns priorities

2. Specificity
   • More specific rules fire first
   • Rule with more conditions preferred

3. Recency
   • Rules matching recent facts fire first
   • LIFO order of fact assertion

4. Refraction
   • Rule fires only once for same facts
   • Prevents infinite loops

Example:
Facts: fever, cough, runny_nose
Rules:
  R1 (priority 10): IF fever THEN check_temperature
  R2 (priority 20): IF fever AND cough THEN suspect_flu
  R3 (priority 15): IF fever AND runny_nose THEN suspect_cold

With priority ordering: R2 fires first (highest priority)
With specificity: R2 fires first (most conditions)
```

## Explanation Facility

### Types of Explanations

```
HOW Explanation:
"How did you conclude X?"
Shows the chain of reasoning that led to conclusion.

WHY Explanation:
"Why are you asking about X?"
Shows what the system is trying to prove.

WHAT-IF Explanation:
"What if condition Y were different?"
Shows how changing inputs affects conclusions.
```

### Example Dialog

```
System: Does the patient have a fever?
User: WHY

System: I am trying to determine if the patient has strep throat.
        The rule I am using is:
        IF patient has fever AND
           patient has sore throat AND
           patient has swollen glands
        THEN strep throat (certainty 0.7)

        Knowing whether the patient has a fever will help
        determine if this rule applies.

User: YES

System: Does the patient have a sore throat?
User: YES

System: Does the patient have swollen glands?
User: YES

System: CONCLUSION: The patient may have strep throat
        (certainty: 0.7)

User: HOW

System: I concluded strep throat based on:
        1. Patient has fever (you told me)
        2. Patient has sore throat (you told me)
        3. Patient has swollen glands (you told me)

        These facts matched the rule:
        IF fever AND sore_throat AND swollen_glands
        THEN strep_throat (0.7)
```

## Knowledge Acquisition

### Knowledge Engineering Process

```
+----------------------------------------------------------+
|              KNOWLEDGE ACQUISITION PROCESS                |
+----------------------------------------------------------+
|                                                          |
|  1. IDENTIFICATION                                       |
|     • Identify domain                                    |
|     • Find human experts                                 |
|     • Define scope and goals                            |
|                                                          |
|  2. CONCEPTUALIZATION                                    |
|     • Understand domain concepts                         |
|     • Identify entities and relationships               |
|     • Map expert's mental model                         |
|                                                          |
|  3. FORMALIZATION                                        |
|     • Choose knowledge representation                    |
|     • Convert concepts to rules/frames                  |
|     • Define inference procedures                       |
|                                                          |
|  4. IMPLEMENTATION                                       |
|     • Code rules in expert system shell                 |
|     • Build user interface                              |
|     • Integrate components                              |
|                                                          |
|  5. TESTING                                              |
|     • Validate against known cases                      |
|     • Compare with expert judgments                     |
|     • Refine rules based on feedback                    |
|                                                          |
+----------------------------------------------------------+

Knowledge Engineer ←──── interviews ────→ Domain Expert
        │                                        │
        │                                        │
        ▼                                        ▼
Knowledge Representation              Domain Knowledge
   (Rules, Frames)                   (Experience, Expertise)
```

### Knowledge Elicitation Techniques

```
1. Interviews
   • Structured/unstructured
   • Protocol analysis (think aloud)

2. Observation
   • Watch expert solve problems
   • Record decision points

3. Document Analysis
   • Review manuals, textbooks
   • Study case histories

4. Card Sorting
   • Expert groups concepts
   • Reveals categorization

5. Repertory Grid
   • Compare and contrast cases
   • Identify distinguishing features
```

## Expert System Examples

### MYCIN (Medical Diagnosis)

```
MYCIN - Blood infection diagnosis (1970s)

Domain: Bacterial infections and antibiotics
Rules: ~600 production rules
Performance: Equal to or better than human experts

Sample Rule:
IF   the site of the culture is blood AND
     the gram stain is negative AND
     the morphology is rod AND
     the patient is a compromised host
THEN there is suggestive evidence (0.6) that
     the organism is pseudomonas aeruginosa
```

### DENDRAL (Chemistry)

```
DENDRAL - Molecular structure identification (1960s)

Domain: Organic chemistry
Input: Mass spectrometry data
Output: Possible molecular structures

Process:
1. Generate all possible structures
2. Simulate mass spectrum for each
3. Compare with actual spectrum
4. Rank candidates
```

### XCON/R1 (Configuration)

```
XCON - Computer system configuration (1980s)

Domain: Configuring VAX computer systems
Rules: ~2,500 rules
Achievement: Saved DEC $40 million/year

Task: Given customer order, determine:
• Compatible components
• Proper connections
• Power requirements
• Spatial layout
```

## Expert System Development Tools

### Expert System Shells

```
An expert system shell provides:
• Knowledge base structure
• Inference engine
• User interface tools
• Explanation facility

Separate knowledge from inference mechanism.

Popular Shells:
┌────────────────┬────────────────────────────────────┐
│ Shell          │ Features                           │
├────────────────┼────────────────────────────────────┤
│ CLIPS          │ C Language, forward chaining       │
│ Jess           │ Java-based, rule engine            │
│ Drools         │ Business rules, Java               │
│ PROLOG         │ Logic programming, backward chain  │
│ EMYCIN         │ MYCIN shell, medical systems       │
└────────────────┴────────────────────────────────────┘
```

### Rule Syntax Example (CLIPS)

```
CLIPS Rule Syntax:

(defrule strep-throat-diagnosis
   "Diagnose strep throat based on symptoms"
   (symptom patient fever)
   (symptom patient sore-throat)
   (symptom patient swollen-glands)
   =>
   (assert (diagnosis strep-throat 0.7))
   (printout t "Patient may have strep throat" crlf))

(defrule recommend-antibiotic
   "Recommend treatment for bacterial infection"
   (diagnosis ?disease&:(member$ ?disease (create$ strep-throat)))
   =>
   (assert (treatment antibiotic))
   (printout t "Recommend antibiotic treatment" crlf))
```

## Advantages and Limitations

### Advantages

```
+----------------------------------------------------------+
|              ADVANTAGES OF EXPERT SYSTEMS                 |
+----------------------------------------------------------+
| 1. Availability - Available 24/7, no fatigue             |
| 2. Consistency - Always applies rules the same way       |
| 3. Documentation - Knowledge is explicit and preserved    |
| 4. Training - Can be used to train novices               |
| 5. Speed - Can process many rules quickly                |
| 6. Cost - Reduces need for expensive human experts       |
| 7. Explanation - Can explain reasoning process           |
+----------------------------------------------------------+
```

### Limitations

```
+----------------------------------------------------------+
|             LIMITATIONS OF EXPERT SYSTEMS                 |
+----------------------------------------------------------+
| 1. Knowledge Acquisition Bottleneck                       |
|    - Difficult to extract expert knowledge               |
|    - Time-consuming and expensive                        |
|                                                          |
| 2. Brittleness                                           |
|    - Only works in narrow domain                         |
|    - Fails outside boundaries                            |
|                                                          |
| 3. No Learning                                           |
|    - Cannot learn from experience                        |
|    - Rules must be manually updated                      |
|                                                          |
| 4. No Common Sense                                       |
|    - Cannot reason about general world knowledge         |
|                                                          |
| 5. Difficulty with Uncertainty                           |
|    - Handling uncertain/incomplete info is hard          |
|                                                          |
| 6. Maintenance                                           |
|    - Rules can conflict as system grows                  |
|    - Difficult to maintain large rule bases              |
+----------------------------------------------------------+
```

## Summary

| Component | Function |
|-----------|----------|
| **Knowledge Base** | Stores facts and rules |
| **Inference Engine** | Applies rules to derive conclusions |
| **Working Memory** | Holds current facts and intermediate results |
| **Explanation Facility** | Explains HOW and WHY |
| **User Interface** | Interaction with user |
| **Knowledge Acquisition** | Tools to add new knowledge |

## Key Concepts

```
Forward Chaining:
facts → rules → new facts → ... → conclusion

Backward Chaining:
goal → subgoals → ... → facts (verification)

Rule Format:
IF <conditions> THEN <actions>

Conflict Resolution:
Priority > Specificity > Recency > Arbitrary
```

## Practice Questions

1. **Design a small expert system** for diagnosing car problems with at least 5 rules.

2. **Trace forward and backward chaining** for:
   - Facts: A, B, C
   - Rules: R1: A → D, R2: B ∧ C → E, R3: D ∧ E → F
   - Goal: F

3. **Explain the knowledge acquisition bottleneck** and strategies to address it.

4. **Compare forward and backward chaining.** When is each most appropriate?

5. **Design an explanation facility** that can answer HOW and WHY questions for a medical diagnosis system.

6. **Discuss the limitations** of expert systems compared to modern machine learning approaches.
