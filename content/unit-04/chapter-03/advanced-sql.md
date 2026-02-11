---
title: Advanced SQL
lastUpdated: 2024-01-15
---

# Advanced SQL

## Introduction

Advanced SQL covers complex queries including joins, subqueries, aggregate functions, grouping, and set operations that enable powerful data analysis.

---

## Sample Database

### Tables for Examples

```
EMPLOYEE:
+-------+---------+--------+--------+-----------+
| EmpID | EmpName | Salary | DeptID | ManagerID |
+-------+---------+--------+--------+-----------+
| 1     | Alice   | 75000  | 10     | NULL      |
| 2     | Bob     | 65000  | 10     | 1         |
| 3     | Carol   | 70000  | 20     | NULL      |
| 4     | David   | 55000  | 20     | 3         |
| 5     | Eve     | 60000  | 30     | NULL      |
+-------+---------+--------+--------+-----------+

DEPARTMENT:
+--------+------------+----------+
| DeptID | DeptName   | Location |
+--------+------------+----------+
| 10     | Research   | Boston   |
| 20     | Sales      | Chicago  |
| 30     | HR         | New York |
| 40     | Marketing  | Seattle  |
+--------+------------+----------+

PROJECT:
+--------+----------+--------+--------+
| ProjID | ProjName | Budget | DeptID |
+--------+----------+--------+--------+
| P1     | Alpha    | 50000  | 10     |
| P2     | Beta     | 75000  | 20     |
| P3     | Gamma    | 30000  | 10     |
+--------+----------+--------+--------+

WORKS_ON:
+-------+--------+-------+
| EmpID | ProjID | Hours |
+-------+--------+-------+
| 1     | P1     | 20    |
| 1     | P3     | 10    |
| 2     | P1     | 30    |
| 3     | P2     | 25    |
| 4     | P2     | 15    |
+-------+--------+-------+
```

---

## JOIN Operations

### Types of Joins

```
+-------------------------------------------+
|              JOIN Types                    |
+-------------------------------------------+
|                                           |
|  +--------+    +--------+    +--------+   |
|  | INNER  |    | OUTER  |    | CROSS  |   |
|  | JOIN   |    | JOIN   |    | JOIN   |   |
|  +--------+    +--------+    +--------+   |
|                    |                      |
|        +-----------+-----------+          |
|        |           |           |          |
|     +------+   +-------+   +------+       |
|     | LEFT |   | RIGHT |   | FULL |       |
|     +------+   +-------+   +------+       |
+-------------------------------------------+
```

### INNER JOIN

Returns only matching rows from both tables.

```sql
-- Explicit JOIN syntax (recommended)
SELECT e.EmpName, d.DeptName
FROM Employee e
INNER JOIN Department d ON e.DeptID = d.DeptID;

-- Implicit JOIN (using WHERE)
SELECT e.EmpName, d.DeptName
FROM Employee e, Department d
WHERE e.DeptID = d.DeptID;
```

**Result:**
```
+---------+------------+
| EmpName | DeptName   |
+---------+------------+
| Alice   | Research   |
| Bob     | Research   |
| Carol   | Sales      |
| David   | Sales      |
| Eve     | HR         |
+---------+------------+
```

### LEFT OUTER JOIN

Returns all rows from left table, matching rows from right (NULL if no match).

```sql
SELECT e.EmpName, d.DeptName
FROM Employee e
LEFT JOIN Department d ON e.DeptID = d.DeptID;

-- OR: LEFT OUTER JOIN
```

**Visualization:**
```
Employee (LEFT)     Department (RIGHT)
+-------+          +--------+
| EmpID |   →→→    | DeptID |
+-------+          +--------+
All rows from      Only matching
Employee           + NULL for non-matching
```

### RIGHT OUTER JOIN

Returns all rows from right table, matching rows from left (NULL if no match).

```sql
SELECT e.EmpName, d.DeptName
FROM Employee e
RIGHT JOIN Department d ON e.DeptID = d.DeptID;
```

**Result:**
```
+---------+------------+
| EmpName | DeptName   |
+---------+------------+
| Alice   | Research   |
| Bob     | Research   |
| Carol   | Sales      |
| David   | Sales      |
| Eve     | HR         |
| NULL    | Marketing  |  ← No employee in Marketing
+---------+------------+
```

