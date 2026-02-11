---
title: Normal Forms (CNF & DNF)
lastUpdated: 2024-02-10
---

# Normal Forms

Normal forms are **standard ways** to write logical expressions. They're useful for:
- Comparing expressions
- Circuit design
- Automated theorem proving

---

## Key Terms

| Term | Definition | Example |
|------|------------|---------|
| **Literal** | A variable or its negation | p, ¬q, r |
| **Clause** | Literals connected by same operator | p ∨ ¬q (OR clause) |
| **Minterm** | AND of all variables (each appears once) | p ∧ ¬q ∧ r |
| **Maxterm** | OR of all variables (each appears once) | p ∨ ¬q ∨ r |

---

## DNF (Disjunctive Normal Form)

**Structure**: OR of ANDs (Sum of Products)

$$(\text{AND clause}_1) ∨ (\text{AND clause}_2) ∨ ...$$

### Examples of DNF
```
✓ (p ∧ q) ∨ (¬p ∧ r)
✓ p ∨ (q ∧ r)
✓ (p ∧ q ∧ r) ∨ (¬p ∧ ¬q)
✗ (p ∨ q) ∧ r          [NOT DNF - AND is outside]
```

---

## CNF (Conjunctive Normal Form)

**Structure**: AND of ORs (Product of Sums)

$$(\text{OR clause}_1) ∧ (\text{OR clause}_2) ∧ ...$$

### Examples of CNF
```
✓ (p ∨ q) ∧ (¬p ∨ r)
✓ p ∧ (q ∨ r)
✓ (p ∨ q ∨ r) ∧ (¬p ∨ ¬q)
✗ (p ∧ q) ∨ r          [NOT CNF - OR is outside]
```

---

## How to Convert to DNF

### Method 1: Using Truth Table

1. Create truth table
2. Find rows where result is **TRUE**
3. Write minterm for each TRUE row
4. Join minterms with OR

### Example: Convert p → q to DNF

| p | q | p → q | Minterm |
|---|---|-------|---------|
| T | T | T | p ∧ q |
| T | F | F | — |
| F | T | T | ¬p ∧ q |
| F | F | T | ¬p ∧ ¬q |

**DNF**: (p ∧ q) ∨ (¬p ∧ q) ∨ (¬p ∧ ¬q)

---

## How to Convert to CNF

### Method 1: Using Truth Table

1. Create truth table
2. Find rows where result is **FALSE**
3. Write maxterm for each FALSE row (negate the minterm)
4. Join maxterms with AND

### Example: Convert p → q to CNF

| p | q | p → q | Maxterm |
|---|---|-------|---------|
| T | T | T | — |
| T | F | **F** | ¬p ∨ q |
| F | T | T | — |
| F | F | T | — |

**CNF**: ¬p ∨ q

---

## Method 2: Using Equivalences

### Convert to DNF
1. Eliminate → and ↔
2. Move ¬ inward using De Morgan's
3. Apply distributive law (OR over AND)

### Convert to CNF
1. Eliminate → and ↔
2. Move ¬ inward using De Morgan's
3. Apply distributive law (AND over OR)

---

## Worked Example

**Convert ¬(p → q) to both CNF and DNF**

**Step 1**: Simplify
```
¬(p → q)
= ¬(¬p ∨ q)         [p → q ≡ ¬p ∨ q]
= p ∧ ¬q            [De Morgan's Law]
```

This is already in both **CNF and DNF**!

---

## Another Example

**Convert (p → q) ∧ (q → r) to CNF**

```
= (¬p ∨ q) ∧ (¬q ∨ r)
```

Already in CNF! ✓

---

## Quick Comparison

| Feature | DNF | CNF |
|---------|-----|-----|
| Structure | OR of ANDs | AND of ORs |
| Based on | TRUE rows (minterms) | FALSE rows (maxterms) |
| Good for | Finding when TRUE | Finding when FALSE |
| Example | (p ∧ q) ∨ (¬p ∧ r) | (p ∨ q) ∧ (¬p ∨ r) |

---

## Tips for Exams

1. **Identify format**: Look at outermost operator
   - Outermost is OR → check if DNF
   - Outermost is AND → check if CNF

2. **Quick check**:
   - DNF: Should be "ORs of ANDs"
   - CNF: Should be "ANDs of ORs"

3. **Conversion shortcut**:
   - p → q = ¬p ∨ q (already CNF!)
