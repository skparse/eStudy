---
title: Relational Calculus
lastUpdated: 2024-01-15
---

# Relational Calculus

## Introduction

**Relational Calculus** is a non-procedural (declarative) query language that describes WHAT to retrieve without specifying HOW to retrieve it.

### Comparison with Relational Algebra

| Aspect | Relational Algebra | Relational Calculus |
|--------|-------------------|---------------------|
| Type | Procedural | Non-procedural (Declarative) |
| Focus | HOW to retrieve | WHAT to retrieve |
| Operations | Sequence of operations | Logical formulas |
| Basis | Set operations | First-order predicate logic |

### Types of Relational Calculus

```
+------------------------+
| Relational Calculus    |
+------------------------+
         |
    +----+----+
    |         |
+-------+  +--------+
| Tuple |  | Domain |
| (TRC) |  | (DRC)  |
+-------+  +--------+
```

---

## Tuple Relational Calculus (TRC)

### Basic Syntax

```
{ t | P(t) }
```

- **t**: Tuple variable
- **P(t)**: Predicate (condition) that t must satisfy

### Notation

| Symbol | Meaning |
|--------|---------|
| t | Tuple variable |
| t.A | Attribute A of tuple t |
| t ∈ R | t is a tuple in relation R |
| ∃ | There exists (existential quantifier) |
| ∀ | For all (universal quantifier) |
| ∧ | AND |
| ∨ | OR |
| ¬ | NOT |
| → | Implies |

---

## Sample Relations

### STUDENT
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

### COURSE
```
+------+----------+---------+
| CID  | CName    | Credits |
+------+----------+---------+
| C1   | DBMS     | 4       |
| C2   | OS       | 3       |
| C3   | Networks | 3       |
+------+----------+---------+
```

### ENROLLMENT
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

## TRC Query Examples

### Example 1: Simple Selection

**Query**: Find all students in CS department

**Relational Algebra**: σ<sub>Dept='CS'</sub>(STUDENT)

**TRC**:
```
{ t | t ∈ STUDENT ∧ t.Dept = 'CS' }
```

**Result**:
```
+------+--------+-----+------+
| S1   | Alice  | 20  | CS   |
| S3   | Carol  | 19  | CS   |
+------+--------+-----+------+
```

---

### Example 2: Projection

**Query**: Find names of all students

**Relational Algebra**: π<sub>SName</sub>(STUDENT)

**TRC**:
```
{ t.SName | t ∈ STUDENT }
```

Or with explicit tuple:
```
{ t | ∃s ∈ STUDENT (t.SName = s.SName) }
```

---

### Example 3: Selection + Projection

**Query**: Find names of CS students

**Relational Algebra**: π<sub>SName</sub>(σ<sub>Dept='CS'</sub>(STUDENT))

**TRC**:
```
{ t.SName | t ∈ STUDENT ∧ t.Dept = 'CS' }
```

---

### Example 4: Using Existential Quantifier (∃)

**Query**: Find students enrolled in course C1

**TRC**:
```
{ t | t ∈ STUDENT ∧ ∃e ∈ ENROLLMENT (e.SID = t.SID ∧ e.CID = 'C1') }
```

**Explanation**: Find students where THERE EXISTS an enrollment record with matching SID and CID = 'C1'

---

### Example 5: Join with Conditions

**Query**: Find names of students who got grade 'A'

**TRC**:
```
{ t.SName | t ∈ STUDENT ∧ ∃e ∈ ENROLLMENT (e.SID = t.SID ∧ e.Grade = 'A') }
```

---

### Example 6: Using Universal Quantifier (∀)

**Query**: Find students enrolled in ALL courses

**TRC**:
```
{ t | t ∈ STUDENT ∧ ∀c ∈ COURSE (∃e ∈ ENROLLMENT (e.SID = t.SID ∧ e.CID = c.CID)) }
```

**Explanation**: Find students such that FOR ALL courses, THERE EXISTS an enrollment

---

### Example 7: Negation

**Query**: Find students NOT in CS department

**TRC**:
```
{ t | t ∈ STUDENT ∧ ¬(t.Dept = 'CS') }
```

Or:
```
{ t | t ∈ STUDENT ∧ t.Dept ≠ 'CS' }
```

---

### Example 8: Complex Query

**Query**: Find students who are enrolled in DBMS course

**TRC**:
```
{ t | t ∈ STUDENT ∧
      ∃e ∈ ENROLLMENT (
          e.SID = t.SID ∧
          ∃c ∈ COURSE (c.CID = e.CID ∧ c.CName = 'DBMS')
      )
}
```

---

## Domain Relational Calculus (DRC)

### Basic Syntax

```
{ <x₁, x₂, ..., xₙ> | P(x₁, x₂, ..., xₙ) }
```

- **x₁, x₂, ...**: Domain variables (represent attribute values)
- **P(...)**: Predicate involving domain variables

### Notation Difference

| TRC | DRC |
|-----|-----|
| Uses tuple variables | Uses domain variables |
| t.SID | <sid, sname, age, dept> |
| t ∈ STUDENT | STUDENT(sid, sname, age, dept) |

---

## DRC Query Examples

### Example 1: Simple Selection

**Query**: Find all students in CS department

**DRC**:
```
{ <sid, sname, age, dept> | STUDENT(sid, sname, age, dept) ∧ dept = 'CS' }
```

---

### Example 2: Projection

**Query**: Find names of all students

**DRC**:
```
{ <sname> | ∃sid, age, dept (STUDENT(sid, sname, age, dept)) }
```

---

### Example 3: Join Query

**Query**: Find names of students enrolled in course C1

