---
title: Normal Forms
lastUpdated: 2024-01-15
---

# Normal Forms

## Purpose

Normalization is the process of organizing database tables to:
- **Minimize redundancy**
- **Eliminate anomalies** (insertion, deletion, update)
- **Ensure data integrity**

## Normal Forms Hierarchy

```
1NF → 2NF → 3NF → BCNF → 4NF → 5NF
```

Each higher normal form satisfies all requirements of lower forms.

---

## First Normal Form (1NF)

### Requirements
- All attributes contain **atomic** (indivisible) values
- No **repeating groups** or arrays
- Each row is **unique** (has a primary key)

### Example - Violates 1NF

| StudentID | Name | Courses |
|-----------|------|---------|
| 1 | Alice | Math, Physics, Chemistry |

### Converted to 1NF

| StudentID | Name | Course |
|-----------|------|--------|
| 1 | Alice | Math |
| 1 | Alice | Physics |
| 1 | Alice | Chemistry |

---

## Second Normal Form (2NF)

### Requirements
- Must be in **1NF**
- No **partial dependency** (non-prime attribute depends on part of candidate key)

### Example - Violates 2NF

Table: (StudentID, CourseID, StudentName, CourseName, Grade)
- Key: (StudentID, CourseID)
- **StudentName** depends only on **StudentID** ❌

### Converted to 2NF

**Student** (StudentID, StudentName)
**Course** (CourseID, CourseName)
**Enrollment** (StudentID, CourseID, Grade)

---

## Third Normal Form (3NF)

### Requirements
- Must be in **2NF**
- No **transitive dependency** (non-prime attribute depends on another non-prime attribute)

### Definition
A relation R is in 3NF if for every FD X → A:
- X is a **superkey**, OR
- A is a **prime attribute** (part of some candidate key)

### Example - Violates 3NF

| EmpID | EmpName | DeptID | DeptName |
|-------|---------|--------|----------|

- EmpID → DeptID (OK)
- DeptID → DeptName (Transitive dependency) ❌

### Converted to 3NF

**Employee** (EmpID, EmpName, DeptID)
**Department** (DeptID, DeptName)

---

## Boyce-Codd Normal Form (BCNF)

### Requirements
- Must be in **3NF**
- For every FD X → Y, X must be a **superkey**

### Difference from 3NF
3NF allows A to be a prime attribute; BCNF does not.

### Example - 3NF but not BCNF

| Student | Subject | Teacher |
|---------|---------|---------|

- Key: (Student, Subject)
- FDs: {Student, Subject} → Teacher, Teacher → Subject
- Teacher → Subject violates BCNF (Teacher is not a superkey)

### Decomposition

**StudentTeacher** (Student, Teacher)
**TeacherSubject** (Teacher, Subject)

---

## Fourth Normal Form (4NF)

### Requirements
- Must be in **BCNF**
- No **multi-valued dependencies** (except trivial ones)

### Multi-valued Dependency (MVD)
X →→ Y means for each X value, there's a set of Y values independent of other attributes.

### Example - Violates 4NF

| EmpID | Skill | Language |
|-------|-------|----------|
| 1 | Java | English |
| 1 | Java | Hindi |
| 1 | Python | English |
| 1 | Python | Hindi |

### Converted to 4NF

**EmpSkill** (EmpID, Skill)
**EmpLanguage** (EmpID, Language)

---

## Fifth Normal Form (5NF)

### Requirements
- Must be in **4NF**
- No **join dependency** that is not implied by candidate keys

> 5NF is rarely needed in practice.

---

## Summary Table

| Normal Form | Eliminates |
|-------------|------------|
| 1NF | Repeating groups, non-atomic values |
| 2NF | Partial dependencies |
| 3NF | Transitive dependencies |
| BCNF | All FD violations where LHS is not superkey |
| 4NF | Multi-valued dependencies |
| 5NF | Join dependencies |

---

## Key Formulas

**Checking 2NF:**
- Find all candidate keys
- Check if any non-prime attribute depends on part of any candidate key

**Checking 3NF:**
- For X → A: Is X a superkey OR is A prime?

**Checking BCNF:**
- For X → A: Is X a superkey?

---

## Previous Year Questions

> **UGC-NET 2023**: A relation R(A, B, C, D) with FDs {A → B, B → C}. What is the highest normal form?
>
> **Solution**: Key is AD. B depends on A (partial dependency), so NOT in 2NF. Answer: **1NF**

> **UGC-NET 2022**: Which normal form deals with multi-valued dependencies?
>
> **Answer**: **4NF**

---

*Add your own notes below:*
