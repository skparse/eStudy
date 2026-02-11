---
title: Nested Quantifiers
lastUpdated: 2024-02-10
---

# Nested Quantifiers

## What are Nested Quantifiers?

When a predicate has **multiple variables**, we need **multiple quantifiers**. These are called **nested quantifiers**.

**Example**: P(x, y): "x loves y"
- ∀x ∃y P(x,y) = "Everyone loves someone"
- ∃x ∀y P(x,y) = "Someone loves everyone"

---

## Order Matters! ⭐

The **order of quantifiers** changes the meaning completely.

| Statement | Meaning | Example |
|-----------|---------|---------|
| ∀x ∃y P(x,y) | For each x, there's a y | Everyone has a mother |
| ∃y ∀x P(x,y) | There's one y for all x | There's one mother for everyone |

---

## Reading Nested Quantifiers

Read **left to right**, like reading a sentence.

### Examples with L(x,y) = "x loves y"

| Formula | English |
|---------|---------|
| ∀x ∀y L(x,y) | Everyone loves everyone |
| ∀x ∃y L(x,y) | Everyone loves someone |
| ∃x ∀y L(x,y) | Someone loves everyone |
| ∃x ∃y L(x,y) | Someone loves someone |
| ∀y ∃x L(x,y) | Everyone is loved by someone |
| ∃y ∀x L(x,y) | Someone is loved by everyone |

---

## When Order Doesn't Matter

**Same quantifiers** can be swapped:
- ∀x ∀y P(x,y) ≡ ∀y ∀x P(x,y)
- ∃x ∃y P(x,y) ≡ ∃y ∃x P(x,y)

**Different quantifiers** CANNOT be swapped:
- ∀x ∃y P(x,y) ≢ ∃y ∀x P(x,y)

---

## Truth with Finite Domains

If domain = {1, 2}:

**∀x ∀y P(x,y)** expands to:
```
P(1,1) ∧ P(1,2) ∧ P(2,1) ∧ P(2,2)
```

**∀x ∃y P(x,y)** expands to:
```
[P(1,1) ∨ P(1,2)] ∧ [P(2,1) ∨ P(2,2)]
```

**∃x ∀y P(x,y)** expands to:
```
[P(1,1) ∧ P(1,2)] ∨ [P(2,1) ∧ P(2,2)]
```

---

## Negating Nested Quantifiers ⭐

Apply negation step by step, flipping each quantifier:

| Original | Negation |
|----------|----------|
| ∀x ∀y P(x,y) | ∃x ∃y ¬P(x,y) |
| ∀x ∃y P(x,y) | ∃x ∀y ¬P(x,y) |
| ∃x ∀y P(x,y) | ∀x ∃y ¬P(x,y) |
| ∃x ∃y P(x,y) | ∀x ∀y ¬P(x,y) |

### Example
- Original: "Everyone loves someone"
  - ∀x ∃y L(x,y)
- Negation: "Someone loves no one"
  - ∃x ∀y ¬L(x,y)

---

## Practical Examples

### Example 1: Mathematics
**Statement**: "For every number, there's a larger number"

Let G(x,y) = "y > x", Domain = Real numbers
```
∀x ∃y G(x,y)  or  ∀x ∃y (y > x)
```
**Truth**: TRUE

---

### Example 2: Database
**Statement**: "Every student has taken some course"

Let S(x) = "x is student", C(y) = "y is course", T(x,y) = "x took y"
```
∀x (S(x) → ∃y (C(y) ∧ T(x,y)))
```

---

### Example 3: Family Relations
**Statement**: "Everyone has exactly one biological mother"

Let M(x,y) = "y is mother of x"
```
∀x ∃y (M(x,y) ∧ ∀z (M(x,z) → z = y))
```

---

## Translating Complex Sentences

### "There is a unique x such that P(x)"

Written as: **∃!x P(x)**

Expands to:
```
∃x (P(x) ∧ ∀y (P(y) → y = x))
```

Meaning: "There exists x with property P, and any y with property P must equal x"

---

## Common Exam Patterns

| English | Symbolic Form |
|---------|---------------|
| Everyone knows everyone | ∀x ∀y K(x,y) |
| Everyone knows someone | ∀x ∃y K(x,y) |
| Someone knows everyone | ∃x ∀y K(x,y) |
| Someone is known by everyone | ∃y ∀x K(x,y) |
| No one knows everyone | ¬∃x ∀y K(x,y) ≡ ∀x ∃y ¬K(x,y) |

---

## Quick Tips

1. **Read left to right** for meaning
2. **Same quantifiers** can swap order
3. **Different quantifiers** - order matters!
4. **Negation**: Flip each quantifier, negate predicate at end