**DRC**:
```
{ <sname> | ∃sid, age, dept, cid, grade (
    STUDENT(sid, sname, age, dept) ∧
    ENROLLMENT(sid, cid, grade) ∧
    cid = 'C1'
)}
```

---

### Example 4: Universal Quantification

**Query**: Find students enrolled in ALL courses

**DRC**:
```
{ <sid, sname, age, dept> |
    STUDENT(sid, sname, age, dept) ∧
    ∀cid, cname, credits (
        COURSE(cid, cname, credits) →
        ∃grade (ENROLLMENT(sid, cid, grade))
    )
}
```

---

## Safe Expressions

A relational calculus expression is **safe** if it guarantees a finite result.

### Unsafe Expression Example

```
{ t | ¬(t ∈ STUDENT) }
```

This would return ALL tuples NOT in STUDENT - an infinite set!

### Making Expressions Safe

Include a **domain restriction**:

```
{ t | t ∈ EMPLOYEE ∧ ¬(t ∈ STUDENT) }
```

### Safety Conditions

1. Every variable must appear in at least one positive (non-negated) relation
2. Domain of all free variables must be finite
3. Variables in negated subexpressions must be bound

---

## Expressive Power

### Relational Completeness

A query language is **relationally complete** if it can express any query expressible in relational calculus.

```
Relational Algebra ≡ Safe TRC ≡ Safe DRC ≡ SQL (basic)
```

All have the same expressive power!

### What Cannot Be Expressed

- Transitive closure (e.g., all ancestors)
- Aggregation (COUNT, SUM, AVG)
- Arithmetic computations

---

## Conversion Between TRC and DRC

### TRC to DRC

**TRC**:
```
{ t | t ∈ STUDENT ∧ t.Dept = 'CS' }
```

**DRC**:
```
{ <sid, sname, age, dept> | STUDENT(sid, sname, age, dept) ∧ dept = 'CS' }
```

### DRC to TRC

**DRC**:
```
{ <sname> | ∃sid, age, dept (STUDENT(sid, sname, age, dept) ∧ age > 20) }
```

**TRC**:
```
{ t.SName | t ∈ STUDENT ∧ t.Age > 20 }
```

---

## TRC vs DRC Summary

| Feature | TRC | DRC |
|---------|-----|-----|
| Variables | Tuple variables | Domain variables |
| Granularity | Entire tuple | Individual attributes |
| Syntax | t.attribute | Explicit attributes |
| Relation check | t ∈ R | R(x₁, x₂, ...) |
| Typical use | When working with whole tuples | When projecting specific attributes |

---

## Quantifier Rules

### De Morgan's Laws for Quantifiers

```
¬(∃x P(x)) ≡ ∀x ¬P(x)
¬(∀x P(x)) ≡ ∃x ¬P(x)
```

### Useful Equivalences

```
∀x P(x) ≡ ¬∃x ¬P(x)
∃x P(x) ≡ ¬∀x ¬P(x)
```

### Implication

```
P → Q ≡ ¬P ∨ Q
```

**Example**:
```
∀c (COURSE(c) → ∃e (ENROLLED(s, c)))
≡ ∀c (¬COURSE(c) ∨ ∃e (ENROLLED(s, c)))
```

---

## Query Comparison Table

| Query | Relational Algebra | TRC | DRC |
|-------|-------------------|-----|-----|
| All CS students | σ<sub>Dept='CS'</sub>(STUDENT) | {t \| t∈STUDENT ∧ t.Dept='CS'} | {<s,n,a,d> \| STUDENT(s,n,a,d) ∧ d='CS'} |
| Student names | π<sub>SName</sub>(STUDENT) | {t.SName \| t∈STUDENT} | {<n> \| ∃s,a,d STUDENT(s,n,a,d)} |
| CS student names | π<sub>SName</sub>(σ<sub>Dept='CS'</sub>(S)) | {t.SName \| t∈S ∧ t.Dept='CS'} | {<n> \| ∃s,a,d (S(s,n,a,d) ∧ d='CS')} |

---

## Solved Problems

### Problem 1

**Query**: Find students who are enrolled in at least one course

**TRC**:
```
{ t | t ∈ STUDENT ∧ ∃e ∈ ENROLLMENT (e.SID = t.SID) }
```

**DRC**:
```
{ <sid, sname, age, dept> |
    STUDENT(sid, sname, age, dept) ∧
    ∃cid, grade (ENROLLMENT(sid, cid, grade))
}
```

---

### Problem 2

**Query**: Find students who are NOT enrolled in any course

**TRC**:
```
{ t | t ∈ STUDENT ∧ ¬∃e ∈ ENROLLMENT (e.SID = t.SID) }
```

Or using ∀:
```
{ t | t ∈ STUDENT ∧ ∀e ∈ ENROLLMENT (e.SID ≠ t.SID) }
```

---

### Problem 3

**Query**: Find courses that have no enrollments

**TRC**:
```
{ c | c ∈ COURSE ∧ ¬∃e ∈ ENROLLMENT (e.CID = c.CID) }
```

---

## Previous Year Questions

> **UGC-NET 2023**: Tuple Relational Calculus is:
>
> **Answer**: Non-procedural (declarative) query language

> **GATE 2022**: Which quantifier means "there exists"?
>
> **Answer**: ∃ (existential quantifier)

> **UGC-NET 2021**: Safe expressions in relational calculus guarantee:
>
> **Answer**: Finite result

> **GATE 2020**: TRC and DRC have:
>
> **Answer**: Same expressive power (both relationally complete)

---

*Add your own notes below:*

