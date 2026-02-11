---
title: Relational Algebra
lastUpdated: 2024-01-15
---

# Relational Algebra

## Introduction

**Relational Algebra** is a procedural query language that describes step-by-step how to compute a query result. It forms the theoretical foundation of SQL.

### Characteristics
- **Procedural**: Specifies HOW to retrieve data
- **Closed**: Output of one operation can be input to another
- **Set-based**: Operations work on entire relations

---

## Classification of Operations

```
+---------------------------------------------------+
|            Relational Algebra Operations           |
+---------------------------------------------------+
|                       |                           |
|   Unary Operations    |    Binary Operations      |
|   (Single Relation)   |    (Two Relations)        |
|                       |                           |
| - Selection (σ)       | - Union (∪)               |
| - Projection (π)      | - Intersection (∩)        |
| - Rename (ρ)          | - Difference (-)          |
|                       | - Cartesian Product (×)   |
|                       | - Join (⋈)                |
|                       | - Division (÷)            |
+---------------------------------------------------+
```

---

## Sample Relations for Examples

### STUDENT Table
```
+------+--------+-----+------+
| SID  | SName  | Age | Dept |
+------+--------+-----+------+
| S1   | Alice  | 20  | CS   |
| S2   | Bob    | 21  | IT   |
| S3   | Carol  | 19  | CS   |
| S4   | David  | 22  | ECE  |
+------+--------+-----+------+
```

### COURSE Table
```
+------+----------+---------+
| CID  | CName    | Credits |
+------+----------+---------+
| C1   | DBMS     | 4       |
| C2   | OS       | 3       |
| C3   | Networks | 3       |
+------+----------+---------+
```

### ENROLLMENT Table
```
+------+------+-------+
| SID  | CID  | Grade |
+------+------+-------+
| S1   | C1   | A     |
| S1   | C2   | B     |
| S2   | C1   | A     |
| S3   | C3   | C     |
+------+------+-------+
```

---

## Unary Operations

### 1. Selection (σ) - SELECT

**Purpose**: Filter rows based on a condition (horizontal subset)

**Notation**: σ<sub>condition</sub>(R)

**SQL Equivalent**: WHERE clause

#### Examples

```
Query: Find students in CS department
σ_{Dept='CS'}(STUDENT)

Result:
+------+--------+-----+------+
| SID  | SName  | Age | Dept |
+------+--------+-----+------+
| S1   | Alice  | 20  | CS   |
| S3   | Carol  | 19  | CS   |
+------+--------+-----+------+
```

```
Query: Find students with Age > 20
σ_{Age > 20}(STUDENT)

Result:
+------+--------+-----+------+
| SID  | SName  | Age | Dept |
+------+--------+-----+------+
| S2   | Bob    | 21  | IT   |
| S4   | David  | 22  | ECE  |
+------+--------+-----+------+
```

```
Query: CS students with Age >= 20
σ_{Dept='CS' AND Age >= 20}(STUDENT)

Result:
+------+--------+-----+------+
| SID  | SName  | Age | Dept |
+------+--------+-----+------+
| S1   | Alice  | 20  | CS   |
+------+--------+-----+------+
```

#### Selection Operators
| Operator | Meaning |
|----------|---------|
| = | Equal |
| ≠, <> | Not equal |
| <, > | Less than, Greater than |
| ≤, ≥ | Less/Greater than or equal |
| AND, ∧ | Logical AND |
| OR, ∨ | Logical OR |
| NOT, ¬ | Logical NOT |

---

### 2. Projection (π) - PROJECT

**Purpose**: Select specific columns (vertical subset)

**Notation**: π<sub>attribute-list</sub>(R)

**SQL Equivalent**: SELECT column_list

#### Examples

```
Query: Get names and departments of all students
π_{SName, Dept}(STUDENT)

Result:
+--------+------+
| SName  | Dept |
+--------+------+
| Alice  | CS   |
| Bob    | IT   |
| Carol  | CS   |
| David  | ECE  |
+--------+------+
```

