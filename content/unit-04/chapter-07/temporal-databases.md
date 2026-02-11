---
title: Temporal Databases
lastUpdated: 2024-01-15
---

# Temporal Databases

## Introduction to Temporal Data

A **temporal database** stores data relating to time instances and provides temporal data types and supports the storage and querying of time-varying information.

### Why Temporal Databases?

Traditional databases capture only the current state of data. Temporal databases maintain:
- **Historical data**: Past states of information
- **Current data**: Present state
- **Future data**: Planned or scheduled states

```
Traditional Database:
+------------+--------+--------+
| Employee   | Salary | Dept   |
+------------+--------+--------+
| John       | 75000  | Sales  |  <- Only current value
+------------+--------+--------+

Temporal Database:
+------------+--------+--------+-------------+-------------+
| Employee   | Salary | Dept   | Valid_From  | Valid_To    |
+------------+--------+--------+-------------+-------------+
| John       | 50000  | IT     | 2020-01-01  | 2021-06-30  |
| John       | 60000  | IT     | 2021-07-01  | 2022-12-31  |
| John       | 75000  | Sales  | 2023-01-01  | 9999-12-31  |
+------------+--------+--------+-------------+-------------+
```

---

## Types of Time in Temporal Databases

### Valid Time

**Valid Time** is the time period during which a fact is true in the real world.

```
Example: Employee Salary History

John's salary was $50,000 from Jan 2020 to Jun 2021 (Valid Time)
This is when the salary was actually in effect in reality.
```

### Transaction Time

**Transaction Time** is the time when a fact is stored in the database.

```
Example: Recording Salary Change

On July 15, 2021, the HR system recorded John's new salary.
The record was inserted at 2021-07-15 10:30:00 (Transaction Time)
```

### Bitemporal Time

**Bitemporal** databases track both valid time and transaction time simultaneously.

```
+----------+--------+-------------+-------------+-------------+-------------+
| Employee | Salary | Valid_From  | Valid_To    | Trans_From  | Trans_To    |
+----------+--------+-------------+-------------+-------------+-------------+
| John     | 50000  | 2020-01-01  | 9999-12-31  | 2020-01-01  | 2021-07-15  |
| John     | 50000  | 2020-01-01  | 2021-06-30  | 2021-07-15  | 9999-12-31  |
| John     | 60000  | 2021-07-01  | 9999-12-31  | 2021-07-15  | 9999-12-31  |
+----------+--------+-------------+-------------+-------------+-------------+

Interpretation:
- Row 1: Original belief (salary $50K, no end date known)
- Row 2: Corrected original record (now we know it ended Jun 2021)
- Row 3: New salary effective Jul 2021
```

---

## Temporal Database Models

### Time Dimensions Comparison

| Model | Valid Time | Transaction Time | Use Case |
|-------|------------|------------------|----------|
| **Snapshot** | No | No | Current state only |
| **Valid-Time** | Yes | No | Historical facts |
| **Transaction-Time** | No | Yes | Audit trail |
| **Bitemporal** | Yes | Yes | Complete history |

### Temporal Taxonomy

```
                    Temporal Databases
                           |
         +----------------+----------------+
         |                                 |
    Single-Time                      Bitemporal
         |
    +----+----+
    |         |
 Valid-    Transaction-
 Time       Time
```

---

## Temporal Data Representation

### Tuple Timestamping

Each tuple has associated time attributes.

```sql
-- Valid-time table
CREATE TABLE Employee_Salary (
    emp_id INT,
    salary DECIMAL(10,2),
    valid_from DATE,
    valid_to DATE,
    PRIMARY KEY (emp_id, valid_from)
);

-- Insert temporal data
INSERT INTO Employee_Salary VALUES
(101, 50000, '2020-01-01', '2021-06-30'),
(101, 60000, '2021-07-01', '2022-12-31'),
(101, 75000, '2023-01-01', '9999-12-31');
```

### Attribute Timestamping

Individual attributes have time stamps.

```
Employee: John
  Salary: [50000, 2020-01-01, 2021-06-30]
          [60000, 2021-07-01, 2022-12-31]
          [75000, 2023-01-01, 9999-12-31]
  Department: [IT, 2020-01-01, 2022-12-31]
              [Sales, 2023-01-01, 9999-12-31]
```

---

## Temporal Query Language (TSQL2)

### Temporal SQL Extensions

