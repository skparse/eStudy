---
title: "Reasoning Under Uncertainty"
lastUpdated: "2026-02-10"
---

# Reasoning Under Uncertainty

## Introduction

Real-world AI systems must deal with **uncertainty** arising from:
- Incomplete information
- Unreliable sensors
- Unpredictable environments
- Complex, unknown relationships

### Why Uncertainty?

```
Sources of Uncertainty:
+------------------------------------------+
|                                          |
|  1. Partial Observability               |
|     - Sensors don't see everything       |
|                                          |
|  2. Nondeterminism                       |
|     - Actions may have uncertain effects |
|                                          |
|  3. Noisy Data                           |
|     - Sensors may be inaccurate          |
|                                          |
|  4. Model Limitations                    |
|     - Models are simplifications         |
|                                          |
|  5. Inherent Randomness                  |
|     - Some processes are truly random    |
|                                          |
+------------------------------------------+
```

## Probability Theory

### Basic Concepts

```
Probability Notation:
P(A)       - Probability of event A
P(A|B)     - Probability of A given B (conditional)
P(A,B)     - Joint probability of A and B
P(A ∨ B)   - Probability of A or B

Probability Axioms:
1. 0 ≤ P(A) ≤ 1
2. P(True) = 1
3. P(A ∨ B) = P(A) + P(B) - P(A ∧ B)
```

### Important Formulas

```
Joint Probability:
P(A,B) = P(A|B) × P(B) = P(B|A) × P(A)

Marginalization:
P(A) = Σ P(A,B=b) for all values b
       b

Chain Rule:
P(A,B,C) = P(A|B,C) × P(B|C) × P(C)

Conditional Independence:
P(A|B,C) = P(A|C) iff A and B are conditionally
                      independent given C
```

### Example: Medical Diagnosis

```
Given:
  P(Disease) = 0.01           (1% prevalence)
  P(Positive|Disease) = 0.95  (sensitivity)
  P(Positive|¬Disease) = 0.05 (false positive rate)

Calculate P(Positive):
P(Positive) = P(Positive|Disease)×P(Disease) +
              P(Positive|¬Disease)×P(¬Disease)
            = 0.95 × 0.01 + 0.05 × 0.99
            = 0.0095 + 0.0495
            = 0.059

So about 5.9% of tests are positive.
```

## Bayes' Theorem

### Formula

```
                    P(Evidence|Hypothesis) × P(Hypothesis)
P(Hypothesis|Evidence) = ─────────────────────────────────────
                                   P(Evidence)

                 P(E|H) × P(H)
P(H|E) = ─────────────────────────
         Σ P(E|Hᵢ) × P(Hᵢ)
          i

Where:
  P(H|E) = Posterior probability (what we want)
  P(E|H) = Likelihood (probability of evidence given hypothesis)
  P(H)   = Prior probability (initial belief)
  P(E)   = Evidence probability (normalizing constant)
```

### Example: Disease Diagnosis

```
Using values from previous example:

P(Disease|Positive) = P(Positive|Disease) × P(Disease)
                      ─────────────────────────────────
                              P(Positive)

                    = 0.95 × 0.01
                      ───────────
                         0.059

                    = 0.0095 / 0.059
                    = 0.161

Even with a positive test, only 16.1% chance of disease!
(Due to low base rate and false positives)
```

### Bayes' Rule Interpretation

```
           Likelihood × Prior
Posterior = ──────────────────
               Evidence

+----------------------------------------------------------+
|   P(H|E)    =    P(E|H)    ×    P(H)   /   P(E)          |
|                                                          |
|  Posterior      Likelihood     Prior    Normalizer       |
|  (Updated       (How well     (Initial  (Ensures         |
|   belief)       evidence      belief)   probabilities    |
|                 fits                    sum to 1)        |
|                 hypothesis)                              |
+----------------------------------------------------------+
```

## Bayesian Networks

### Concept

A **Bayesian Network** (BN) is a directed acyclic graph (DAG) that represents conditional dependencies between random variables.

### Structure

```
Components of a Bayesian Network:
1. Nodes: Random variables
2. Edges: Direct dependencies
3. CPTs: Conditional Probability Tables

Example: Burglary Alarm Network

          Burglary         Earthquake
             \                /
              \              /
               ▼            ▼
                  Alarm
                 /     \
                /       \
               ▼         ▼
           JohnCalls  MaryCalls
```

### Conditional Probability Tables (CPTs)

