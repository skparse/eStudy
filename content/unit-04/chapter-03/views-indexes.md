---
title: Views and Indexes
lastUpdated: 2024-01-15
---

# Views and Indexes

## Introduction

**Views** and **Indexes** are essential database objects that improve usability, security, and performance of database operations.

---

## Views

### What is a View?

A **view** is a virtual table based on the result of a SELECT query. It does not store data physically but provides a way to look at data from one or more tables.

```
+------------------+          +------------------+
|  Base Table(s)   |   →→→    |      VIEW        |
|  (Physical)      |          |    (Virtual)     |
+------------------+          +------------------+
    Actual Data               Query Definition
```

### Creating Views

```sql
-- Basic view syntax
CREATE VIEW view_name AS
SELECT column1, column2, ...
FROM table_name
WHERE condition;

-- Example: View of CS department students
CREATE VIEW CS_Students AS
SELECT StudentID, FirstName, LastName, GPA
FROM Student
WHERE Department = 'CS';

-- View with JOIN
CREATE VIEW StudentCourseView AS
SELECT s.StudentID, s.FirstName, c.CourseName, e.Grade
FROM Student s
JOIN Enrollment e ON s.StudentID = e.StudentID
JOIN Course c ON e.CourseID = c.CourseID;

-- View with aggregate
CREATE VIEW DeptSummary AS
SELECT DeptID, COUNT(*) AS EmpCount, AVG(Salary) AS AvgSalary
FROM Employee
GROUP BY DeptID;
```

### Using Views

```sql
-- Query a view like a table
SELECT * FROM CS_Students WHERE GPA > 3.5;

-- Join views with tables
SELECT v.FirstName, d.DeptName
FROM CS_Students v
JOIN Department d ON v.DeptID = d.DeptID;
```

### Types of Views

| Type | Description | Updatable? |
|------|-------------|------------|
| Simple View | Based on single table, no aggregates | Yes |
| Complex View | Multiple tables, aggregates, GROUP BY | Usually No |
| Materialized View | Physically stores result | Yes (manual refresh) |

### Updatable Views

A view is updatable if:
- Based on a **single table**
- Contains all **NOT NULL columns** of base table
- No **aggregate functions** (SUM, AVG, COUNT, etc.)
- No **GROUP BY** or **HAVING**
- No **DISTINCT**
- No **subqueries** in SELECT

```sql
-- Updatable view
CREATE VIEW ActiveEmployees AS
SELECT EmpID, EmpName, Salary, DeptID
FROM Employee
WHERE Status = 'Active';

-- Can INSERT, UPDATE, DELETE
INSERT INTO ActiveEmployees (EmpID, EmpName, Salary, DeptID)
VALUES (100, 'New Employee', 50000, 10);

UPDATE ActiveEmployees SET Salary = 55000 WHERE EmpID = 100;

DELETE FROM ActiveEmployees WHERE EmpID = 100;
```

### WITH CHECK OPTION

Ensures INSERT/UPDATE through view satisfy the view's WHERE condition.

```sql
CREATE VIEW HighSalaryEmp AS
SELECT EmpID, EmpName, Salary
FROM Employee
WHERE Salary > 60000
WITH CHECK OPTION;

-- This will FAIL (salary < 60000)
INSERT INTO HighSalaryEmp VALUES (101, 'Test', 50000);
-- Error: CHECK OPTION violation

-- This will SUCCEED
INSERT INTO HighSalaryEmp VALUES (101, 'Test', 70000);
```

### Modifying and Dropping Views

```sql
-- Modify view (replace)
CREATE OR REPLACE VIEW CS_Students AS
SELECT StudentID, FirstName, LastName, GPA, Email
FROM Student
WHERE Department = 'CS';

-- Drop view
DROP VIEW CS_Students;

-- Drop if exists
DROP VIEW IF EXISTS CS_Students;
```

### View Benefits

| Benefit | Description |
|---------|-------------|
| **Security** | Hide sensitive columns from users |
| **Simplicity** | Simplify complex queries |
| **Logical Independence** | Change base tables without affecting applications |
| **Data Abstraction** | Present data in different formats |
| **Computed Columns** | Show derived data |

### View Limitations

| Limitation | Description |
|------------|-------------|
| Performance | View queries execute every time |
| Update restrictions | Complex views are not updatable |
| No indexes | Cannot create indexes on regular views |
| Schema dependency | Drops if base table is dropped |

---

## Materialized Views

### What is a Materialized View?

A **materialized view** stores query results physically, unlike regular views that are computed on each access.

```sql
-- Create materialized view (Oracle syntax)
CREATE MATERIALIZED VIEW MV_DeptSummary
BUILD IMMEDIATE
REFRESH COMPLETE ON DEMAND
AS
SELECT DeptID, COUNT(*) AS EmpCount, SUM(Salary) AS TotalSalary
FROM Employee
GROUP BY DeptID;

-- PostgreSQL syntax
CREATE MATERIALIZED VIEW MV_DeptSummary AS
SELECT DeptID, COUNT(*) AS EmpCount, SUM(Salary) AS TotalSalary
FROM Employee
GROUP BY DeptID;

-- Refresh materialized view
REFRESH MATERIALIZED VIEW MV_DeptSummary;
```

