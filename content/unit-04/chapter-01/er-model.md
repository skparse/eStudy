---
title: ER Model
lastUpdated: 2024-01-15
---

# Entity-Relationship (ER) Model

## Introduction

The **Entity-Relationship (ER) Model** is a high-level conceptual data model used to describe the structure of a database. It was introduced by **Peter Chen** in 1976.

### Purpose
- Visual representation of database structure
- Communication tool between designers and stakeholders
- Foundation for database design

---

## Basic Components

### 1. Entity

An **entity** is a real-world object or concept that can be distinctly identified.

#### Entity Types

| Type | Description | Example |
|------|-------------|---------|
| Strong Entity | Exists independently | Student, Employee |
| Weak Entity | Depends on another entity | Dependent (of Employee) |

#### ER Diagram Notation

```
Strong Entity:          Weak Entity:
+-------------+         +==============+
|   STUDENT   |         ||  DEPENDENT ||
+-------------+         +==============+
```

### 2. Attribute

An **attribute** is a property that describes an entity.

#### Attribute Types

| Type | Description | Example | Notation |
|------|-------------|---------|----------|
| Simple | Atomic, cannot be divided | Age | (Age) |
| Composite | Can be divided into sub-parts | Name → First, Last | Tree structure |
| Single-valued | One value per entity | StudentID | (StudentID) |
| Multi-valued | Multiple values per entity | Phone Numbers | ((PhoneNo)) |
| Derived | Computed from other attributes | Age (from DOB) | - - -(Age)- - - |
| Key | Uniquely identifies entity | StudentID | (StudentID) underlined |

#### Attribute Notation in ER Diagram

```
                    (DOB)
                      |
+-------------+-------+-------+-------------+
|             |               |             |
(StudentID)   (Name)      ((Phone))    - -(Age)- -
underlined      |          double       dashed
              /   \        ellipse
           (First)(Last)
             composite
```

### 3. Relationship

A **relationship** is an association between two or more entities.

#### Relationship Notation

```
+----------+          +----------+
|  STUDENT |----<ENROLLS>----|  COURSE  |
+----------+          +----------+
   Entity      Relationship      Entity
              (Diamond shape)
```

---

## Cardinality (Mapping Constraints)

Cardinality defines the number of instances of one entity that can be associated with instances of another entity.

### Types of Cardinality

```
1:1 (One-to-One)
+--------+     1        1     +---------+
| PERSON |------<HAS>--------| PASSPORT |
+--------+                    +---------+

1:N (One-to-Many)
+-----------+    1        N    +----------+
| DEPARTMENT|------<HAS>-------| EMPLOYEE |
+-----------+                  +----------+

M:N (Many-to-Many)
+----------+    M        N    +----------+
|  STUDENT |----<ENROLLS>-----| COURSE   |
+----------+                  +----------+
```

### Cardinality Ratio Summary

| Ratio | Description | Example |
|-------|-------------|---------|
| 1:1 | One entity maps to one entity | Person-Passport |
| 1:N | One entity maps to many | Department-Employee |
| N:1 | Many entities map to one | Employee-Department |
| M:N | Many map to many | Student-Course |

---

## Participation Constraints

### Total Participation (Existence Dependency)
- **Every** instance of entity must participate
- Represented by **double line**

### Partial Participation
- Some instances may not participate
- Represented by **single line**

```
Total Participation (double line):
+----------+==========<WORKS_FOR>======+------------+
|  EMPLOYEE|                           | DEPARTMENT |
+----------+                           +------------+
(Every employee MUST work for a department)

Partial Participation (single line):
+----------+----------<MANAGES>--------+------------+
|  EMPLOYEE|                           | DEPARTMENT |
+----------+                           +------------+
(Not every employee manages a department)
```

---

## Weak Entity

A **weak entity** cannot be uniquely identified by its own attributes and depends on a **strong entity** (owner entity).

### Characteristics
- Has **partial key** (discriminator) - underlined with dashed line
- Connected via **identifying relationship** (double diamond)
- Always has **total participation**

### Example

```
+----------+                              +==============+
|          |          <<DEPENDS_ON>>      ||            ||
| EMPLOYEE |=============================|| DEPENDENT  ||
|          |    (identifying             ||            ||
+----------+     relationship)           +==============+
     |                                         |
     |                                    (DependentName)
(EmpID)                                   partial key
```

---

## Extended ER (EER) Model

### 1. Generalization

**Bottom-up** approach: Combining lower-level entities into a higher-level entity.

```
              +----------+
              |  PERSON  |
              +----------+
                   △
          (Generalization)
         /                 \
+----------+          +----------+
| STUDENT  |          | EMPLOYEE |
+----------+          +----------+
```

### 2. Specialization

**Top-down** approach: Dividing a higher-level entity into lower-level entities.

```
              +----------+
              |  VEHICLE |
              +----------+
                   ▽
          (Specialization)
         /        |        \
+-------+    +--------+    +-------+
|  CAR  |    |  BIKE  |    | TRUCK |
+-------+    +--------+    +-------+
```

