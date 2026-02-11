---
title: Relational Model Concepts
lastUpdated: 2024-01-15
---

# Relational Model Concepts

## Introduction

The **Relational Model** was introduced by **E.F. Codd** in 1970. It represents data as a collection of relations (tables) and is the foundation of most modern database systems.

### Key Principles
- Data is organized in **tables (relations)**
- Tables are related through **common attributes**
- Operations are performed using **relational algebra/calculus**

---

## Basic Terminology

### Relation (Table)

A **relation** is a two-dimensional table with rows and columns.

```
                    Relation: STUDENT
+----------+--------+-----+------------+
| StudentID| Name   | Age | Department |
+----------+--------+-----+------------+
|   101    | Alice  | 20  | CS         |  ← Tuple (Row)
|   102    | Bob    | 21  | IT         |
|   103    | Carol  | 19  | CS         |
+----------+--------+-----+------------+
     ↑         ↑       ↑        ↑
  Attribute  Attribute  Attribute Attribute
  (Column)   (Column)   (Column) (Column)
```

### Terminology Comparison

| Formal Term | Informal Term | File System |
|-------------|---------------|-------------|
| Relation | Table | File |
| Tuple | Row | Record |
| Attribute | Column | Field |
| Domain | Data Type | Type |
| Cardinality | Number of rows | Record count |
| Degree/Arity | Number of columns | Field count |

---

## Relation Schema and Instance

### Relation Schema (Intension)
The **schema** defines the structure of a relation.

**Notation:** R(A₁, A₂, ..., Aₙ)

**Example:**
```
Student(StudentID: INT, Name: VARCHAR(50), Age: INT, Department: VARCHAR(30))
```

### Relation Instance (Extension)
The **instance** is the actual data at a given time.

**Example:**
```
{(101, "Alice", 20, "CS"), (102, "Bob", 21, "IT"), (103, "Carol", 19, "CS")}
```

---

## Properties of Relations

| Property | Description |
|----------|-------------|
| **No duplicate tuples** | All rows are unique |
| **Tuples are unordered** | Row order doesn't matter |
| **Attributes are unordered** | Column order doesn't matter |
| **Attribute values are atomic** | No multi-valued or composite attributes (1NF) |
| **Each attribute has a distinct name** | No duplicate column names |

---

## Domain

A **domain** is the set of all possible values an attribute can take.

### Example Domains

| Attribute | Domain |
|-----------|--------|
| Age | Integer (0-150) |
| Name | String (max 50 chars) |
| Department | {'CS', 'IT', 'ECE', 'ME'} |
| Grade | {'A', 'B', 'C', 'D', 'F'} |

### Domain Constraints

```sql
CREATE DOMAIN AgeType AS INT
    CHECK (VALUE >= 0 AND VALUE <= 150);

CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    Name VARCHAR(50),
    Age AgeType  -- Uses defined domain
);
```

---

## Keys in Relational Model

### Types of Keys

```
+--------------------------------------------------+
|                   Super Key                       |
|  +--------------------------------------------+  |
|  |              Candidate Key                 |  |
|  |  +--------------------------------------+  |  |
|  |  |            Primary Key               |  |  |
|  |  +--------------------------------------+  |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
```

### Key Definitions

| Key Type | Definition | Example |
|----------|------------|---------|
| **Super Key** | Set of attributes that uniquely identifies tuples | {StudentID}, {StudentID, Name}, {StudentID, Age} |
| **Candidate Key** | Minimal super key (no proper subset is a super key) | {StudentID}, {Email} |
| **Primary Key** | Chosen candidate key | StudentID |
| **Alternate Key** | Candidate key not chosen as primary | Email |
| **Foreign Key** | Attribute referencing primary key of another table | DeptID in Employee table |
| **Composite Key** | Key with multiple attributes | {StudentID, CourseID} in Enrollment |

### Example