### Regular View vs Materialized View

| Aspect | Regular View | Materialized View |
|--------|--------------|-------------------|
| Storage | No (virtual) | Yes (physical) |
| Query Performance | Slow (computed each time) | Fast (pre-computed) |
| Data Freshness | Always current | May be stale |
| Storage Space | None | Required |
| Can be indexed | No | Yes |
| Maintenance | None | Refresh needed |

---

## Indexes

### What is an Index?

An **index** is a data structure that improves the speed of data retrieval operations at the cost of additional storage and write overhead.

```
Without Index:              With Index:
+----------------+          +----------------+
|    Full Table  |          |   Index        |
|      Scan      |          | +------------+ |
|    O(n)        |          | | Key | Ptr  | |
+----------------+          | +------------+ |
                            |      ↓         |
                            | Direct Access  |
                            |    O(log n)    |
                            +----------------+
```

### Creating Indexes

```sql
-- Basic index
CREATE INDEX idx_lastname ON Student(LastName);

-- Unique index
CREATE UNIQUE INDEX idx_email ON Student(Email);

-- Composite index (multiple columns)
CREATE INDEX idx_dept_salary ON Employee(DeptID, Salary);

-- Index with specific order
CREATE INDEX idx_salary_desc ON Employee(Salary DESC);
```

### Index Types

#### 1. B-Tree Index (Default)

Most common index type, suitable for:
- Equality comparisons (=)
- Range queries (<, >, BETWEEN)
- Sorting (ORDER BY)

```
                    [50]
                   /    \
              [25]        [75]
             /    \      /    \
          [10]  [30]  [60]   [90]
            ↓     ↓     ↓      ↓
          Data  Data  Data   Data
```

```sql
-- B-Tree is default
CREATE INDEX idx_age ON Student(Age);

-- Efficient for:
SELECT * FROM Student WHERE Age = 20;      -- Equality
SELECT * FROM Student WHERE Age > 18;      -- Range
SELECT * FROM Student ORDER BY Age;        -- Sorting
```

#### 2. Hash Index

Best for exact equality comparisons.

```
Hash Function: key → bucket

  Key     Hash    Bucket
  101  →   1   →  [101, data]
  205  →   3   →  [205, data]
  150  →   1   →  [150, data]
```

```sql
-- Create hash index (PostgreSQL)
CREATE INDEX idx_empid_hash ON Employee USING HASH (EmpID);

-- Efficient for:
SELECT * FROM Employee WHERE EmpID = 101;  -- Equality only

-- NOT efficient for:
SELECT * FROM Employee WHERE EmpID > 100;  -- Range queries
```

#### 3. Bitmap Index

Efficient for columns with low cardinality (few distinct values).

```
Gender column values: M, F

Bitmap for 'M':  1 0 1 1 0 1 0
Bitmap for 'F':  0 1 0 0 1 0 1
Row numbers:     1 2 3 4 5 6 7
```

```sql
-- Create bitmap index (Oracle)
CREATE BITMAP INDEX idx_gender ON Employee(Gender);

-- Efficient for:
-- - Columns with few distinct values
-- - Complex WHERE with AND, OR
-- - Data warehousing (read-heavy)
```

#### 4. Clustered vs Non-Clustered Index

| Feature | Clustered Index | Non-Clustered Index |
|---------|-----------------|---------------------|
| Data Order | Physically reorders data | Separate structure |
| Number per table | Only 1 | Multiple |
| Speed | Faster for range queries | Extra lookup needed |
| Storage | Table data itself | Additional storage |

```sql
-- Clustered index (SQL Server)
CREATE CLUSTERED INDEX idx_student_id ON Student(StudentID);

-- Non-clustered index
CREATE NONCLUSTERED INDEX idx_name ON Student(LastName);
```

```
Clustered Index:            Non-Clustered Index:
+------------------+        +------------+     +------------------+
| Sorted by Key    |        | Index      |     | Table (unsorted) |
| StudentID | Data |        | Key | Ptr  | →→→ | Data             |
+------------------+        +------------+     +------------------+
Data stored in              Index stores       Data stored
key order                   pointers           separately
```

### Composite Index

Index on multiple columns.

```sql
CREATE INDEX idx_dept_salary ON Employee(DeptID, Salary);
```

**Leftmost Prefix Rule**: Index is used for queries on:
- (DeptID) - Yes
- (DeptID, Salary) - Yes
- (Salary) alone - No (leftmost column missing)

```sql
-- Uses idx_dept_salary
SELECT * FROM Employee WHERE DeptID = 10;
SELECT * FROM Employee WHERE DeptID = 10 AND Salary > 50000;
SELECT * FROM Employee WHERE DeptID = 10 ORDER BY Salary;

-- Does NOT use idx_dept_salary
SELECT * FROM Employee WHERE Salary > 50000;
```

