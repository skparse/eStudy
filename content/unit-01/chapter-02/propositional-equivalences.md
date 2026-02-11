---
title: Propositional Equivalences
lastUpdated: 2024-02-10
---

# Propositional Equivalences

## What is Logical Equivalence?

Two propositions **p** and **q** are **logically equivalent** (written p ≡ q) if they have the **same truth value** in all cases.

> **Test**: p ≡ q if and only if p ↔ q is a tautology.

---

## Important Equivalence Laws

### 1. Identity Laws
| Law | Formula |
|-----|---------|
| Identity with T | p ∧ **T** ≡ p |
| Identity with F | p ∨ **F** ≡ p |

**Example**: "It's raining AND true" ≡ "It's raining"

---

### 2. Domination Laws
| Law | Formula |
|-----|---------|
| Domination with T | p ∨ **T** ≡ T |
| Domination with F | p ∧ **F** ≡ F |

**Example**: "It's raining OR true" ≡ TRUE (always)

---

### 3. Idempotent Laws
| Law | Formula |
|-----|---------|
| AND | p ∧ p ≡ p |
| OR | p ∨ p ≡ p |

**Example**: "It's raining AND it's raining" ≡ "It's raining"

---

### 4. Double Negation
$$¬(¬p) ≡ p$$

**Example**: "It is not the case that it's not raining" ≡ "It's raining"

---

### 5. Commutative Laws
| Law | Formula |
|-----|---------|
| AND | p ∧ q ≡ q ∧ p |
| OR | p ∨ q ≡ q ∨ p |

**Example**: "Tea AND coffee" ≡ "Coffee AND tea"

---

### 6. Associative Laws
| Law | Formula |
|-----|---------|
| AND | (p ∧ q) ∧ r ≡ p ∧ (q ∧ r) |
| OR | (p ∨ q) ∨ r ≡ p ∨ (q ∨ r) |

---

### 7. Distributive Laws ⭐
| Law | Formula |
|-----|---------|
| AND over OR | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) |
| OR over AND | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) |

**Example**:
- "I'll go IF (it's sunny OR weekend)"
- ≡ "(I'll go IF sunny) OR (I'll go IF weekend)"

---

### 8. De Morgan's Laws ⭐⭐ (Most Important!)

| Law | Formula |
|-----|---------|
| Negation of AND | ¬(p ∧ q) ≡ ¬p ∨ ¬q |
| Negation of OR | ¬(p ∨ q) ≡ ¬p ∧ ¬q |

**Example**:
- "NOT (rich AND famous)" ≡ "NOT rich OR NOT famous"
- "NOT (tea OR coffee)" ≡ "NOT tea AND NOT coffee"

> **Memory Tip**: "Break the bracket, flip the sign, negate both"

---

### 9. Absorption Laws
| Law | Formula |
|-----|---------|
| Absorption 1 | p ∨ (p ∧ q) ≡ p |
| Absorption 2 | p ∧ (p ∨ q) ≡ p |

---

### 10. Negation Laws
| Law | Formula |
|-----|---------|
| Complement | p ∨ ¬p ≡ T |
| Contradiction | p ∧ ¬p ≡ F |

---

## Implication Equivalences

| Name | Equivalence |
|------|-------------|
| Implication | p → q ≡ ¬p ∨ q |
| Contrapositive | p → q ≡ ¬q → ¬p |
| Biconditional | p ↔ q ≡ (p → q) ∧ (q → p) |

**Example**:
- "If it rains, ground is wet"
- ≡ "NOT raining OR ground is wet"
- ≡ "If ground is NOT wet, it's NOT raining" (Contrapositive)

---

## Worked Example

**Simplify**: ¬(p ∨ (¬p ∧ q))

**Solution**:
```
= ¬p ∧ ¬(¬p ∧ q)         [De Morgan]
= ¬p ∧ (p ∨ ¬q)          [De Morgan]
= (¬p ∧ p) ∨ (¬p ∧ ¬q)   [Distributive]
= F ∨ (¬p ∧ ¬q)          [Negation Law]
= ¬p ∧ ¬q                [Identity]
```

---

## Quick Reference Card

| Law | AND version | OR version |
|-----|-------------|------------|
| Identity | p ∧ T ≡ p | p ∨ F ≡ p |
| Domination | p ∧ F ≡ F | p ∨ T ≡ T |
| Idempotent | p ∧ p ≡ p | p ∨ p ≡ p |
| Complement | p ∧ ¬p ≡ F | p ∨ ¬p ≡ T |
| De Morgan | ¬(p ∧ q) ≡ ¬p ∨ ¬q | ¬(p ∨ q) ≡ ¬p ∧ ¬q |
