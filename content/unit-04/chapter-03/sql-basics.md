---
title: SQL Basics
lastUpdated: 2024-01-15
---

# SQL Basics

## Introduction

**SQL (Structured Query Language)** is the standard language for interacting with relational databases. It was developed at IBM in the 1970s based on E.F. Codd's relational model.

### SQL Characteristics
- **Non-procedural**: Specifies WHAT, not HOW
- **Standardized**: ANSI/ISO standards
- **Case-insensitive**: Keywords (SELECT = select)
- **Set-based**: Operations on entire tables

---

## SQL Command Categories

```
+------------------+------------------+------------------+------------------+
|       DDL        |       DML        |       DCL        |       TCL        |
| (Data Definition)| (Data Manipulation| (Data Control)   | (Transaction)    |
+------------------+------------------+------------------+------------------+
| CREATE           | SELECT           | GRANT            | COMMIT           |
| ALTER            | INSERT           | REVOKE           | ROLLBACK         |
| DROP             | UPDATE           |                  | SAVEPOINT        |
| TRUNCATE         | DELETE           |                  | SET TRANSACTION  |
| RENAME           | MERGE            |                  |                  |
+------------------+------------------+------------------+------------------+
```

---

## Data Types

### Common SQL Data Types

| Category | Data Type | Description | Example |
|----------|-----------|-------------|---------|
| Numeric | INT/INTEGER | Whole numbers | 42 |
| | SMALLINT | Small integers | 100 |
| | BIGINT | Large integers | 9999999999 |
| | DECIMAL(p,s) | Fixed precision | 123.45 |
| | FLOAT/REAL | Floating point | 3.14159 |
| Character | CHAR(n) | Fixed length | 'ABC   ' |
| | VARCHAR(n) | Variable length | 'ABC' |
| | TEXT | Large text | Long description |
| Date/Time | DATE | Date only | '2024-01-15' |
| | TIME | Time only | '14:30:00' |
| | DATETIME/TIMESTAMP | Date and time | '2024-01-15 14:30:00' |
| Boolean | BOOLEAN | True/False | TRUE, FALSE |
| Binary | BLOB | Binary data | Images, files |

---

## DDL - Data Definition Language

### CREATE TABLE

```sql
-- Basic syntax
CREATE TABLE table_name (
    column1 datatype [constraints],
    column2 datatype [constraints],
    ...
    [table_constraints]
);

-- Complete example
CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    Age INT CHECK (Age >= 18 AND Age <= 100),
    Department VARCHAR(30) DEFAULT 'Undeclared',
    EnrollDate DATE DEFAULT CURRENT_DATE,
    GPA DECIMAL(3,2)
);
```

### Constraints

| Constraint | Description | Example |
|------------|-------------|---------|
| PRIMARY KEY | Unique identifier, NOT NULL | StudentID INT PRIMARY KEY |
| FOREIGN KEY | References another table | FOREIGN KEY (DeptID) REFERENCES Dept(DeptID) |
| UNIQUE | No duplicate values | Email VARCHAR(100) UNIQUE |
| NOT NULL | Cannot be NULL | Name VARCHAR(50) NOT NULL |
| CHECK | Value condition | CHECK (Age >= 18) |
| DEFAULT | Default value | Status VARCHAR(10) DEFAULT 'Active' |

### Primary Key Variations

```sql
-- Column-level constraint
CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    Name VARCHAR(50)
);

-- Table-level constraint
CREATE TABLE Student (
    StudentID INT,
    Name VARCHAR(50),
    PRIMARY KEY (StudentID)
);

-- Composite primary key
CREATE TABLE Enrollment (
    StudentID INT,
    CourseID INT,
    Grade CHAR(1),
    PRIMARY KEY (StudentID, CourseID)
);
```

### Foreign Key with Actions

```sql
CREATE TABLE Enrollment (
    EnrollID INT PRIMARY KEY,
    StudentID INT,
    CourseID INT,
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
        ON DELETE SET NULL
        ON UPDATE NO ACTION
);
```

### ALTER TABLE

```sql
-- Add column
ALTER TABLE Student ADD PhoneNumber VARCHAR(15);

-- Drop column
ALTER TABLE Student DROP COLUMN PhoneNumber;

-- Modify column datatype
ALTER TABLE Student MODIFY Age SMALLINT;
-- Or in some DBMS:
ALTER TABLE Student ALTER COLUMN Age TYPE SMALLINT;

-- Add constraint
ALTER TABLE Student ADD CONSTRAINT chk_age CHECK (Age >= 18);

-- Drop constraint
ALTER TABLE Student DROP CONSTRAINT chk_age;

-- Rename column
ALTER TABLE Student RENAME COLUMN FirstName TO FName;

-- Rename table
ALTER TABLE Student RENAME TO Students;
```

### DROP TABLE

```sql
-- Delete table and all data
DROP TABLE Student;

-- Delete only if exists (prevents error)
DROP TABLE IF EXISTS Student;

-- Delete with dependencies (CASCADE)
DROP TABLE Student CASCADE;
```