### Index Management

```sql
-- View existing indexes
SHOW INDEX FROM Employee;  -- MySQL
\d Employee               -- PostgreSQL

-- Drop index
DROP INDEX idx_lastname ON Student;  -- MySQL
DROP INDEX idx_lastname;             -- PostgreSQL

-- Rebuild index
ALTER INDEX idx_lastname REBUILD;    -- SQL Server

-- Disable/Enable index
ALTER INDEX idx_lastname ON Student DISABLE;  -- SQL Server
ALTER INDEX idx_lastname ON Student REBUILD;
```

### When to Use Indexes

**Good Candidates:**
| Scenario | Example |
|----------|---------|
| Primary keys | Always indexed automatically |
| Foreign keys | For JOIN performance |
| Frequently searched columns | WHERE clause columns |
| ORDER BY columns | Sorting operations |
| Unique constraints | UNIQUE columns |

**Avoid Indexes On:**
| Scenario | Reason |
|----------|--------|
| Small tables | Full scan is faster |
| Frequently updated columns | Index maintenance overhead |
| Low selectivity columns | Boolean, Gender (use bitmap) |
| Columns rarely in WHERE | Index is not used |

### Index Performance Impact

```
+----------------+------------------+------------------+
|   Operation    |   Without Index  |   With Index     |
+----------------+------------------+------------------+
| SELECT         |   O(n) - slow    |  O(log n) - fast |
| INSERT         |   O(1) - fast    |  O(log n) - slow |
| UPDATE         |   O(n)           |  O(log n)        |
| DELETE         |   O(n)           |  O(log n)        |
+----------------+------------------+------------------+
```

---

## Index Structures in Detail

### B+ Tree Structure

Most databases use B+ trees (variation of B-tree).

```
                         [Root: 50]
                        /          \
               [30]                    [70, 90]
              /    \                  /    |    \
    [10,20]  [30,40]           [50,60] [70,80] [90,100]
       ↓        ↓                 ↓       ↓        ↓
    Leaf nodes contain actual data pointers
    Linked list connects all leaf nodes →→→→→→→→→
```

**Properties:**
- All data pointers in leaf nodes
- Leaf nodes linked for range queries
- Balanced tree (equal depth)
- High fanout (many keys per node)

### Index Scan Types

| Scan Type | Description | When Used |
|-----------|-------------|-----------|
| Index Scan | Traverse index to find rows | Range queries |
| Index Only Scan | Data from index, no table access | Covering index |
| Bitmap Index Scan | Build bitmap, then access table | Multiple conditions |
| Full Table Scan | Read entire table | Small table, no index |

---

## Query Optimization with Indexes

### EXPLAIN Statement

```sql
-- MySQL
EXPLAIN SELECT * FROM Employee WHERE DeptID = 10;

-- PostgreSQL
EXPLAIN ANALYZE SELECT * FROM Employee WHERE DeptID = 10;

-- Output shows:
-- - Scan type (Index Scan, Seq Scan)
-- - Index used
-- - Estimated rows
-- - Cost
```

### Covering Index

Index contains all columns needed for query (no table access).

```sql
-- Create covering index
CREATE INDEX idx_covering ON Employee(DeptID, EmpName, Salary);

-- This query uses index only (no table access)
SELECT EmpName, Salary FROM Employee WHERE DeptID = 10;
```

### Index Hints

```sql
-- MySQL: Force specific index
SELECT * FROM Employee USE INDEX (idx_dept) WHERE DeptID = 10;

-- MySQL: Ignore index
SELECT * FROM Employee IGNORE INDEX (idx_dept) WHERE DeptID = 10;

-- SQL Server
SELECT * FROM Employee WITH (INDEX(idx_dept)) WHERE DeptID = 10;
```

---

## Best Practices Summary

### View Best Practices

| Practice | Description |
|----------|-------------|
| Use meaningful names | v_CustomerOrders |
| Keep views simple | Avoid too many joins |
| Document purpose | Add comments |
| Consider security | Use for column-level security |
| Avoid nested views | Can hurt performance |

### Index Best Practices

| Practice | Description |
|----------|-------------|
| Index foreign keys | Improves JOIN performance |
| Use composite wisely | Order columns by selectivity |
| Monitor usage | Remove unused indexes |
| Regular maintenance | Rebuild fragmented indexes |
| Test with real data | Indexes behave differently at scale |

---

## Previous Year Questions

> **UGC-NET 2023**: Which view is physically stored?
>
> **Answer**: Materialized View

> **GATE 2022**: B-Tree index is best for:
>
> **Answer**: Range queries and equality comparisons

> **UGC-NET 2021**: Maximum clustered indexes per table:
>
> **Answer**: 1 (data can only be physically ordered one way)

> **GATE 2020**: WITH CHECK OPTION in views:
>
> **Answer**: Ensures updates through view satisfy view's WHERE condition

---

*Add your own notes below:*