```
Table: EMPLOYEE
+-------+---------+--------+---------+
| EmpID | Email   | Name   | DeptID  |
+-------+---------+--------+---------+
| 1001  | a@x.com | Alice  | 10      |
| 1002  | b@x.com | Bob    | 20      |
+-------+---------+--------+---------+

Super Keys: {EmpID}, {Email}, {EmpID, Email}, {EmpID, Name}, ...
Candidate Keys: {EmpID}, {Email}
Primary Key: EmpID
Alternate Key: Email
Foreign Key: DeptID (references Department.DeptID)
```

---

## Integrity Constraints

### 1. Domain Constraint
- Attribute values must belong to the defined domain
- Example: Age must be a positive integer

### 2. Entity Integrity Constraint
- **Primary key cannot be NULL**
- Ensures every tuple is uniquely identifiable

```sql
CREATE TABLE Student (
    StudentID INT PRIMARY KEY,  -- Cannot be NULL
    Name VARCHAR(50) NOT NULL
);
```

### 3. Referential Integrity Constraint
- **Foreign key must reference an existing primary key OR be NULL**
- Maintains consistency between related tables

```sql
CREATE TABLE Enrollment (
    StudentID INT,
    CourseID INT,
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
);
```

### 4. Key Constraint
- Primary key values must be unique
- No two tuples can have the same primary key

### Referential Integrity Actions

| Action | Description |
|--------|-------------|
| **CASCADE** | Delete/update related rows automatically |
| **SET NULL** | Set foreign key to NULL |
| **SET DEFAULT** | Set foreign key to default value |
| **RESTRICT** | Prevent delete/update if referenced |
| **NO ACTION** | Similar to RESTRICT |

```sql
CREATE TABLE Enrollment (
    StudentID INT,
    CourseID INT,
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
```

---

## NULL Values

**NULL** represents:
- Unknown value
- Missing/inapplicable information
- Not yet assigned value

### NULL Handling in SQL

| Operation | Result with NULL |
|-----------|------------------|
| NULL = NULL | UNKNOWN |
| NULL = 5 | UNKNOWN |
| NULL + 5 | NULL |
| NULL AND TRUE | UNKNOWN |
| NULL OR TRUE | TRUE |
| COUNT(*) | Counts NULLs |
| COUNT(column) | Ignores NULLs |
| SUM, AVG | Ignore NULLs |

### Three-Valued Logic

```
AND    | TRUE    | UNKNOWN | FALSE
-------|---------|---------|-------
TRUE   | TRUE    | UNKNOWN | FALSE
UNKNOWN| UNKNOWN | UNKNOWN | FALSE
FALSE  | FALSE   | FALSE   | FALSE

OR     | TRUE    | UNKNOWN | FALSE
-------|---------|---------|-------
TRUE   | TRUE    | TRUE    | TRUE
UNKNOWN| TRUE    | UNKNOWN | UNKNOWN
FALSE  | TRUE    | UNKNOWN | FALSE

NOT    |
-------|--------
TRUE   | FALSE
UNKNOWN| UNKNOWN
FALSE  | TRUE
```

---

## Relational Schema Diagram

```
+------------------+        +------------------+
|    DEPARTMENT    |        |     EMPLOYEE     |
+------------------+        +------------------+
| DeptID (PK)      |←───────| EmpID (PK)       |
| DeptName         |    FK  | EmpName          |
| Location         |        | Salary           |
+------------------+        | DeptID (FK)      |
                            +------------------+
                                    │
                                    │ FK
                                    ↓
                            +------------------+
                            |    DEPENDENT     |
                            +------------------+
                            | EmpID (PK, FK)   |
                            | DepName (PK)     |
                            | Relationship     |
                            +------------------+
```

---

## Codd's 12 Rules

E.F. Codd defined 12 rules (0-12) for a truly relational database:

