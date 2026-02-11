---
title: Propositional Logic
lastUpdated: 2024-02-10
---

# Propositional Logic

## What is a Proposition?

A **proposition** is a declarative statement that is either **TRUE** or **FALSE**, but not both.

### Examples of Propositions
| Statement | Proposition? | Truth Value |
|-----------|--------------|-------------|
| "The sun rises in the east" | Yes | True |
| "2 + 2 = 5" | Yes | False |
| "Delhi is the capital of India" | Yes | True |
| "What time is it?" | No | (Question) |
| "Close the door" | No | (Command) |
| "x + 1 = 2" | No | (Depends on x) |

---

## Logical Connectives

We use **connectives** to combine simple propositions into compound ones.

### 1. NOT (Negation) — ¬p or ~p

Reverses the truth value.

| p | ¬p |
|---|-----|
| T | F |
| F | T |

**Example**: p = "It is raining" → ¬p = "It is not raining"

---

### 2. AND (Conjunction) — p ∧ q

True only when **both** are true.

| p | q | p ∧ q |
|---|---|-------|
| T | T | **T** |
| T | F | F |
| F | T | F |
| F | F | F |

**Example**: "It is sunny **AND** I am happy"

---

### 3. OR (Disjunction) — p ∨ q

True when **at least one** is true.

| p | q | p ∨ q |
|---|---|-------|
| T | T | T |
| T | F | T |
| F | T | T |
| F | F | **F** |

**Example**: "I will have tea **OR** coffee"

---

### 4. Implication (If-Then) — p → q

"If p, then q" — False only when p is true and q is false.

| p | q | p → q |
|---|---|-------|
| T | T | T |
| T | F | **F** |
| F | T | T |
| F | F | T |

**Example**: "If it rains, then the ground is wet"

> **Memory Tip**: A promise is broken only when you promise (T) but don't deliver (F).

---

### 5. Biconditional (If and Only If) — p ↔ q

True when both have the **same truth value**.

| p | q | p ↔ q |
|---|---|-------|
| T | T | **T** |
| T | F | F |
| F | T | F |
| F | F | **T** |

**Example**: "You pass **if and only if** you score ≥ 40"

---

## Important Definitions

### Tautology
A formula that is **always TRUE** regardless of variable values.

**Example**: p ∨ ¬p (Either it's raining or it's not raining — always true!)

### Contradiction
A formula that is **always FALSE**.

**Example**: p ∧ ¬p (It's raining AND it's not raining — impossible!)

### Contingency
A formula that can be **either true or false** depending on values.

**Example**: p ∨ q

---

## Operator Precedence

From highest to lowest:
1. ¬ (NOT)
2. ∧ (AND)
3. ∨ (OR)
4. → (Implication)
5. ↔ (Biconditional)

**Example**: ¬p ∧ q → r means ((¬p) ∧ q) → r

---

## Quick Practice

**Q**: Construct truth table for p → (q ∨ ¬p)

| p | q | ¬p | q ∨ ¬p | p → (q ∨ ¬p) |
|---|---|-----|--------|--------------|
| T | T | F | T | T |
| T | F | F | F | F |
| F | T | T | T | T |
| F | F | T | T | T |

---

*This is a contingency (has both T and F values).*