### 3. Aggregation

Treating a relationship as a higher-level entity.

```
+----------+                    +----------+
|  EMPLOYEE|----<WORKS_ON>-----| PROJECT  |
+----------+        |          +----------+
                    |
            [Aggregation Box]
                    |
              <MANAGES>
                    |
              +----------+
              | MANAGER  |
              +----------+
```

---

## Constraints Summary

### Types of Constraints

| Constraint | Description |
|------------|-------------|
| **Disjoint (d)** | Entity can belong to only ONE subclass |
| **Overlapping (o)** | Entity can belong to MULTIPLE subclasses |
| **Total** | Every superclass entity MUST belong to a subclass |
| **Partial** | Superclass entity MAY or may not belong to subclass |

```
Disjoint Constraint:          Overlapping Constraint:
      PERSON                        PERSON
         △                            △
        (d)                          (o)
       /   \                        /   \
  STUDENT  EMPLOYEE           STUDENT  EMPLOYEE
(Can be only one)           (Can be both)
```

---

## Complete ER Diagram Example

### University Database

```
                           ((Phone))
                               |
+----------+    1     N    +----------+     N    M    +----------+
|DEPARTMENT|-----<HAS>-----|  STUDENT |----<ENROLLS>--|  COURSE  |
+----------+               +----------+               +----------+
     |                          |                          |
(DeptID)                   (StudentID)                (CourseID)
(DeptName)                   (Name)                  (CourseName)
                            - -(Age)- -               (Credits)
                              (DOB)

+----------+    1     1    +----------+
|  STUDENT |----<HAS>------| PASSPORT |
+----------+               +----------+
                               |
                          (PassportNo)
                           (IssueDate)
                           (ExpiryDate)

+----------+               +==============+
|  EMPLOYEE|=====<HAS>=====||  DEPENDENT ||
+----------+   (identifying)||            ||
     |          relationship)+==============+
(EmpID)                          |
(EmpName)                   (DependentName)
(Salary)                    (Relationship)
```

---

## ER to Relational Mapping

### Mapping Rules

| ER Concept | Relational Model |
|------------|------------------|
| Strong Entity | Table with primary key |
| Weak Entity | Table with composite key (owner PK + partial key) |
| 1:1 Relationship | Foreign key in either table (prefer total participation side) |
| 1:N Relationship | Foreign key in N-side table |
| M:N Relationship | New junction/bridge table with both PKs |
| Multi-valued Attribute | Separate table with foreign key |
| Composite Attribute | Flatten into simple attributes |
| Derived Attribute | Not stored (computed when needed) |

### Example Mapping

**ER Model:**
```
STUDENT ----M:N----<ENROLLS>---- COURSE
```

**Relational Schema:**
```sql
CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    Name VARCHAR(50)
);

CREATE TABLE Course (
    CourseID INT PRIMARY KEY,
    CourseName VARCHAR(100)
);

CREATE TABLE Enrollment (
    StudentID INT,
    CourseID INT,
    EnrollDate DATE,
    Grade CHAR(1),
    PRIMARY KEY (StudentID, CourseID),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
);
```

---

## Keys in ER Model

| Key Type | Description |
|----------|-------------|
| **Super Key** | Set of attributes that uniquely identifies an entity |
| **Candidate Key** | Minimal super key |
| **Primary Key** | Chosen candidate key for identification |
| **Partial Key** | Key for weak entity (discriminator) |

---

## Common Mistakes to Avoid

1. **Using M:N for 1:N relationships** - Analyze cardinality carefully
2. **Missing participation constraints** - Always specify total/partial
3. **Forgetting identifying relationships** - Weak entities need them
4. **Not identifying derived attributes** - Can lead to redundancy
5. **Incorrect aggregation usage** - Use only when relationship has relationships

---

## ER Notation Summary

```
+-------------+        Strong Entity (Rectangle)
|   ENTITY    |
+-------------+

+==============+       Weak Entity (Double Rectangle)
||   ENTITY   ||
+==============+

    (Attribute)        Simple Attribute (Ellipse)

   ((Attribute))       Multi-valued Attribute (Double Ellipse)

  - -(Attribute)- -    Derived Attribute (Dashed Ellipse)

   ____Attribute____   Key Attribute (Underlined)

     <Relationship>    Relationship (Diamond)

    <<Relationship>>   Identifying Relationship (Double Diamond)

─────────            Single line: Partial Participation
═════════            Double line: Total Participation
```

---

## Previous Year Questions

> **UGC-NET 2023**: A weak entity set is represented by:
>
> **Answer**: Double rectangle

> **UGC-NET 2022**: In ER diagram, derived attribute is represented by:
>
> **Answer**: Dashed ellipse

> **GATE 2021**: Which relationship should be mapped to a separate table?
>
> **Answer**: Many-to-Many (M:N) relationship

> **GATE 2020**: Total participation is represented by:
>
> **Answer**: Double line connecting entity to relationship

---

*Add your own notes below:*

