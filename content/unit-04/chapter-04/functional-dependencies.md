---
title: Functional Dependencies
lastUpdated: 2024-01-15
---

# Functional Dependencies

## Introduction

**Functional Dependency (FD)** is a constraint between two sets of attributes that describes the relationship between them. It forms the foundation for database normalization.

### Definition

For a relation R, a functional dependency X → Y means:
- If two tuples have the same value for X, they must have the same value for Y
- X **functionally determines** Y
- Y is **functionally dependent** on X

```
X → Y
(Determinant) → (Dependent)
```

---

## Understanding Functional Dependencies

### Example Relation

```
STUDENT:
+------+--------+------+-----------+----------+
| SID  | SName  | Age  | DeptID    | DeptName |
+------+--------+------+-----------+----------+
| S1   | Alice  | 20   | D1        | CS       |
| S2   | Bob    | 21   | D2        | IT       |
| S3   | Carol  | 19   | D1        | CS       |
| S4   | David  | 22   | D3        | ECE      |
+------+--------+------+-----------+----------+

Functional Dependencies:
- SID → SName       (Student ID determines Name)
- SID → Age         (Student ID determines Age)
- SID → DeptID      (Student ID determines Department)
- DeptID → DeptName (Department ID determines Department Name)
```

### Visualizing FD

```
     SID
    / | \
   ↓  ↓  ↓
SName Age DeptID
           |
           ↓
        DeptName
```

---

## Types of Functional Dependencies

### 1. Trivial FD

A FD X → Y is **trivial** if Y ⊆ X (Y is a subset of X).

```
Examples:
- {SID, SName} → SID     (Trivial)
- {SID, SName} → SName   (Trivial)
- SID → SID              (Trivial)
```

### 2. Non-Trivial FD

A FD X → Y is **non-trivial** if Y ⊄ X (Y is not a subset of X).

```
Examples:
- SID → SName           (Non-trivial)
- {SID, SName} → Age    (Non-trivial: Age not in {SID, SName})
```

### 3. Completely Non-Trivial FD

A FD X → Y is **completely non-trivial** if X ∩ Y = ∅.

```
Examples:
- SID → SName           (Completely non-trivial)
- DeptID → DeptName     (Completely non-trivial)
```

### Summary Table

| Type | Condition | Example |
|------|-----------|---------|
| Trivial | Y ⊆ X | AB → A |
| Non-Trivial | Y ⊄ X | AB → C |
| Completely Non-Trivial | X ∩ Y = ∅ | A → B |

---

## Armstrong's Axioms

Armstrong's axioms are inference rules to derive all FDs from a given set.

### Primary Axioms

| Axiom | Name | Rule | Example |
|-------|------|------|---------|
| A1 | Reflexivity | If Y ⊆ X, then X → Y | AB → A |
| A2 | Augmentation | If X → Y, then XZ → YZ | A → B implies AC → BC |
| A3 | Transitivity | If X → Y and Y → Z, then X → Z | A → B, B → C implies A → C |

### Secondary Rules (Derived)

| Rule | Name | Derivation | Example |
|------|------|------------|---------|
| R4 | Union | If X → Y and X → Z, then X → YZ | A → B, A → C implies A → BC |
| R5 | Decomposition | If X → YZ, then X → Y and X → Z | A → BC implies A → B, A → C |
| R6 | Pseudo-transitivity | If X → Y and WY → Z, then WX → Z | A → B, CB → D implies CA → D |

### Proving Secondary Rules

**Union (R4):**
```
Given: X → Y, X → Z
Prove: X → YZ

1. X → Y                    (Given)
2. X → XY                   (Augmentation with X)
3. X → Z                    (Given)
4. XY → YZ                  (Augmentation with Y)
5. X → YZ                   (Transitivity: 2, 4)
```

**Decomposition (R5):**
```
Given: X → YZ
Prove: X → Y and X → Z

1. X → YZ                   (Given)
2. YZ → Y                   (Reflexivity: Y ⊆ YZ)
3. X → Y                    (Transitivity: 1, 2)
4. YZ → Z                   (Reflexivity: Z ⊆ YZ)
5. X → Z                    (Transitivity: 1, 4)
```

---

## Closure of Attribute Set

### Definition

The **closure of X** (denoted X⁺) is the set of all attributes that can be determined by X using the given FDs.

### Algorithm to Find Closure

```
Algorithm: ComputeClosure(X, F)
Input: Attribute set X, FD set F
Output: X⁺

1. X⁺ = X
2. Repeat:
   For each FD (Y → Z) in F:
      If Y ⊆ X⁺:
         X⁺ = X⁺ ∪ Z
3. Until X⁺ doesn't change
4. Return X⁺
```

### Example 1: Computing Closure

**Given:**
- R(A, B, C, D, E)
- F = {A → B, B → C, CD → E, E → A}

