---
title: Probability and Bayes Theorem
lastUpdated: 2024-02-10
---

# Probability and Bayes Theorem

## Introduction

Probability theory provides the mathematical framework for analyzing random phenomena. This chapter covers fundamental probability concepts essential for UGC-NET with focus on Bayes' Theorem and its applications.

## Basic Probability Concepts

### Sample Space and Events

| Term | Definition | Notation |
|------|------------|----------|
| **Sample Space** | Set of all possible outcomes | S or Omega |
| **Event** | Subset of sample space | A, B, E |
| **Simple Event** | Single outcome | {omega} |
| **Compound Event** | Multiple outcomes | A = {omega_1, omega_2, ...} |

### Probability Axioms (Kolmogorov)

1. **Non-negativity**: P(A) >= 0 for any event A
2. **Normalization**: P(S) = 1
3. **Additivity**: P(A U B) = P(A) + P(B) if A and B are disjoint

### Basic Probability Formula

```
                   Number of favorable outcomes    |A|
P(A) = ---------------------------------------- = ----
               Total number of outcomes            |S|
```

## Probability Rules

### Complement Rule

P(A') = 1 - P(A)

### Addition Rule

| Case | Formula |
|------|---------|
| Mutually Exclusive | P(A U B) = P(A) + P(B) |
| General | P(A U B) = P(A) + P(B) - P(A ∩ B) |

### Multiplication Rule

| Case | Formula |
|------|---------|
| Independent Events | P(A ∩ B) = P(A) * P(B) |
| Dependent Events | P(A ∩ B) = P(A) * P(B|A) |

## Conditional Probability

### Definition

The probability of A given that B has occurred:

```
         P(A ∩ B)
P(A|B) = --------  where P(B) > 0
           P(B)
```

### Visual Representation

```
Sample Space S
+---------------------------+
|                           |
|     +-------+             |
|     |   B   |             |
|     | +---+ |             |
|     | |A∩B| |  <- Focus   |
|     | +---+ |     here    |
|     +-------+             |
|                           |
+---------------------------+

P(A|B) = Area(A∩B) / Area(B)
```

### Properties

1. P(A|B) may not equal P(B|A)
2. P(A|B) + P(A'|B) = 1
3. P(A ∩ B) = P(A|B) * P(B) = P(B|A) * P(A)

## Independence

### Definition

Events A and B are **independent** if:
P(A ∩ B) = P(A) * P(B)

Equivalently:
- P(A|B) = P(A)
- P(B|A) = P(B)

### Mutual Independence

Events A_1, A_2, ..., A_n are mutually independent if:
P(A_i1 ∩ A_i2 ∩ ... ∩ A_ik) = P(A_i1) * P(A_i2) * ... * P(A_ik)

for every subset of indices.

## Total Probability Theorem

### Statement

If B_1, B_2, ..., B_n partition the sample space (mutually exclusive, exhaustive), then:

P(A) = Sum of P(A|B_i) * P(B_i) for i = 1 to n

### Visual Representation

```
+--------+--------+--------+--------+
|   B1   |   B2   |   B3   |   B4   |    <- Partition of S
+--------+--------+--------+--------+
|  A∩B1  |  A∩B2  |  A∩B3  |  A∩B4  |    <- Event A crosses partitions
+--------+--------+--------+--------+

P(A) = P(A∩B1) + P(A∩B2) + P(A∩B3) + P(A∩B4)
     = P(A|B1)P(B1) + P(A|B2)P(B2) + P(A|B3)P(B3) + P(A|B4)P(B4)
```

## Bayes' Theorem

### Statement

```
                 P(B|A) * P(A)
P(A|B) = ---------------------------
                   P(B)

                 P(B|A) * P(A)
       = ---------------------------
         Sum of P(B|A_i) * P(A_i)
```

### Components

| Term | Name | Meaning |
|------|------|---------|
| P(A) | Prior | Initial belief about A |
| P(B\|A) | Likelihood | Probability of evidence given A |
| P(A\|B) | Posterior | Updated belief after evidence |
| P(B) | Marginal | Total probability of evidence |

### Extended Bayes' Theorem

For partition {A_1, A_2, ..., A_n}:

```
                        P(B|A_i) * P(A_i)
P(A_i|B) = ----------------------------------------
           P(B|A_1)*P(A_1) + ... + P(B|A_n)*P(A_n)
```

## Classic Examples

### Example 1: Medical Testing

A disease affects 1% of population. A test is:
- 99% accurate for positive cases (sensitivity)
- 95% accurate for negative cases (specificity)

If a person tests positive, what is the probability they have the disease?

```
Given:
P(Disease) = 0.01
P(Positive|Disease) = 0.99
P(Negative|No Disease) = 0.95
=> P(Positive|No Disease) = 0.05

Find: P(Disease|Positive)

Solution:
P(Disease|Positive) = P(Positive|Disease) * P(Disease)
                      -----------------------------------
                                  P(Positive)

P(Positive) = P(Pos|D)*P(D) + P(Pos|~D)*P(~D)
            = 0.99*0.01 + 0.05*0.99
            = 0.0099 + 0.0495
            = 0.0594

P(Disease|Positive) = 0.0099 / 0.0594 = 0.167 ≈ 16.7%
```

**Key Insight:** Even with a "positive" test, there is only ~17% chance of having the disease due to low prevalence.

### Example 2: Three Urns

```
Urn 1: 2 white, 3 black balls    P(Urn 1) = 1/3
Urn 2: 4 white, 1 black ball     P(Urn 2) = 1/3
Urn 3: 3 white, 2 black balls    P(Urn 3) = 1/3

A ball drawn is white. What is P(Urn 2)?

P(W|U1) = 2/5, P(W|U2) = 4/5, P(W|U3) = 3/5

P(W) = (2/5)(1/3) + (4/5)(1/3) + (3/5)(1/3) = 9/15 = 3/5

P(U2|W) = P(W|U2)*P(U2) / P(W)
        = (4/5)(1/3) / (3/5)
        = (4/15) / (9/15)
        = 4/9
```

### Example 3: Manufacturing Defects

Three machines produce items:
- Machine A: 50% of items, 3% defective
- Machine B: 30% of items, 4% defective
- Machine C: 20% of items, 5% defective

If a defective item is found, probability it came from Machine B?

```
P(Defect) = 0.50*0.03 + 0.30*0.04 + 0.20*0.05
          = 0.015 + 0.012 + 0.010 = 0.037

P(B|Defect) = (0.04 * 0.30) / 0.037
            = 0.012 / 0.037
            ≈ 0.324 or 32.4%
```

## Random Variables

### Discrete Random Variable

| Property | Definition |
|----------|------------|
| PMF | P(X = x) for discrete values |
| Expected Value | E[X] = Sum of x * P(X = x) |
| Variance | Var(X) = E[X^2] - (E[X])^2 |

### Common Distributions

| Distribution | PMF | E[X] | Var(X) |
|--------------|-----|------|--------|
| Bernoulli(p) | P(X=1)=p, P(X=0)=1-p | p | p(1-p) |
| Binomial(n,p) | C(n,k)p^k(1-p)^(n-k) | np | np(1-p) |
| Geometric(p) | p(1-p)^(k-1) | 1/p | (1-p)/p^2 |
| Poisson(lambda) | e^(-lambda)*lambda^k/k! | lambda | lambda |

## Quick Reference

### Formulas Summary

| Formula | Expression |
|---------|------------|
| Conditional | P(A\|B) = P(A ∩ B) / P(B) |
| Multiplication | P(A ∩ B) = P(A\|B) * P(B) |
| Total Probability | P(A) = Sum of P(A\|B_i) * P(B_i) |
| Bayes | P(A\|B) = P(B\|A) * P(A) / P(B) |
| Independence | P(A ∩ B) = P(A) * P(B) |

## Exam Tips

1. **Bayes' Theorem structure:**
   - Numerator: Likelihood * Prior
   - Denominator: Sum of all (Likelihood * Prior)

2. **Common mistakes:**
   - Confusing P(A|B) with P(B|A)
   - Forgetting to normalize in Bayes' theorem
   - Assuming independence without justification

3. **Problem-solving approach:**
   - Identify what you are given (priors, likelihoods)
   - Identify what you need (posterior)
   - Set up the Bayes' formula systematically

4. **Quick checks:**
   - All probabilities between 0 and 1
   - Posteriors should sum to 1

5. **Independence shortcuts:**
   - If P(A ∩ B) = P(A) * P(B), events are independent
   - Independent events: P(A|B) = P(A)

6. **Tree diagrams help:** For complex problems, draw a probability tree showing all branches

## Common Exam Question Types

**Type 1:** Direct conditional probability
"Find P(A|B) given P(A), P(B), P(A ∩ B)"

**Type 2:** Bayes' Theorem application
"Given test accuracy and prevalence, find P(disease|positive)"

**Type 3:** Multiple urns/boxes
"Ball drawn from random urn, find probability of urn given ball color"

**Type 4:** Total probability
"Find P(event) using partition and conditional probabilities"

**Type 5:** Independence verification
"Determine if events are independent given probability data"