```
Query: Get all departments (duplicates removed)
π_{Dept}(STUDENT)

Result:
+------+
| Dept |
+------+
| CS   |
| IT   |
| ECE  |
+------+
```

> **Note**: Projection automatically removes duplicates (set semantics)

---

### 3. Rename (ρ) - RENAME

**Purpose**: Rename relation or attributes

**Notation**:
- ρ<sub>NewName</sub>(R) - Rename relation
- ρ<sub>NewName(A1, A2, ...)</sub>(R) - Rename relation and attributes

#### Examples

```
ρ_{PUPILS}(STUDENT)
-- Renames STUDENT table to PUPILS

ρ_{S(ID, Name, Age, Department)}(STUDENT)
-- Renames to S with new attribute names
```

---

## Binary Operations

### 4. Union (∪)

**Purpose**: Combine tuples from two relations (removes duplicates)

**Requirement**: Relations must be **union-compatible**
- Same number of attributes
- Corresponding attributes have same domain

**Notation**: R ∪ S

#### Example

```
CS_STUDENTS:          IT_STUDENTS:
+------+--------+     +------+--------+
| SID  | SName  |     | SID  | SName  |
+------+--------+     +------+--------+
| S1   | Alice  |     | S2   | Bob    |
| S3   | Carol  |     | S5   | Eve    |
+------+--------+     +------+--------+

CS_STUDENTS ∪ IT_STUDENTS:
+------+--------+
| SID  | SName  |
+------+--------+
| S1   | Alice  |
| S3   | Carol  |
| S2   | Bob    |
| S5   | Eve    |
+------+--------+
```

---

### 5. Intersection (∩)

**Purpose**: Find common tuples in two relations

**Requirement**: Union-compatible relations

**Notation**: R ∩ S

**Property**: R ∩ S = R - (R - S)

#### Example

```
HONORS_STUDENTS:      CS_STUDENTS:
+------+--------+     +------+--------+
| SID  | SName  |     | SID  | SName  |
+------+--------+     +------+--------+
| S1   | Alice  |     | S1   | Alice  |
| S2   | Bob    |     | S3   | Carol  |
+------+--------+     +------+--------+

HONORS_STUDENTS ∩ CS_STUDENTS:
+------+--------+
| SID  | SName  |
+------+--------+
| S1   | Alice  |
+------+--------+
```

---

### 6. Set Difference (-)

**Purpose**: Find tuples in first relation but not in second

**Requirement**: Union-compatible relations

**Notation**: R - S

#### Example

```
ALL_STUDENTS:         ENROLLED_STUDENTS:
+------+--------+     +------+--------+
| SID  | SName  |     | SID  | SName  |
+------+--------+     +------+--------+
| S1   | Alice  |     | S1   | Alice  |
| S2   | Bob    |     | S2   | Bob    |
| S3   | Carol  |     +------+--------+
| S4   | David  |
+------+--------+

ALL_STUDENTS - ENROLLED_STUDENTS:
+------+--------+
| SID  | SName  |
+------+--------+
| S3   | Carol  |
| S4   | David  |
+------+--------+
```

---

### 7. Cartesian Product (×)

**Purpose**: Combine every tuple of R with every tuple of S

**Notation**: R × S

**Result Size**: |R| × |S| tuples, (m + n) attributes

#### Example

```
STUDENT (3 tuples):   COURSE (2 tuples):
+------+--------+     +------+-------+
| SID  | SName  |     | CID  | CName |
+------+--------+     +------+-------+
| S1   | Alice  |     | C1   | DBMS  |
| S2   | Bob    |     | C2   | OS    |
| S3   | Carol  |     +------+-------+
+------+--------+

STUDENT × COURSE (3 × 2 = 6 tuples):
+------+--------+------+-------+
| SID  | SName  | CID  | CName |
+------+--------+------+-------+
| S1   | Alice  | C1   | DBMS  |
| S1   | Alice  | C2   | OS    |
| S2   | Bob    | C1   | DBMS  |
| S2   | Bob    | C2   | OS    |
| S3   | Carol  | C1   | DBMS  |
| S3   | Carol  | C2   | OS    |
+------+--------+------+-------+
```

