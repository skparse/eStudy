---
title: Rules of Inference
lastUpdated: 2024-02-10
---

# Rules of Inference

## What are Rules of Inference?

Rules of inference are **valid argument forms** that allow us to derive conclusions from premises. If the premises are true, the conclusion **must** be true.

---

## Basic Rules for Propositional Logic

### 1. Modus Ponens (MP) ⭐

The most important rule!

```
p → q    (If p then q)
p        (p is true)
∴ q      (Therefore q)
```

**Example**:
- If it rains, the ground is wet
- It is raining
- ∴ The ground is wet

---

### 2. Modus Tollens (MT) ⭐

```
p → q    (If p then q)
¬q       (q is false)
∴ ¬p     (Therefore p is false)
```

**Example**:
- If it rained, the ground is wet
- The ground is NOT wet
- ∴ It did NOT rain

> **Memory**: "Denying the consequent"

---

### 3. Hypothetical Syllogism (HS)

Chain rule for implications.

```
p → q
q → r
∴ p → r
```

**Example**:
- If I study, I pass
- If I pass, I graduate
- ∴ If I study, I graduate

---

### 4. Disjunctive Syllogism (DS)

```
p ∨ q    (p or q)
¬p       (not p)
∴ q      (therefore q)
```

**Example**:
- I will have tea OR coffee
- I won't have tea
- ∴ I will have coffee

---

### 5. Addition (Add)

```
p
∴ p ∨ q
```

If p is true, then "p or anything" is true.

---

### 6. Simplification (Simp)

```
p ∧ q
∴ p
```

If "p and q" is true, then p is true.

---

### 7. Conjunction (Conj)

```
p
q
∴ p ∧ q
```

If both are true separately, their AND is true.

---

### 8. Resolution ⭐

Important for automated theorem proving.

```
p ∨ q
¬p ∨ r
∴ q ∨ r
```

**Example**:
- It's sunny OR rainy
- It's NOT sunny OR I'll stay home
- ∴ It's rainy OR I'll stay home

---

## Summary Table

| Rule | Form | Conclusion |
|------|------|------------|
| Modus Ponens | p → q, p | q |
| Modus Tollens | p → q, ¬q | ¬p |
| Hypothetical Syllogism | p → q, q → r | p → r |
| Disjunctive Syllogism | p ∨ q, ¬p | q |
| Addition | p | p ∨ q |
| Simplification | p ∧ q | p |
| Conjunction | p, q | p ∧ q |
| Resolution | p ∨ q, ¬p ∨ r | q ∨ r |

---

## Rules for Quantifiers

### Universal Instantiation (UI)

```
∀x P(x)
∴ P(c)      (for any c in domain)
```

"All dogs bark" → "Buddy (a dog) barks"

---

### Universal Generalization (UG)

```
P(c)        (for arbitrary c)
∴ ∀x P(x)
```

Note: c must be **arbitrary**, not a specific value!

---

### Existential Instantiation (EI)

```
∃x P(x)
∴ P(c)      (for some specific c)
```

"Someone passed" → Let's call that person 'c', then P(c)

---

### Existential Generalization (EG)

```
P(c)
∴ ∃x P(x)
```

"John passed" → "Someone passed"

---

## Proof Example

**Prove**: Given (1) p → q, (2) q → r, (3) p, prove r

| Step | Statement | Reason |
|------|-----------|--------|
| 1 | p → q | Given |
| 2 | q → r | Given |
| 3 | p | Given |
| 4 | q | Modus Ponens (1, 3) |
| 5 | r | Modus Ponens (2, 4) |

---

## Another Example

**Prove**: Given (1) p ∨ q, (2) p → r, (3) q → r, prove r

| Step | Statement | Reason |
|------|-----------|--------|
| 1 | p ∨ q | Given |
| 2 | p → r | Given |
| 3 | q → r | Given |
| 4 | ¬p ∨ r | 2, Implication equivalence |
| 5 | ¬q ∨ r | 3, Implication equivalence |
| 6 | r ∨ r | Resolution (1 with ¬p from 4, ¬q from 5) |
| 7 | r | Idempotent law |

Or simpler: **Proof by cases** - Either p or q is true, both lead to r.

---

## Fallacies (Invalid Arguments)

### Affirming the Consequent ❌
```
p → q
q
∴ p     [INVALID!]
```
"If it rains, ground is wet. Ground is wet. ∴ It rained"
(Ground could be wet for other reasons!)

---

### Denying the Antecedent ❌
```
p → q
¬p
∴ ¬q    [INVALID!]
```
"If it rains, ground is wet. It's not raining. ∴ Ground is not wet"
(Ground could be wet for other reasons!)

---

## Quick Reference

| Valid ✓ | Invalid ❌ |
|---------|-----------|
| p → q, p ∴ q (MP) | p → q, q ∴ p |
| p → q, ¬q ∴ ¬p (MT) | p → q, ¬p ∴ ¬q |