```
Network: Burglary-Alarm

P(Burglary):
+----------+------+
| Burglary | P    |
+----------+------+
| True     | 0.001|
| False    | 0.999|
+----------+------+

P(Earthquake):
+------------+------+
| Earthquake | P    |
+------------+------+
| True       | 0.002|
| False      | 0.998|
+------------+------+

P(Alarm | Burglary, Earthquake):
+----------+------------+-------+
| Burglary | Earthquake | P(A)  |
+----------+------------+-------+
| T        | T          | 0.95  |
| T        | F          | 0.94  |
| F        | T          | 0.29  |
| F        | F          | 0.001 |
+----------+------------+-------+

P(JohnCalls | Alarm):
+-------+-----------+
| Alarm | P(John)   |
+-------+-----------+
| T     | 0.90      |
| F     | 0.05      |
+-------+-----------+

P(MaryCalls | Alarm):
+-------+-----------+
| Alarm | P(Mary)   |
+-------+-----------+
| T     | 0.70      |
| F     | 0.01      |
+-------+-----------+
```

### Joint Probability Calculation

```
Full joint probability:
P(B,E,A,J,M) = P(B) × P(E) × P(A|B,E) × P(J|A) × P(M|A)

Example: P(b,¬e,a,j,m)
= P(B=T) × P(E=F) × P(A=T|B=T,E=F) × P(J=T|A=T) × P(M=T|A=T)
= 0.001 × 0.998 × 0.94 × 0.90 × 0.70
= 0.000592
```

### Inference in Bayesian Networks

```
Types of Inference:

1. Diagnostic (Effect → Cause):
   P(Burglary | JohnCalls=T)
   "The alarm went off, what caused it?"

2. Causal (Cause → Effect):
   P(JohnCalls | Burglary=T)
   "If there's a burglary, will John call?"

3. Intercausal (Between causes):
   P(Burglary | Alarm=T, Earthquake=T)
   "Explaining away" - earthquake explains alarm,
   reduces probability of burglary
```

### D-Separation

```
D-separation determines conditional independence.

Three basic patterns:

1. Chain: X → Y → Z
   X and Z are independent given Y

2. Fork: X ← Y → Z
   X and Z are independent given Y

3. V-structure (Collider): X → Y ← Z
   X and Z are independent UNLESS Y is observed

         A                    A        B
         │                     \      /
         ▼                      \    /
         B                       \  /
         │                        ▼
         ▼                        C
         C

     Chain               V-structure
   A⊥C|B               A⊥B, but A⊥̸B|C
```

## Certainty Factors

### MYCIN's Approach

```
Certainty Factor (CF) combines belief and disbelief:

CF(H,E) = MB(H,E) - MD(H,E)

Where:
  MB = Measure of Belief (0 to 1)
  MD = Measure of Disbelief (0 to 1)
  CF ranges from -1 to +1

CF Interpretation:
+-------------------+----------------------+
| CF Value          | Interpretation       |
+-------------------+----------------------+
| CF = +1           | Definitely true      |
| CF > 0            | Evidence for H       |
| CF = 0            | Unknown              |
| CF < 0            | Evidence against H   |
| CF = -1           | Definitely false     |
+-------------------+----------------------+
```

### Combining Rules

```
Combining CFs from multiple rules:

If CF₁ > 0 and CF₂ > 0 (both positive):
CF = CF₁ + CF₂ × (1 - CF₁)

If CF₁ < 0 and CF₂ < 0 (both negative):
CF = CF₁ + CF₂ × (1 + CF₁)

If CF₁ and CF₂ have opposite signs:
CF = (CF₁ + CF₂) / (1 - min(|CF₁|, |CF₂|))

Example:
CF₁ = 0.7, CF₂ = 0.5
CF = 0.7 + 0.5 × (1 - 0.7)
   = 0.7 + 0.5 × 0.3
   = 0.7 + 0.15
   = 0.85
```

## Fuzzy Logic

### Concept

**Fuzzy logic** handles partial truth values between 0 and 1, allowing for degrees of membership in sets.

### Fuzzy Sets

```
Classical (Crisp) Set:          Fuzzy Set:
"Tall" = height > 180cm         "Tall" = degree of membership

      1│                              1│    ╭──────
       │    ┌──────                    │   ╱
       │    │                          │  ╱
       │    │                          │ ╱
      0│────┘                         0│╱
       └──────────────                 └──────────────
           180    Height                 160  180  Height

Person 179cm: NOT tall (0)      Person 179cm: Somewhat tall (0.9)
Person 180cm: Tall (1)          Person 170cm: Moderately tall (0.5)
```

### Membership Functions