### FULL OUTER JOIN

Returns all rows from both tables (NULL where no match).

```sql
SELECT e.EmpName, d.DeptName
FROM Employee e
FULL OUTER JOIN Department d ON e.DeptID = d.DeptID;

-- MySQL alternative (doesn't support FULL OUTER JOIN):
SELECT e.EmpName, d.DeptName FROM Employee e LEFT JOIN Department d ON e.DeptID = d.DeptID
UNION
SELECT e.EmpName, d.DeptName FROM Employee e RIGHT JOIN Department d ON e.DeptID = d.DeptID;
```

### CROSS JOIN (Cartesian Product)

Returns all possible combinations.

```sql
SELECT e.EmpName, d.DeptName
FROM Employee e
CROSS JOIN Department d;

-- Result: 5 employees × 4 departments = 20 rows
```

### SELF JOIN

Join a table with itself.

```sql
-- Find employees and their managers
SELECT e.EmpName AS Employee, m.EmpName AS Manager
FROM Employee e
LEFT JOIN Employee m ON e.ManagerID = m.EmpID;
```

**Result:**
```
+----------+---------+
| Employee | Manager |
+----------+---------+
| Alice    | NULL    |
| Bob      | Alice   |
| Carol    | NULL    |
| David    | Carol   |
| Eve      | NULL    |
+----------+---------+
```

### Multiple Table Joins

```sql
-- Employee, Department, and Project info
SELECT e.EmpName, d.DeptName, p.ProjName, w.Hours
FROM Employee e
JOIN Department d ON e.DeptID = d.DeptID
JOIN Works_On w ON e.EmpID = w.EmpID
JOIN Project p ON w.ProjID = p.ProjID;
```

---

## Aggregate Functions

### Common Aggregate Functions

| Function | Description | Example |
|----------|-------------|---------|
| COUNT(*) | Count all rows | COUNT(*) |
| COUNT(col) | Count non-NULL values | COUNT(Salary) |
| SUM(col) | Sum of values | SUM(Salary) |
| AVG(col) | Average of values | AVG(Salary) |
| MAX(col) | Maximum value | MAX(Salary) |
| MIN(col) | Minimum value | MIN(Salary) |

### Examples

```sql
-- Count all employees
SELECT COUNT(*) AS TotalEmployees FROM Employee;
-- Result: 5

-- Sum of all salaries
SELECT SUM(Salary) AS TotalPayroll FROM Employee;
-- Result: 325000

-- Average salary
SELECT AVG(Salary) AS AvgSalary FROM Employee;
-- Result: 65000

-- Min and Max salary
SELECT MIN(Salary) AS Lowest, MAX(Salary) AS Highest FROM Employee;
-- Result: 55000, 75000

-- Count with condition
SELECT COUNT(*) AS ResearchCount
FROM Employee
WHERE DeptID = 10;
-- Result: 2
```

### COUNT Variations

```sql
-- COUNT(*) - counts all rows including NULL
SELECT COUNT(*) FROM Employee;  -- 5

-- COUNT(column) - counts non-NULL values
SELECT COUNT(ManagerID) FROM Employee;  -- 3 (2 NULL managers)

-- COUNT(DISTINCT column) - counts unique non-NULL values
SELECT COUNT(DISTINCT DeptID) FROM Employee;  -- 3
```

---

## GROUP BY Clause

Groups rows with same values for aggregate calculations.

### Basic GROUP BY

```sql
-- Count employees per department
SELECT DeptID, COUNT(*) AS EmpCount
FROM Employee
GROUP BY DeptID;
```

**Result:**
```
+--------+----------+
| DeptID | EmpCount |
+--------+----------+
| 10     | 2        |
| 20     | 2        |
| 30     | 1        |
+--------+----------+
```

### GROUP BY with Multiple Columns

```sql
-- Average salary by department and role (if Role existed)
SELECT DeptID, ManagerID, AVG(Salary) AS AvgSalary
FROM Employee
GROUP BY DeptID, ManagerID;
```

### GROUP BY with JOIN