```sql
-- Standard SQL (current state)
SELECT * FROM Employee WHERE salary > 60000;

-- Temporal SQL (at specific time)
SELECT * FROM Employee
FOR SYSTEM_TIME AS OF '2021-06-15'
WHERE emp_id = 101;

-- Temporal SQL (time range)
SELECT * FROM Employee
FOR SYSTEM_TIME FROM '2020-01-01' TO '2022-12-31'
WHERE emp_id = 101;

-- Temporal SQL (all history)
SELECT * FROM Employee
FOR SYSTEM_TIME ALL
WHERE emp_id = 101;
```

### Allen's Temporal Interval Relations

```
Relation          Diagram                    Example
--------          -------                    -------
A BEFORE B        A: |-----|                 Meeting before Lunch
                  B:           |-----|

A MEETS B         A: |-----|                 Shift 1 meets Shift 2
                  B:        |-----|

A OVERLAPS B      A: |-----|                 Projects overlap
                  B:     |-----|

A DURING B        A:    |--|                 Break during Work
                  B: |--------|

A STARTS B        A: |--|                    Task starts Event
                  B: |--------|

A FINISHES B      A:       |--|              Cleanup finishes Event
                  B: |--------|

A EQUALS B        A: |-----|                 Same period
                  B: |-----|
```

---

## SQL:2011 Temporal Support

### System-Versioned Temporal Tables

```sql
-- Create temporal table (SQL Server)
CREATE TABLE Employee (
    emp_id INT PRIMARY KEY,
    name VARCHAR(100),
    salary DECIMAL(10,2),
    department VARCHAR(50),
    valid_from DATETIME2 GENERATED ALWAYS AS ROW START,
    valid_to DATETIME2 GENERATED ALWAYS AS ROW END,
    PERIOD FOR SYSTEM_TIME (valid_from, valid_to)
)
WITH (SYSTEM_VERSIONING = ON (HISTORY_TABLE = dbo.Employee_History));
```

### Temporal Queries in SQL:2011

```sql
-- Current data
SELECT * FROM Employee;

-- Data at specific point in time
SELECT * FROM Employee
FOR SYSTEM_TIME AS OF '2022-06-15 12:00:00';

-- Data during a period
SELECT * FROM Employee
FOR SYSTEM_TIME BETWEEN '2022-01-01' AND '2022-12-31';

-- All historical data
SELECT * FROM Employee
FOR SYSTEM_TIME ALL;
```

---

## Temporal Operations

### Temporal Insert

```sql
-- Insert with valid time
INSERT INTO Project_Assignment (emp_id, project_id, valid_from, valid_to)
VALUES (101, 'P001', '2023-01-01', '2023-06-30');
```

### Temporal Update

```sql
-- Update valid time (end previous, start new)
UPDATE Employee_Salary
SET valid_to = '2023-06-30'
WHERE emp_id = 101 AND valid_to = '9999-12-31';

INSERT INTO Employee_Salary (emp_id, salary, valid_from, valid_to)
VALUES (101, 80000, '2023-07-01', '9999-12-31');
```

### Temporal Delete

```sql
-- Logical delete (set end date)
UPDATE Employee_Salary
SET valid_to = CURRENT_DATE
WHERE emp_id = 101 AND valid_to = '9999-12-31';
```

### Sequenced Operations

```sql
-- Find overlapping periods
SELECT e1.emp_id, e1.project_id, e2.project_id
FROM Project_Assignment e1
JOIN Project_Assignment e2 ON e1.emp_id = e2.emp_id
WHERE e1.project_id < e2.project_id
AND e1.valid_from < e2.valid_to
AND e1.valid_to > e2.valid_from;
```

---

## Temporal Coalescing

**Coalescing** merges adjacent or overlapping tuples with same attribute values.

```
Before Coalescing:
+--------+--------+-------------+-------------+
| emp_id | salary | valid_from  | valid_to    |
+--------+--------+-------------+-------------+
| 101    | 50000  | 2020-01-01  | 2020-06-30  |
| 101    | 50000  | 2020-07-01  | 2020-12-31  |
| 101    | 60000  | 2021-01-01  | 2021-12-31  |
+--------+--------+-------------+-------------+

After Coalescing:
+--------+--------+-------------+-------------+
| emp_id | salary | valid_from  | valid_to    |
+--------+--------+-------------+-------------+
| 101    | 50000  | 2020-01-01  | 2020-12-31  |
| 101    | 60000  | 2021-01-01  | 2021-12-31  |
+--------+--------+-------------+-------------+
```

---

## Temporal Database Applications

### Use Cases