**Find A⁺:**

```
Step 1: A⁺ = {A}
Step 2: A → B, A ⊆ A⁺, so A⁺ = {A, B}
Step 3: B → C, B ⊆ A⁺, so A⁺ = {A, B, C}
Step 4: CD → E, CD ⊄ A⁺, skip
Step 5: E → A, E ⊄ A⁺, skip
Step 6: No more changes

A⁺ = {A, B, C}
```

**Find CD⁺:**

```
Step 1: CD⁺ = {C, D}
Step 2: CD → E, CD ⊆ CD⁺, so CD⁺ = {C, D, E}
Step 3: E → A, E ⊆ CD⁺, so CD⁺ = {A, C, D, E}
Step 4: A → B, A ⊆ CD⁺, so CD⁺ = {A, B, C, D, E}
Step 5: B → C, B ⊆ CD⁺, so CD⁺ = {A, B, C, D, E} (no change)

CD⁺ = {A, B, C, D, E} = all attributes
Therefore, CD is a superkey
```

---

## Finding Candidate Keys

### Key Definitions

| Term | Definition |
|------|------------|
| **Superkey** | Attribute set whose closure contains all attributes |
| **Candidate Key** | Minimal superkey (no proper subset is a superkey) |
| **Prime Attribute** | Attribute that is part of any candidate key |
| **Non-Prime Attribute** | Attribute not part of any candidate key |

### Algorithm to Find Candidate Keys

```
1. Identify attributes that appear:
   - Only on LEFT side of FDs → Must be in every key
   - Only on RIGHT side of FDs → Never in any key
   - On BOTH sides → May or may not be in key
   - In NEITHER side → Must be in every key

2. Start with attributes that must be in key
3. If closure = all attributes, it's a candidate key
4. If not, add more attributes and check
```

### Example 2: Finding Candidate Keys

**Given:**
- R(A, B, C, D, E)
- F = {AB → C, C → D, D → E}

**Step 1: Categorize Attributes**

```
LEFT only: A, B (appear only as determinants)
RIGHT only: E (appears only as dependent)
BOTH sides: C, D
NEITHER: None
```

**Step 2: Find Closure of {A, B}**

```
{A, B}⁺:
- {A, B}
- AB → C: {A, B, C}
- C → D: {A, B, C, D}
- D → E: {A, B, C, D, E}

{A, B}⁺ = {A, B, C, D, E} = all attributes
```

**Step 3: Check if Minimal**

```
{A}⁺ = {A} ≠ all attributes
{B}⁺ = {B} ≠ all attributes
```

**Candidate Key: {A, B}**

### Example 3: Multiple Candidate Keys

**Given:**
- R(A, B, C, D)
- F = {A → B, B → A, A → C, C → D}

**Find Candidate Keys:**

```
LEFT only: None
RIGHT only: D
BOTH sides: A, B, C

A⁺ = {A, B, C, D} ✓ (A is candidate key)
B⁺ = {A, B, C, D} ✓ (B is candidate key)

Candidate Keys: {A}, {B}
Prime Attributes: A, B
Non-Prime Attributes: C, D
```

---

## Closure of FD Set (F⁺)

### Definition

F⁺ is the set of all FDs that can be derived from F using Armstrong's axioms.

### Equivalence of FD Sets

Two FD sets F and G are **equivalent** if F⁺ = G⁺.

To check equivalence:
1. Check if every FD in F can be derived from G
2. Check if every FD in G can be derived from F

### Example

```
F = {A → B, B → C}
G = {A → B, A → C, B → C}

Check F ⊆ G⁺:
- A → B: In G ✓
- B → C: In G ✓

Check G ⊆ F⁺:
- A → B: In F ✓
- A → C: A → B, B → C implies A → C ✓ (Transitivity)
- B → C: In F ✓

F and G are equivalent
```

---

## Minimal Cover (Canonical Cover)

### Definition

A **minimal cover** Fₘ of F is a minimal set of FDs equivalent to F.

### Properties of Minimal Cover

1. **No redundant FDs**: Removing any FD changes F⁺
2. **No extraneous attributes** on left side
3. **Single attribute** on right side (decomposed)

### Algorithm for Minimal Cover

```
Algorithm: FindMinimalCover(F)

Step 1: Decompose RHS
   Replace X → YZ with X → Y and X → Z

Step 2: Remove extraneous LHS attributes
   For each FD X → A:
      For each attribute B in X:
         If A ∈ (X - B)⁺ under F:
            Replace X → A with (X - B) → A

Step 3: Remove redundant FDs
   For each FD X → A in F:
      If A ∈ X⁺ under (F - {X → A}):
         Remove X → A
```

### Example 4: Finding Minimal Cover

**Given:**
F = {A → BC, B → C, AB → D, D → B}

**Step 1: Decompose RHS**
```
F = {A → B, A → C, B → C, AB → D, D → B}
```