---

### 8. Join Operations (⋈)

#### Natural Join (⋈)

**Purpose**: Combine relations on common attributes (automatic equality)

**Notation**: R ⋈ S

```
STUDENT:                  ENROLLMENT:
+------+--------+------+  +------+------+-------+
| SID  | SName  | Dept |  | SID  | CID  | Grade |
+------+--------+------+  +------+------+-------+
| S1   | Alice  | CS   |  | S1   | C1   | A     |
| S2   | Bob    | IT   |  | S1   | C2   | B     |
| S3   | Carol  | CS   |  | S2   | C1   | A     |
+------+--------+------+  +------+------+-------+

STUDENT ⋈ ENROLLMENT:
+------+--------+------+------+-------+
| SID  | SName  | Dept | CID  | Grade |
+------+--------+------+------+-------+
| S1   | Alice  | CS   | C1   | A     |
| S1   | Alice  | CS   | C2   | B     |
| S2   | Bob    | IT   | C1   | A     |
+------+--------+------+------+-------+
```

#### Theta Join (⋈<sub>θ</sub>)

**Purpose**: Join with any condition

**Notation**: R ⋈<sub>condition</sub> S

```
R ⋈_{R.A > S.B} S
```

#### Equi-Join

**Purpose**: Theta join with only equality conditions

**Notation**: R ⋈<sub>R.A = S.B</sub> S

```
STUDENT ⋈_{STUDENT.SID = ENROLLMENT.SID} ENROLLMENT

Result includes both SID columns (unlike natural join)
```

#### Outer Joins

| Type | Notation | Description |
|------|----------|-------------|
| Left Outer Join | R ⟕ S | All tuples from R, matching from S (NULL if no match) |
| Right Outer Join | R ⟖ S | All tuples from S, matching from R (NULL if no match) |
| Full Outer Join | R ⟗ S | All tuples from both (NULL where no match) |

```
STUDENT:             ENROLLMENT:
+------+--------+    +------+------+
| SID  | SName  |    | SID  | CID  |
+------+--------+    +------+------+
| S1   | Alice  |    | S1   | C1   |
| S2   | Bob    |    | S3   | C2   |
| S3   | Carol  |    +------+------+
+------+--------+

Left Outer Join (STUDENT ⟕ ENROLLMENT):
+------+--------+------+------+
| SID  | SName  | SID  | CID  |
+------+--------+------+------+
| S1   | Alice  | S1   | C1   |
| S2   | Bob    | NULL | NULL |  ← No match for S2
| S3   | Carol  | S3   | C2   |
+------+--------+------+------+
```

---

### 9. Division (÷)

**Purpose**: Find tuples in R that are associated with ALL tuples in S

**Notation**: R ÷ S

**Use Case**: "Find X that have ALL Y"

#### Example

```
ENROLLMENT:           REQUIRED_COURSES:
+------+------+       +------+
| SID  | CID  |       | CID  |
+------+------+       +------+
| S1   | C1   |       | C1   |
| S1   | C2   |       | C2   |
| S1   | C3   |       +------+
| S2   | C1   |
| S3   | C1   |
| S3   | C2   |
+------+------+

Query: Find students enrolled in ALL required courses

ENROLLMENT ÷ REQUIRED_COURSES:
+------+
| SID  |
+------+
| S1   |  ← S1 has C1 and C2
| S3   |  ← S3 has C1 and C2
+------+

(S2 only has C1, not C2)
```

#### Division Formula

R ÷ S = π<sub>X</sub>(R) - π<sub>X</sub>((π<sub>X</sub>(R) × S) - R)