```
Common Membership Function Shapes:

Triangular:                    Trapezoidal:
     ╱╲                            ╱──────╲
    ╱  ╲                          ╱        ╲
   ╱    ╲                        ╱          ╲
  ╱      ╲                      ╱            ╲
─╱────────╲─                  ─╱──────────────╲─

Gaussian:                      Sigmoid:
     ╭──╮                                ╭────
    ╱    ╲                              ╱
   ╱      ╲                            ╱
  ╱        ╲                          ╱
─╱──────────╲─                      ─╱────────
```

### Example: Temperature Control

```
Fuzzy Sets for Temperature:

Cold        Cool        Warm         Hot
  ╲          ╱╲          ╱╲          ╱
   ╲        ╱  ╲        ╱  ╲        ╱
    ╲      ╱    ╲      ╱    ╲      ╱
     ╲    ╱      ╲    ╱      ╲    ╱
──────╲──╱────────╲──╱────────╲──╱──────
     10   15   20   25   30   35   40 °C

At 23°C:
  μ_Cold(23) = 0
  μ_Cool(23) = 0.3
  μ_Warm(23) = 0.7
  μ_Hot(23) = 0
```

### Fuzzy Operations

```
Standard Fuzzy Operations:

AND (Intersection):
μ_A∩B(x) = min(μ_A(x), μ_B(x))

OR (Union):
μ_A∪B(x) = max(μ_A(x), μ_B(x))

NOT (Complement):
μ_¬A(x) = 1 - μ_A(x)

Example:
μ_Tall(John) = 0.8
μ_Heavy(John) = 0.6

μ_Tall∧Heavy(John) = min(0.8, 0.6) = 0.6
μ_Tall∨Heavy(John) = max(0.8, 0.6) = 0.8
μ_¬Tall(John) = 1 - 0.8 = 0.2
```

### Fuzzy Rules

```
Fuzzy IF-THEN Rules:

IF temperature IS cold THEN heater IS high
IF temperature IS cool THEN heater IS medium
IF temperature IS warm THEN heater IS low
IF temperature IS hot  THEN heater IS off

Rule Evaluation at 23°C:
  Rule 1: cold(23) = 0    → high(heater) × 0
  Rule 2: cool(23) = 0.3  → medium(heater) × 0.3
  Rule 3: warm(23) = 0.7  → low(heater) × 0.7
  Rule 4: hot(23) = 0     → off(heater) × 0
```

### Defuzzification

```
Converting fuzzy output to crisp value:

Methods:
1. Center of Gravity (COG):
              Σ μ(x) × x
   crisp = ─────────────
              Σ μ(x)

2. Mean of Maximum (MOM):
   Average of values with maximum membership

3. First of Maximum (FOM):
   Smallest value with maximum membership

Example (COG):
Output fuzzy set with values:
  low: 0.7, medium: 0.3

If low ≈ 20%, medium ≈ 50%:
  crisp = (0.7 × 20 + 0.3 × 50) / (0.7 + 0.3)
        = (14 + 15) / 1.0
        = 29%
```

## Dempster-Shafer Theory

### Concept

Dempster-Shafer theory handles uncertainty by assigning belief masses to sets of hypotheses rather than single hypotheses.

### Frame of Discernment

```
Θ = {h₁, h₂, h₃, ...} - set of all mutually exclusive hypotheses

Power set 2^Θ contains all possible subsets

Example: Θ = {Sunny, Cloudy, Rainy}
2^Θ = {∅, {Sunny}, {Cloudy}, {Rainy},
       {Sunny,Cloudy}, {Sunny,Rainy}, {Cloudy,Rainy},
       {Sunny,Cloudy,Rainy}}
```

### Basic Probability Assignment (BPA)

```
Mass function m: 2^Θ → [0,1]

Properties:
1. m(∅) = 0
2. Σ m(A) = 1 for all A ⊆ Θ
   A

Example:
m({Sunny}) = 0.3        (30% belief in Sunny)
m({Cloudy, Rainy}) = 0.4 (40% belief in Cloudy OR Rainy)
m(Θ) = 0.3              (30% uncertainty/ignorance)
```

### Belief and Plausibility

```
Belief (Bel) - total evidence supporting A:
Bel(A) = Σ m(B)
         B⊆A

Plausibility (Pl) - evidence not contradicting A:
Pl(A) = 1 - Bel(¬A) = Σ m(B)
                      B∩A≠∅

Uncertainty interval: [Bel(A), Pl(A)]

Example:
m({Sunny}) = 0.3
m({Cloudy, Rainy}) = 0.4
m(Θ) = 0.3

Bel(Sunny) = m({Sunny}) = 0.3
Pl(Sunny) = m({Sunny}) + m(Θ) = 0.3 + 0.3 = 0.6

Uncertainty interval for Sunny: [0.3, 0.6]
```