**Step 2: Remove Extraneous LHS**
```
Check AB → D:
- Is D ∈ A⁺? A⁺ = {A, B, C} using {A → B, A → C, B → C}
  - No, D ∉ A⁺
- Is D ∈ B⁺? B⁺ = {B, C}
  - No, D ∉ B⁺
- Keep AB → D as is

No extraneous attributes found.
```

**Step 3: Remove Redundant FDs**
```
Check A → C:
- Is C ∈ A⁺ under F - {A → C}?
- A⁺ = {A, B, C} (via A → B, B → C)
- Yes! A → C is redundant. Remove it.

Updated F = {A → B, B → C, AB → D, D → B}

Check AB → D:
- With A → B, AB is equivalent to A (B is extraneous!)
- A⁺ (under current F) = {A, B, C}
- Is D ∈ A⁺? No.
- Keep AB → D

Final Minimal Cover:
Fₘ = {A → B, B → C, AB → D, D → B}
```

---

## Dependency Preservation

### Definition

A decomposition **preserves dependencies** if all original FDs can be checked within individual decomposed relations.

### Testing Dependency Preservation

For each FD X → Y in F:
- Check if X → Y can be derived from FDs local to decomposed relations

### Example 5

**Given:**
- R(A, B, C) with F = {A → B, B → C}
- Decomposition: R₁(A, B), R₂(B, C)

**Check:**
```
A → B: Involves only A, B → can be checked in R₁ ✓
B → C: Involves only B, C → can be checked in R₂ ✓

Dependency preserving ✓
```

---

## Lossless Decomposition

### Definition

A decomposition is **lossless** (lossless-join) if the original relation can be recovered by natural join of decomposed relations.

### Test for Binary Decomposition

For R decomposed into R₁ and R₂:
- Lossless if: R₁ ∩ R₂ → R₁ or R₁ ∩ R₂ → R₂

### Example 6

**Given:**
- R(A, B, C) with F = {A → B}
- Decompose into R₁(A, B) and R₂(A, C)

**Check:**
```
R₁ ∩ R₂ = {A}
A⁺ = {A, B}
Does A → A, B (i.e., A → R₁)? Yes!

Lossless decomposition ✓
```

---

## Common FD Patterns

### Partial Dependency

Non-prime attribute depends on **part** of a candidate key.

```
R(A, B, C, D) with Key: AB
FD: A → D (D depends on part of key)
→ Violates 2NF
```

### Transitive Dependency

Non-prime attribute depends on another non-prime attribute.

```
R(A, B, C) with Key: A
FDs: A → B, B → C
→ C transitively depends on A through B
→ Violates 3NF
```

---

## Numerical Problems

### Problem 1

**Given:** R(A, B, C, D, E), F = {A → BC, CD → E, B → D, E → A}

**Find all candidate keys.**

```
LEFT only: None
RIGHT only: None (all appear on both)

Try A⁺:
A → BC: {A, B, C}
B → D: {A, B, C, D}
CD → E: {A, B, C, D, E} ✓

Try B⁺:
B → D: {B, D}
Not all attributes, not a key

Try C⁺:
{C} only

Try CD⁺:
CD → E: {C, D, E}
E → A: {A, C, D, E}
A → BC: {A, B, C, D, E} ✓

Try E⁺:
E → A: {A, E}
A → BC: {A, B, C, E}
B → D: {A, B, C, D, E} ✓

Candidate Keys: {A}, {CD}, {E}
```

### Problem 2

**Given:** R(A, B, C, D), F = {A → B, B → C, C → D, D → A}

**Find the number of superkeys.**

```
All attributes are equivalent (form a cycle):
A → B → C → D → A

Any single attribute is a candidate key!
Candidate Keys: {A}, {B}, {C}, {D}

Superkeys include any subset containing a candidate key:
- {A}, {B}, {C}, {D}: 4
- {A,B}, {A,C}, {A,D}, {B,C}, {B,D}, {C,D}: 6
- {A,B,C}, {A,B,D}, {A,C,D}, {B,C,D}: 4
- {A,B,C,D}: 1

Total Superkeys: 4 + 6 + 4 + 1 = 15 = 2⁴ - 1
```

---

## Previous Year Questions

> **UGC-NET 2023**: Armstrong's axiom that states "If X → Y, then XZ → YZ" is:
>
> **Answer**: Augmentation

> **GATE 2022**: How many superkeys exist for R(A,B,C,D) with key AB?
>
> **Answer**: 4 (AB, ABC, ABD, ABCD)

> **UGC-NET 2021**: A functional dependency X → Y is trivial if:
>
> **Answer**: Y ⊆ X

> **GATE 2020**: Which is NOT an Armstrong axiom?
>
> **Answer**: Union (it's a derived rule)

---

*Add your own notes below:*