```sql
-- Employee count and total salary per department name
SELECT d.DeptName, COUNT(e.EmpID) AS EmpCount, SUM(e.Salary) AS TotalSalary
FROM Department d
LEFT JOIN Employee e ON d.DeptID = e.DeptID
GROUP BY d.DeptID, d.DeptName;
```

**Result:**
```
+------------+----------+-------------+
| DeptName   | EmpCount | TotalSalary |
+------------+----------+-------------+
| Research   | 2        | 140000      |
| Sales      | 2        | 125000      |
| HR         | 1        | 60000       |
| Marketing  | 0        | NULL        |
+------------+----------+-------------+
```

---

## HAVING Clause

Filters groups (like WHERE but for groups after GROUP BY).

### HAVING vs WHERE

| WHERE | HAVING |
|-------|--------|
| Filters rows | Filters groups |
| Before GROUP BY | After GROUP BY |
| Cannot use aggregates | Can use aggregates |

### Examples

```sql
-- Departments with more than 1 employee
SELECT DeptID, COUNT(*) AS EmpCount
FROM Employee
GROUP BY DeptID
HAVING COUNT(*) > 1;
```

**Result:**
```
+--------+----------+
| DeptID | EmpCount |
+--------+----------+
| 10     | 2        |
| 20     | 2        |
+--------+----------+
```

```sql
-- Departments with average salary > 60000
SELECT DeptID, AVG(Salary) AS AvgSalary
FROM Employee
GROUP BY DeptID
HAVING AVG(Salary) > 60000;
```

### Combined WHERE and HAVING

```sql
-- For employees with salary > 55000,
-- find departments with more than 1 such employee
SELECT DeptID, COUNT(*) AS HighPaidCount
FROM Employee
WHERE Salary > 55000
GROUP BY DeptID
HAVING COUNT(*) > 1;
```

**Query Execution Order:**
```
1. FROM       - Get tables
2. WHERE      - Filter rows
3. GROUP BY   - Group rows
4. HAVING     - Filter groups
5. SELECT     - Choose columns
6. ORDER BY   - Sort results
```

---

## Subqueries

A query nested inside another query.

### Types of Subqueries

```
+--------------------+
|    Subqueries      |
+--------------------+
        |
   +----+----+
   |         |
+-------+ +------------+
| Scalar| | Table      |
| (1x1) | | Subquery   |
+-------+ +------------+
              |
      +-------+-------+
      |               |
+----------+   +----------+
| Correlated|  | Non-     |
|           |  | Correlated|
+----------+   +----------+
```

### Scalar Subquery (Single Value)

```sql
-- Find employees earning more than average
SELECT EmpName, Salary
FROM Employee
WHERE Salary > (SELECT AVG(Salary) FROM Employee);
```

### Single-Row Subquery

```sql
-- Find employee with highest salary
SELECT EmpName, Salary
FROM Employee
WHERE Salary = (SELECT MAX(Salary) FROM Employee);
```

### Multi-Row Subquery with IN

```sql
-- Employees in Research department
SELECT EmpName
FROM Employee
WHERE DeptID IN (SELECT DeptID FROM Department WHERE DeptName = 'Research');

-- Employees working on any project
SELECT EmpName
FROM Employee
WHERE EmpID IN (SELECT DISTINCT EmpID FROM Works_On);
```

### Multi-Row Subquery with ANY/ALL

```sql
-- Salary greater than ANY employee in Dept 20
SELECT EmpName, Salary
FROM Employee
WHERE Salary > ANY (SELECT Salary FROM Employee WHERE DeptID = 20);

-- Salary greater than ALL employees in Dept 20
SELECT EmpName, Salary
FROM Employee
WHERE Salary > ALL (SELECT Salary FROM Employee WHERE DeptID = 20);
```

| Operator | Meaning |
|----------|---------|
| > ANY | Greater than minimum |
| < ANY | Less than maximum |
| > ALL | Greater than maximum |
| < ALL | Less than minimum |

### EXISTS Subquery

```sql
-- Departments that have employees
SELECT DeptName
FROM Department d
WHERE EXISTS (SELECT 1 FROM Employee e WHERE e.DeptID = d.DeptID);

-- Departments with no employees
SELECT DeptName
FROM Department d
WHERE NOT EXISTS (SELECT 1 FROM Employee e WHERE e.DeptID = d.DeptID);
```

### Correlated Subquery