### Dempster's Rule of Combination

```
Combining two mass functions m₁ and m₂:

                Σ m₁(B) × m₂(C)
               B∩C=A
m(A) = ────────────────────────────
        1 - Σ m₁(B) × m₂(C)
            B∩C=∅

The denominator normalizes for conflict.

Example:
Source 1: m₁({A}) = 0.6, m₁(Θ) = 0.4
Source 2: m₂({A}) = 0.7, m₂(Θ) = 0.3

Combined:
K = m₁({A})×m₂({A}) + m₁({A})×m₂(Θ) + m₁(Θ)×m₂({A}) + m₁(Θ)×m₂(Θ)
  = 0.42 + 0.18 + 0.28 + 0.12 = 1.0 (no conflict)

m({A}) = (0.42 + 0.18 + 0.28) / 1.0 = 0.88
m(Θ) = 0.12 / 1.0 = 0.12
```

## Comparison of Methods

### Summary Table

| Method | Uncertainty Type | Range | Combination |
|--------|-----------------|-------|-------------|
| **Probability** | Randomness | [0,1] | Bayes' rule |
| **Certainty Factors** | Expert confidence | [-1,1] | Special formulas |
| **Fuzzy Logic** | Vagueness | [0,1] | Min/Max |
| **Dempster-Shafer** | Ignorance | [Bel,Pl] | Dempster's rule |

### When to Use What

```
+--------------------+----------------------------------------+
| Method             | Best For                               |
+--------------------+----------------------------------------+
| Probability/Bayes  | Well-understood domains with data      |
|                    | Need mathematically sound inference    |
+--------------------+----------------------------------------+
| Bayesian Networks  | Complex dependencies between variables |
|                    | Need to model causal relationships     |
+--------------------+----------------------------------------+
| Certainty Factors  | Expert systems with rule-based KR      |
|                    | No reliable probability data           |
+--------------------+----------------------------------------+
| Fuzzy Logic        | Continuous variables with vague terms  |
|                    | Control systems, linguistic variables  |
+--------------------+----------------------------------------+
| Dempster-Shafer    | Multiple evidence sources              |
|                    | Need to represent ignorance explicitly |
+--------------------+----------------------------------------+
```

## Summary

| Concept | Key Points |
|---------|------------|
| **Uncertainty** | Arises from incomplete info, noise, nondeterminism |
| **Probability** | Mathematical framework for random events |
| **Bayes' Theorem** | Updates beliefs given new evidence |
| **Bayesian Networks** | DAGs representing conditional dependencies |
| **Certainty Factors** | Combines belief and disbelief (-1 to +1) |
| **Fuzzy Logic** | Handles vagueness with partial membership |
| **Dempster-Shafer** | Assigns mass to sets of hypotheses |

## Key Formulas

```
Bayes' Theorem:
P(H|E) = P(E|H)×P(H) / P(E)

Bayesian Network Joint Probability:
P(X₁,...,Xₙ) = ∏ P(Xᵢ|Parents(Xᵢ))
               i

Certainty Factor Combination (positive):
CF = CF₁ + CF₂(1 - CF₁)

Fuzzy Operations:
AND: min(μ_A, μ_B)
OR:  max(μ_A, μ_B)
NOT: 1 - μ_A

Dempster-Shafer Belief:
Bel(A) = Σ m(B) for B⊆A
```

## Practice Questions

1. **Apply Bayes' theorem:** A test for a disease is 99% accurate. The disease affects 1 in 10,000 people. If you test positive, what is the probability you have the disease?

2. **Create a Bayesian Network** for weather prediction with variables: Season, Humidity, Cloud Cover, Rain.

3. **Calculate the combined CF** when two rules give CF₁ = 0.6 and CF₂ = -0.3.

4. **Design fuzzy sets** for "Age" (Young, Middle-aged, Old) and write fuzzy rules for "Risk Level" based on age.

5. **Compare probability and fuzzy logic** for representing the statement "John is tall."

6. **Using Dempster-Shafer theory,** combine two sensors' readings where:
   - Sensor 1: m₁(A) = 0.4, m₁(B) = 0.3, m₁(Θ) = 0.3
   - Sensor 2: m₂(A) = 0.5, m₂(Θ) = 0.5