### TRUNCATE TABLE

```sql
-- Remove all rows, keep structure
TRUNCATE TABLE Student;

-- Difference from DELETE:
-- - TRUNCATE is faster (no logging)
-- - TRUNCATE resets auto-increment
-- - TRUNCATE cannot have WHERE clause
-- - TRUNCATE cannot be rolled back (in some DBMS)
```

---

## DML - Data Manipulation Language

### INSERT

```sql
-- Insert single row (all columns)
INSERT INTO Student VALUES (101, 'Alice', 'Smith', 'alice@email.com', 20, 'CS', '2024-01-15', 3.8);

-- Insert with column names (recommended)
INSERT INTO Student (StudentID, FirstName, LastName, Age, Department)
VALUES (102, 'Bob', 'Johnson', 21, 'IT');

-- Insert multiple rows
INSERT INTO Student (StudentID, FirstName, LastName, Age, Department)
VALUES
    (103, 'Carol', 'Williams', 19, 'CS'),
    (104, 'David', 'Brown', 22, 'ECE'),
    (105, 'Eve', 'Davis', 20, 'IT');

-- Insert from SELECT
INSERT INTO ArchivedStudents (StudentID, Name, Department)
SELECT StudentID, CONCAT(FirstName, ' ', LastName), Department
FROM Student
WHERE EnrollDate < '2020-01-01';
```

### SELECT (Basic)

```sql
-- Select all columns
SELECT * FROM Student;

-- Select specific columns
SELECT FirstName, LastName, Department FROM Student;

-- Select with alias
SELECT FirstName AS FName, LastName AS LName FROM Student;

-- Select distinct values
SELECT DISTINCT Department FROM Student;

-- Select with expressions
SELECT FirstName, Age, Age + 5 AS AgeIn5Years FROM Student;
```

### WHERE Clause

```sql
-- Comparison operators
SELECT * FROM Student WHERE Age > 20;
SELECT * FROM Student WHERE Department = 'CS';
SELECT * FROM Student WHERE GPA >= 3.5;

-- Logical operators
SELECT * FROM Student WHERE Age > 20 AND Department = 'CS';
SELECT * FROM Student WHERE Department = 'CS' OR Department = 'IT';
SELECT * FROM Student WHERE NOT Department = 'ECE';

-- BETWEEN
SELECT * FROM Student WHERE Age BETWEEN 19 AND 22;

-- IN
SELECT * FROM Student WHERE Department IN ('CS', 'IT', 'ECE');

-- LIKE (pattern matching)
SELECT * FROM Student WHERE FirstName LIKE 'A%';     -- Starts with A
SELECT * FROM Student WHERE LastName LIKE '%son';   -- Ends with son
SELECT * FROM Student WHERE Email LIKE '%@gmail.%'; -- Contains @gmail.
SELECT * FROM Student WHERE FirstName LIKE '_a%';   -- Second letter is 'a'

-- NULL checks
SELECT * FROM Student WHERE GPA IS NULL;
SELECT * FROM Student WHERE GPA IS NOT NULL;
```

### Pattern Matching Wildcards

| Wildcard | Description | Example |
|----------|-------------|---------|
| % | Zero or more characters | 'A%' matches 'Alice', 'Ann' |
| _ | Exactly one character | 'A_' matches 'Al', 'An' |
| [] | Character set (SQL Server) | '[AB]%' matches 'A...', 'B...' |

### UPDATE

```sql
-- Update single column
UPDATE Student SET GPA = 3.9 WHERE StudentID = 101;

-- Update multiple columns
UPDATE Student
SET Department = 'CSE', GPA = 3.7
WHERE StudentID = 102;

-- Update all rows (dangerous!)
UPDATE Student SET Status = 'Active';

-- Update with expression
UPDATE Student SET Age = Age + 1;

-- Update using subquery
UPDATE Student
SET Department = (SELECT DeptName FROM Department WHERE DeptID = 10)
WHERE StudentID = 101;
```

### DELETE

```sql
-- Delete specific rows
DELETE FROM Student WHERE StudentID = 101;

-- Delete with condition
DELETE FROM Student WHERE GPA < 2.0;

-- Delete all rows (use TRUNCATE instead for performance)
DELETE FROM Student;

-- Delete using subquery
DELETE FROM Enrollment
WHERE StudentID IN (SELECT StudentID FROM Student WHERE Status = 'Inactive');
```

---

## ORDER BY Clause

```sql
-- Ascending order (default)
SELECT * FROM Student ORDER BY LastName;
SELECT * FROM Student ORDER BY Age ASC;

-- Descending order
SELECT * FROM Student ORDER BY GPA DESC;

-- Multiple columns
SELECT * FROM Student ORDER BY Department ASC, GPA DESC;

-- Order by column position
SELECT FirstName, LastName, Age FROM Student ORDER BY 3;  -- Order by Age

-- Order by expression
SELECT FirstName, LastName FROM Student ORDER BY LENGTH(LastName);
```

---

## LIMIT/TOP/FETCH