| Rule | Name | Description |
|------|------|-------------|
| 0 | Foundation | Must use relational capabilities for management |
| 1 | Information | All data represented as values in tables |
| 2 | Guaranteed Access | Every value accessible by table + key + column |
| 3 | Systematic NULL | NULL handling for missing information |
| 4 | Active Catalog | Database description in relational form (metadata) |
| 5 | Comprehensive Data Sublanguage | At least one language for all operations |
| 6 | View Updating | All theoretically updatable views are updatable |
| 7 | High-Level Operations | Insert, update, delete as set operations |
| 8 | Physical Independence | Physical storage changes don't affect apps |
| 9 | Logical Independence | Logical changes don't affect apps |
| 10 | Integrity Independence | Integrity constraints stored in catalog |
| 11 | Distribution Independence | Distribution doesn't affect applications |
| 12 | Non-Subversion | Low-level access cannot bypass security |

---

## Relation Operations

### Basic Operations

| Operation | Description | Notation |
|-----------|-------------|----------|
| Selection | Filter rows | σ (sigma) |
| Projection | Select columns | π (pi) |
| Union | Combine rows | ∪ |
| Intersection | Common rows | ∩ |
| Difference | Remove rows | - |
| Cartesian Product | All combinations | × |
| Join | Combine related tables | ⋈ |

---

## Example Database Schema

### Company Database

```sql
-- Department Table
CREATE TABLE Department (
    DeptID INT PRIMARY KEY,
    DeptName VARCHAR(50) NOT NULL,
    Location VARCHAR(100)
);

-- Employee Table
CREATE TABLE Employee (
    EmpID INT PRIMARY KEY,
    EmpName VARCHAR(100) NOT NULL,
    Salary DECIMAL(10,2),
    HireDate DATE,
    DeptID INT,
    ManagerID INT,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID),
    FOREIGN KEY (ManagerID) REFERENCES Employee(EmpID)
);

-- Project Table
CREATE TABLE Project (
    ProjID INT PRIMARY KEY,
    ProjName VARCHAR(100),
    Budget DECIMAL(15,2),
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
);

-- Works_On Table (M:N relationship)
CREATE TABLE Works_On (
    EmpID INT,
    ProjID INT,
    Hours DECIMAL(5,2),
    PRIMARY KEY (EmpID, ProjID),
    FOREIGN KEY (EmpID) REFERENCES Employee(EmpID),
    FOREIGN KEY (ProjID) REFERENCES Project(ProjID)
);
```

### Sample Data

```
Department:
+--------+------------+----------+
| DeptID | DeptName   | Location |
+--------+------------+----------+
| 10     | Research   | Boston   |
| 20     | Sales      | Chicago  |
| 30     | HR         | New York |
+--------+------------+----------+

Employee:
+-------+---------+--------+------------+--------+-----------+
| EmpID | EmpName | Salary | HireDate   | DeptID | ManagerID |
+-------+---------+--------+------------+--------+-----------+
| 1001  | Alice   | 75000  | 2020-01-15 | 10     | NULL      |
| 1002  | Bob     | 65000  | 2021-03-20 | 10     | 1001      |
| 1003  | Carol   | 70000  | 2019-07-10 | 20     | NULL      |
+-------+---------+--------+------------+--------+-----------+
```

---

## Key Formulas

### Calculating Number of Keys

For a relation with n attributes:
- **Maximum super keys** = 2ⁿ - 1
- **Maximum candidate keys** = Depends on functional dependencies

### Finding Candidate Keys

Given R(A, B, C, D, E) with FDs:
- F = {A → B, BC → E, ED → A}

Steps:
1. Find attributes not in RHS of any FD (must be in every key): {C, D}
2. Find closure of CD: CD⁺ = {C, D, A, B, E} = all attributes
3. CD is a candidate key

---

## Previous Year Questions

> **UGC-NET 2023**: Which constraint ensures no NULL in primary key?
>
> **Answer**: Entity Integrity Constraint

> **UGC-NET 2022**: The number of tuples in a relation is called:
>
> **Answer**: Cardinality

> **GATE 2021**: Which of the following can have NULL values?
>
> **Answer**: Foreign Key (Primary key cannot be NULL)

> **GATE 2020**: In relational model, each tuple is:
>
> **Answer**: A row in a table

---

*Add your own notes below:*

