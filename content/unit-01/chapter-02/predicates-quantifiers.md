---
title: Predicates and Quantifiers
lastUpdated: 2024-02-10
---

# Predicates and Quantifiers

## Why Predicates?

Propositional logic can't handle statements like:
- "All humans are mortal"
- "Some students passed the exam"

We need **Predicate Logic** (First-Order Logic) for these!

---

## What is a Predicate?

A **predicate** is a statement containing variables that becomes a proposition when variables are given values.

### Examples

| Predicate | Variables | Becomes Proposition When |
|-----------|-----------|-------------------------|
| P(x): "x is even" | x | P(4) = "4 is even" = TRUE |
| Q(x,y): "x > y" | x, y | Q(5,3) = "5 > 3" = TRUE |
| R(x): "x is a student" | x | R(John) = "John is a student" |

---

## Domain (Universe of Discourse)

The **domain** is the set of all possible values for a variable.

**Example**:
- P(x): "x² ≥ 0"
- If domain = Real numbers → Always TRUE
- If domain = {-1, 0, 1} → TRUE for all values

---

## Quantifiers

Quantifiers specify **how many** elements satisfy a predicate.

### 1. Universal Quantifier (∀)

**∀x P(x)** means "**For all** x, P(x) is true"

| Symbol | Read as |
|--------|---------|
| ∀x P(x) | "For all x, P(x)" |
| | "For every x, P(x)" |
| | "For each x, P(x)" |

**Example**: ∀x (x + 0 = x)
- Domain: Real numbers
- Meaning: "For all real numbers, adding zero gives the same number"
- Truth: TRUE

> **To prove FALSE**: Find just ONE counterexample!

---

### 2. Existential Quantifier (∃)

**∃x P(x)** means "**There exists** at least one x where P(x) is true"

| Symbol | Read as |
|--------|---------|
| ∃x P(x) | "There exists x such that P(x)" |
| | "For some x, P(x)" |
| | "At least one x satisfies P(x)" |

**Example**: ∃x (x² = 4)
- Domain: Integers
- Meaning: "There exists an integer whose square is 4"
- Truth: TRUE (x = 2 or x = -2)

> **To prove TRUE**: Find just ONE example!

---

## Truth Values with Finite Domains

If domain D = {d₁, d₂, d₃, ..., dₙ}:

| Quantifier | Equivalent To |
|------------|---------------|
| ∀x P(x) | P(d₁) ∧ P(d₂) ∧ P(d₃) ∧ ... ∧ P(dₙ) |
| ∃x P(x) | P(d₁) ∨ P(d₂) ∨ P(d₃) ∨ ... ∨ P(dₙ) |

**Example**: Domain = {1, 2, 3}, P(x): "x is odd"
- ∀x P(x) = P(1) ∧ P(2) ∧ P(3) = T ∧ F ∧ T = **FALSE**
- ∃x P(x) = P(1) ∨ P(2) ∨ P(3) = T ∨ F ∨ T = **TRUE**

---

## Negation of Quantifiers ⭐

| Original | Negation |
|----------|----------|
| ∀x P(x) | ∃x ¬P(x) |
| ∃x P(x) | ∀x ¬P(x) |

> **Memory Tip**: Flip the quantifier, negate the predicate!

**Example**:
- Original: "All birds can fly" → ∀x (Bird(x) → Fly(x))
- Negation: "Some bird cannot fly" → ∃x (Bird(x) ∧ ¬Fly(x))

---

## Bound vs Free Variables

| Type | Definition | Example in ∀x(x + y = y) |
|------|------------|--------------------------|
| **Bound** | Variable controlled by quantifier | x is bound |
| **Free** | Variable not controlled | y is free |

A formula with **no free variables** is called a **sentence** (closed formula).

---

## Translating English to Logic

### Common Patterns

| English | Logic |
|---------|-------|
| All A are B | ∀x (A(x) → B(x)) |
| Some A are B | ∃x (A(x) ∧ B(x)) |
| No A are B | ∀x (A(x) → ¬B(x)) |
| Some A are not B | ∃x (A(x) ∧ ¬B(x)) |

### Examples

1. "All students study hard"
   - Let S(x) = "x is a student", H(x) = "x studies hard"
   - **∀x (S(x) → H(x))**

2. "Some cats are black"
   - Let C(x) = "x is a cat", B(x) = "x is black"
   - **∃x (C(x) ∧ B(x))**

3. "No reptile is a mammal"
   - Let R(x) = "x is reptile", M(x) = "x is mammal"
   - **∀x (R(x) → ¬M(x))**

---

## Common Mistakes to Avoid

❌ **Wrong**: ∀x (S(x) ∧ H(x))
- This means "Everything is a student AND studies hard"

✓ **Correct**: ∀x (S(x) → H(x))
- This means "IF something is a student, THEN it studies hard"

> **Rule**: Use → with ∀, use ∧ with ∃