Where X = attributes of R that are not in S

---

## Extended Operations

### Generalized Projection

Allow arithmetic expressions in projection.

```
π_{SName, Age*12 AS AgeInMonths}(STUDENT)
```

### Aggregate Functions

| Function | Description |
|----------|-------------|
| COUNT | Count tuples |
| SUM | Sum of values |
| AVG | Average |
| MAX | Maximum |
| MIN | Minimum |

**Notation**: G<sub>group-by</sub> F<sub>function(attr)</sub>(R)

```
Query: Count students per department
_{Dept} G_{COUNT(SID)}(STUDENT)

Result:
+------+-------+
| Dept | Count |
+------+-------+
| CS   | 2     |
| IT   | 1     |
| ECE  | 1     |
+------+-------+
```

---

## Query Examples

### Example 1: Selection + Projection

**Query**: Find names of CS students with age > 19

```
π_{SName}(σ_{Dept='CS' AND Age>19}(STUDENT))

Step 1: σ_{Dept='CS' AND Age>19}(STUDENT)
+------+--------+-----+------+
| S1   | Alice  | 20  | CS   |
+------+--------+-----+------+

Step 2: π_{SName}(...)
+--------+
| Alice  |
+--------+
```

### Example 2: Join Query

**Query**: Find names of students enrolled in DBMS

```
π_{SName}(STUDENT ⋈ (σ_{CName='DBMS'}(COURSE ⋈ ENROLLMENT)))

Or equivalently:
π_{SName}(σ_{CName='DBMS'}(STUDENT ⋈ ENROLLMENT ⋈ COURSE))
```

### Example 3: Division

**Query**: Find students who enrolled in ALL courses taken by S1

```
-- First, find courses taken by S1
S1_COURSES = π_{CID}(σ_{SID='S1'}(ENROLLMENT))

-- Then divide
π_{SID, CID}(ENROLLMENT) ÷ S1_COURSES
```

---

## Properties of Operations

### Commutative Property
- R ∪ S = S ∪ R
- R ∩ S = S ∩ R
- R × S = S × R
- R ⋈ S = S ⋈ R

### Associative Property
- (R ∪ S) ∪ T = R ∪ (S ∪ T)
- (R ∩ S) ∩ T = R ∩ (S ∩ T)
- (R × S) × T = R × (S × T)
- (R ⋈ S) ⋈ T = R ⋈ (S ⋈ T)

### Selection Properties
- σ<sub>c1 AND c2</sub>(R) = σ<sub>c1</sub>(σ<sub>c2</sub>(R))
- σ<sub>c1 OR c2</sub>(R) = σ<sub>c1</sub>(R) ∪ σ<sub>c2</sub>(R)

---

## Operation Summary Table

| Operation | Symbol | Input | Output Attributes |
|-----------|--------|-------|-------------------|
| Selection | σ | 1 relation | Same as input |
| Projection | π | 1 relation | Specified columns |
| Rename | ρ | 1 relation | Renamed |
| Union | ∪ | 2 relations | Same (must be compatible) |
| Intersection | ∩ | 2 relations | Same |
| Difference | - | 2 relations | Same |
| Cartesian Product | × | 2 relations | Combination of both |
| Natural Join | ⋈ | 2 relations | Union (common attrs once) |
| Division | ÷ | 2 relations | R attrs not in S |

---

## Previous Year Questions

> **UGC-NET 2023**: Which operation is used to select specific columns?
>
> **Answer**: Projection (π)

> **GATE 2022**: R ÷ S gives tuples of R that are associated with:
>
> **Answer**: ALL tuples in S

> **GATE 2021**: Number of tuples in R × S where |R| = 5 and |S| = 3:
>
> **Answer**: 15

> **UGC-NET 2020**: Natural join is equivalent to:
>
> **Answer**: Cartesian product followed by selection and projection

---

*Add your own notes below:*