```
+------------------------------------------+
|       Temporal Database Applications     |
+------------------------------------------+
| - Financial systems (account history)    |
| - Medical records (patient history)      |
| - Legal systems (contract versions)      |
| - HR systems (employment history)        |
| - Insurance (policy changes)             |
| - Inventory tracking                     |
| - Version control systems                |
| - Audit and compliance                   |
+------------------------------------------+
```

### Example: Insurance Policy History

```sql
CREATE TABLE Policy_Coverage (
    policy_id VARCHAR(20),
    coverage_amount DECIMAL(12,2),
    premium DECIMAL(10,2),
    valid_from DATE,
    valid_to DATE,
    trans_from TIMESTAMP,
    trans_to TIMESTAMP,
    PRIMARY KEY (policy_id, valid_from, trans_from)
);

-- Query: What was the coverage on a specific date?
SELECT coverage_amount, premium
FROM Policy_Coverage
WHERE policy_id = 'POL-12345'
AND '2023-06-15' BETWEEN valid_from AND valid_to
AND trans_to = '9999-12-31 23:59:59';
```

---

## Temporal Indexing

### Index Structures for Temporal Data

| Index Type | Description | Best For |
|------------|-------------|----------|
| **B+-tree on time** | Standard B+-tree on time columns | Point queries |
| **R-tree** | Spatial index for intervals | Range queries |
| **RI-tree** | Relational interval tree | Overlapping queries |
| **MAP21** | Multi-version access | Transaction time |

### Interval Index

```
Time Axis: |-----|-----|-----|-----|-----|-----|
           0     1     2     3     4     5     6

Interval [1,4]:     |-----------|
Interval [2,5]:         |-----------|
Interval [0,2]:  |-------|

Query: Find all intervals containing time 3
Result: [1,4] and [2,5]
```

---

## Temporal Integrity Constraints

### Primary Key Constraints

```sql
-- Temporal primary key: No two tuples with same key
-- can have overlapping valid times
CREATE TABLE Employee_Salary (
    emp_id INT,
    salary DECIMAL(10,2),
    valid_from DATE,
    valid_to DATE,
    -- Constraint: No overlapping periods for same employee
    CONSTRAINT no_overlap EXCLUDE USING gist (
        emp_id WITH =,
        daterange(valid_from, valid_to, '[)') WITH &&
    )
);
```

### Referential Integrity

```sql
-- Temporal foreign key: Referenced data must exist
-- during referencing data's valid time
-- Example: Assignment must be within employee's tenure

-- Check: Project assignment dates within employment dates
SELECT a.*
FROM Project_Assignment a
JOIN Employee e ON a.emp_id = e.emp_id
WHERE a.valid_from >= e.hire_date
AND a.valid_to <= COALESCE(e.termination_date, '9999-12-31');
```

---

## Comparison: Temporal vs Non-Temporal

| Aspect | Non-Temporal | Temporal |
|--------|--------------|----------|
| **Data Model** | Current state | Time-varying state |
| **History** | Lost on update | Preserved |
| **Query** | Single result | Time-aware results |
| **Storage** | Minimal | Higher |
| **Complexity** | Simple | Complex |
| **Audit Trail** | Separate system | Built-in |

---

## Temporal Database Systems

| System | Temporal Support |
|--------|------------------|
| **Oracle** | Flashback, Workspace Manager |
| **SQL Server** | System-Versioned Tables |
| **PostgreSQL** | Temporal Tables extension |
| **IBM DB2** | Time Travel Query |
| **MySQL** | Limited (manual implementation) |
| **TimeDB** | Native temporal DBMS |

---

## Previous Year Questions

> **UGC-NET 2023**: In a temporal database, Valid Time refers to:
>
> **Answer**: The time period during which a fact is true in the real world

> **UGC-NET 2022**: A bitemporal database maintains:
>
> **Answer**: Both valid time and transaction time

> **GATE 2021**: Which of the following is NOT a temporal relation according to Allen?
>
> **Answer**: PARALLEL (correct ones: BEFORE, MEETS, OVERLAPS, DURING, etc.)

> **UGC-NET 2020**: Transaction time in temporal databases represents:
>
> **Answer**: The time when data was stored in the database

---

## Key Points to Remember

1. **Valid Time** = when fact is true in reality
2. **Transaction Time** = when fact is stored in database
3. **Bitemporal** = combines both valid and transaction time
4. **Coalescing** merges adjacent temporal tuples
5. **Allen's Relations** define 13 interval relationships
6. **SQL:2011** introduced standard temporal table support
7. **System-versioned** tables automatically track history

---

*Add your own notes below:*