Subquery references outer query (executed once per outer row).

```sql
-- Employees earning more than department average
SELECT EmpName, Salary, DeptID
FROM Employee e1
WHERE Salary > (
    SELECT AVG(Salary)
    FROM Employee e2
    WHERE e2.DeptID = e1.DeptID
);
```

### Subquery in SELECT

```sql
-- Each employee with department employee count
SELECT EmpName, Salary,
    (SELECT COUNT(*) FROM Employee e2 WHERE e2.DeptID = e1.DeptID) AS DeptSize
FROM Employee e1;
```

### Subquery in FROM (Derived Table)

```sql
-- Average of department averages
SELECT AVG(DeptAvg) AS OverallAvg
FROM (
    SELECT DeptID, AVG(Salary) AS DeptAvg
    FROM Employee
    GROUP BY DeptID
) AS DeptAverages;
```

---

## Set Operations

### UNION

Combines results, removes duplicates.

```sql
-- All department locations
SELECT Location FROM Department
UNION
SELECT Location FROM Branch;
```

### UNION ALL

Combines results, keeps duplicates.

```sql
SELECT DeptID FROM Employee
UNION ALL
SELECT DeptID FROM Project;
```

### INTERSECT

Returns common rows.

```sql
-- Employees who are also managers
SELECT EmpID FROM Employee
INTERSECT
SELECT DISTINCT ManagerID FROM Employee WHERE ManagerID IS NOT NULL;
```

### EXCEPT (MINUS in Oracle)

Returns rows in first but not in second.

```sql
-- Employees not working on any project
SELECT EmpID FROM Employee
EXCEPT
SELECT DISTINCT EmpID FROM Works_On;
```

---

## Advanced Query Examples

### Example 1: Top N per Group

```sql
-- Top 2 highest paid per department (using window functions)
SELECT EmpName, Salary, DeptID
FROM (
    SELECT EmpName, Salary, DeptID,
           ROW_NUMBER() OVER (PARTITION BY DeptID ORDER BY Salary DESC) AS rn
    FROM Employee
) ranked
WHERE rn <= 2;

-- Without window functions (correlated subquery)
SELECT e1.EmpName, e1.Salary, e1.DeptID
FROM Employee e1
WHERE (
    SELECT COUNT(*)
    FROM Employee e2
    WHERE e2.DeptID = e1.DeptID AND e2.Salary > e1.Salary
) < 2;
```

### Example 2: Percentage of Total

```sql
-- Each employee's salary as percentage of total
SELECT EmpName, Salary,
       ROUND(Salary * 100.0 / (SELECT SUM(Salary) FROM Employee), 2) AS Percentage
FROM Employee;
```

### Example 3: Running Total

```sql
-- Running total of salaries
SELECT EmpName, Salary,
       SUM(Salary) OVER (ORDER BY EmpID) AS RunningTotal
FROM Employee;
```

### Example 4: Division-like Query

```sql
-- Employees working on ALL projects in department 10
SELECT e.EmpName
FROM Employee e
WHERE NOT EXISTS (
    SELECT p.ProjID
    FROM Project p
    WHERE p.DeptID = 10
    AND NOT EXISTS (
        SELECT w.ProjID
        FROM Works_On w
        WHERE w.EmpID = e.EmpID AND w.ProjID = p.ProjID
    )
);
```

---

## Query Optimization Tips

| Tip | Description |
|-----|-------------|
| Use indexes | On columns in WHERE, JOIN |
| Avoid SELECT * | Select only needed columns |
| Use EXISTS vs IN | EXISTS is often faster for large sets |
| Limit subqueries | Use JOINs when possible |
| Use EXPLAIN | Analyze query execution plan |

---

## Previous Year Questions

> **UGC-NET 2023**: Which JOIN returns all rows from both tables?
>
> **Answer**: FULL OUTER JOIN

> **GATE 2022**: HAVING clause is used to:
>
> **Answer**: Filter groups after GROUP BY

> **UGC-NET 2021**: Correlated subquery executes:
>
> **Answer**: Once for each row of outer query

> **GATE 2020**: COUNT(*) vs COUNT(column):
>
> **Answer**: COUNT(*) counts all rows including NULL; COUNT(col) counts non-NULL

---

*Add your own notes below:*