```sql
-- MySQL/PostgreSQL: LIMIT
SELECT * FROM Student ORDER BY GPA DESC LIMIT 5;
SELECT * FROM Student LIMIT 10 OFFSET 5;  -- Skip first 5

-- SQL Server: TOP
SELECT TOP 5 * FROM Student ORDER BY GPA DESC;
SELECT TOP 10 PERCENT * FROM Student;

-- Standard SQL: FETCH
SELECT * FROM Student
ORDER BY GPA DESC
FETCH FIRST 5 ROWS ONLY;

SELECT * FROM Student
ORDER BY GPA DESC
OFFSET 5 ROWS
FETCH NEXT 10 ROWS ONLY;
```

---

## DCL - Data Control Language

### GRANT

```sql
-- Grant specific privileges
GRANT SELECT ON Student TO user1;
GRANT SELECT, INSERT, UPDATE ON Student TO user1;

-- Grant all privileges
GRANT ALL PRIVILEGES ON Student TO user1;

-- Grant with pass-on ability
GRANT SELECT ON Student TO user1 WITH GRANT OPTION;

-- Grant to role
GRANT SELECT ON Student TO read_only_role;
```

### REVOKE

```sql
-- Revoke specific privileges
REVOKE SELECT ON Student FROM user1;
REVOKE INSERT, UPDATE ON Student FROM user1;

-- Revoke all privileges
REVOKE ALL PRIVILEGES ON Student FROM user1;

-- Revoke grant option
REVOKE GRANT OPTION FOR SELECT ON Student FROM user1;
```

---

## TCL - Transaction Control Language

```sql
-- Start transaction
BEGIN TRANSACTION;
-- or
START TRANSACTION;

-- Commit changes
COMMIT;

-- Rollback changes
ROLLBACK;

-- Savepoint
SAVEPOINT sp1;
-- ... some operations ...
ROLLBACK TO sp1;

-- Release savepoint
RELEASE SAVEPOINT sp1;
```

---

## Operators Summary

### Arithmetic Operators

| Operator | Description |
|----------|-------------|
| + | Addition |
| - | Subtraction |
| * | Multiplication |
| / | Division |
| % | Modulus |

### Comparison Operators

| Operator | Description |
|----------|-------------|
| = | Equal |
| <> or != | Not equal |
| > | Greater than |
| < | Less than |
| >= | Greater than or equal |
| <= | Less than or equal |

### Logical Operators

| Operator | Description |
|----------|-------------|
| AND | Both conditions true |
| OR | Either condition true |
| NOT | Negates condition |
| BETWEEN | Within range |
| IN | Matches any in list |
| LIKE | Pattern matching |
| IS NULL | Is null value |
| EXISTS | Subquery returns rows |

---

## Complete Example: University Database

```sql
-- Create tables
CREATE TABLE Department (
    DeptID INT PRIMARY KEY,
    DeptName VARCHAR(50) NOT NULL,
    Location VARCHAR(100)
);

CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    Age INT CHECK (Age >= 18),
    DeptID INT,
    EnrollDate DATE DEFAULT CURRENT_DATE,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
);

CREATE TABLE Course (
    CourseID INT PRIMARY KEY,
    CourseName VARCHAR(100) NOT NULL,
    Credits INT CHECK (Credits > 0 AND Credits <= 6),
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
);

CREATE TABLE Enrollment (
    StudentID INT,
    CourseID INT,
    Semester VARCHAR(20),
    Grade CHAR(2),
    PRIMARY KEY (StudentID, CourseID, Semester),
    FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
    FOREIGN KEY (CourseID) REFERENCES Course(CourseID)
);

-- Insert data
INSERT INTO Department VALUES
    (1, 'Computer Science', 'Building A'),
    (2, 'Information Technology', 'Building B'),
    (3, 'Electronics', 'Building C');

INSERT INTO Student (StudentID, FirstName, LastName, Email, Age, DeptID)
VALUES
    (101, 'Alice', 'Smith', 'alice@uni.edu', 20, 1),
    (102, 'Bob', 'Johnson', 'bob@uni.edu', 21, 2),
    (103, 'Carol', 'Williams', 'carol@uni.edu', 19, 1);

-- Query examples
SELECT s.FirstName, s.LastName, d.DeptName
FROM Student s
JOIN Department d ON s.DeptID = d.DeptID;

-- Update
UPDATE Student SET Age = Age + 1 WHERE StudentID = 101;

-- Delete
DELETE FROM Enrollment WHERE Grade = 'F';
```

---

## Previous Year Questions

> **UGC-NET 2023**: Which SQL command is used to modify table structure?
>
> **Answer**: ALTER TABLE

> **GATE 2022**: Which constraint ensures no duplicate values?
>
> **Answer**: UNIQUE (and PRIMARY KEY)

> **UGC-NET 2021**: DELETE vs TRUNCATE - which is faster?
>
> **Answer**: TRUNCATE (no transaction logging)

> **GATE 2020**: Which clause is used for pattern matching?
>
> **Answer**: LIKE

---

*Add your own notes below:*

