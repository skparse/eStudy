---
title: Transactions
lastUpdated: 2024-01-15
---

# Transactions

## Introduction

A **transaction** is a logical unit of work that contains one or more database operations. It represents a single, indivisible unit of work that must be either completely executed or not executed at all.

### Real-World Example: Bank Transfer

```
Transfer $100 from Account A to Account B:

BEGIN TRANSACTION
    1. Read balance of A
    2. Subtract $100 from A
    3. Write new balance to A
    4. Read balance of B
    5. Add $100 to B
    6. Write new balance to B
COMMIT TRANSACTION

All steps must complete, or none at all!
```

---

## ACID Properties

Transactions must satisfy four fundamental properties known as **ACID**.

```
+------------------+
|   A  C  I  D     |
+------------------+
| Atomicity        |  All or nothing
| Consistency      |  Valid state to valid state
| Isolation        |  Concurrent transactions don't interfere
| Durability       |  Changes persist after commit
+------------------+
```

### 1. Atomicity

**Definition**: A transaction is an indivisible unit - either ALL operations complete successfully, or NONE do.

```
Transaction T:
+--------+--------+--------+
| Op1    | Op2    | Op3    |
+--------+--------+--------+
     ↓
  Success: All commit
     OR
  Failure: All rollback (undo)
```

**Implementation**: Through **logging** and **rollback mechanisms**

### 2. Consistency

**Definition**: A transaction transforms the database from one consistent state to another consistent state.

```
Before Transaction:     After Transaction:
  Consistent State   →   Consistent State
  (All constraints       (All constraints
   satisfied)             satisfied)
```

**Example**:
```
Constraint: Total balance in bank must remain constant

Before: A = $500, B = $300, Total = $800
Transfer $100 from A to B
After: A = $400, B = $400, Total = $800 ✓
```

### 3. Isolation

**Definition**: Concurrent transactions execute as if they were serial (one after another).

```
Without Isolation:          With Isolation:
T1: R(A)                    T1: R(A) W(A)
T2:     R(A)                T2:           R(A) W(A)
T1:          W(A)
T2:               W(A)      Each sees consistent data
May cause conflicts!
```

**Implementation**: Through **locking** or **timestamp protocols**

### 4. Durability

**Definition**: Once a transaction commits, its changes persist permanently, even in case of system failure.

```
+----------+     COMMIT     +-----------+
|Transaction| -----------→  | Permanent |
|   Data    |               |  Storage  |
+----------+                +-----------+
                                 |
                    System crash cannot
                    lose committed data
```

**Implementation**: Through **write-ahead logging (WAL)**

---

## Transaction States

### State Transition Diagram

```
                    +------------+
                    |   Active   |
                    +------------+
                          |
              +-----------+-----------+
              |                       |
              ↓                       ↓
       +-----------+           +-----------+
       | Partially |           |  Failed   |
       | Committed |           +-----------+
       +-----------+                 |
              |                      |
              ↓                      ↓
       +-----------+           +-----------+
       | Committed |           |  Aborted  |
       +-----------+           +-----------+
```

### State Descriptions

| State | Description |
|-------|-------------|
| **Active** | Transaction is executing |
| **Partially Committed** | Final operation executed, awaiting commit |
| **Committed** | Successfully completed, changes permanent |
| **Failed** | Error occurred, cannot proceed |
| **Aborted** | Rolled back, database restored to prior state |

---

## Transaction Operations

### Basic Operations

```sql
-- Start a transaction
BEGIN TRANSACTION;
-- OR
START TRANSACTION;

-- Execute operations
UPDATE Account SET Balance = Balance - 100 WHERE AccID = 'A';
UPDATE Account SET Balance = Balance + 100 WHERE AccID = 'B';

-- Commit changes (make permanent)
COMMIT;

-- OR Rollback changes (undo all)
ROLLBACK;
```

### Savepoints

Savepoints allow partial rollback within a transaction.

```sql
BEGIN TRANSACTION;

UPDATE Account SET Balance = Balance - 100 WHERE AccID = 'A';

SAVEPOINT sp1;

UPDATE Account SET Balance = Balance + 100 WHERE AccID = 'B';

-- Something went wrong with B, rollback to savepoint
ROLLBACK TO sp1;

-- Try different operation
UPDATE Account SET Balance = Balance + 100 WHERE AccID = 'C';

COMMIT;
```

---

## Read/Write Operations

### Notation

| Operation | Notation | Description |
|-----------|----------|-------------|
| Read | R(X) or read(X) | Read value of X from database |
| Write | W(X) or write(X) | Write value to X in database |

### Example Transaction

```
Transaction T1: Transfer $100 from A to B

T1:
    read(A)
    A := A - 100
    write(A)
    read(B)
    B := B + 100
    write(B)
```

---

## Concurrent Transactions

### Why Concurrency?

```
Sequential Execution:         Concurrent Execution:
+----+                       +----+----+
| T1 |                       | T1 | T2 |
+----+                       |    |    |
| T2 |                       |    |    |
+----+                       +----+----+

Time: T1 + T2                Time: Max(T1, T2)
(Slower)                     (Faster)
```

### Benefits of Concurrency

| Benefit | Description |
|---------|-------------|
| Increased throughput | More transactions per second |
| Reduced waiting time | Users don't wait for others |
| Better resource utilization | CPU, disk, memory used efficiently |

---

## Problems with Concurrent Execution

### 1. Lost Update Problem

Two transactions update the same data, and one update is lost.

```
Initial: A = 100

T1                          T2
----                        ----
read(A)     A=100
                            read(A)     A=100
A := A - 10
                            A := A + 20
write(A)    A=90
                            write(A)    A=120

Expected: A = 110 (100 - 10 + 20)
Actual: A = 120 (T1's update lost!)
```

### 2. Dirty Read (Temporary Update)

Reading uncommitted data that may be rolled back.

```
Initial: A = 100

T1                          T2
----                        ----
read(A)     A=100
A := A - 10
write(A)    A=90
                            read(A)     A=90  ← Dirty read!
ROLLBACK    A=100
                            Uses A=90 (wrong value)
```

### 3. Unrepeatable Read

Same read returns different values within a transaction.

```
T1                          T2
----                        ----
read(A)     A=100
                            read(A)     A=100
                            A := A + 50
                            write(A)    A=150
                            COMMIT
read(A)     A=150  ← Different value!
```

### 4. Phantom Read

New rows appear or disappear between reads.

```
T1                          T2
----                        ----
SELECT COUNT(*) FROM Emp
WHERE Dept='CS'
Result: 10
                            INSERT INTO Emp(Dept) VALUES('CS')
                            COMMIT
SELECT COUNT(*) FROM Emp
WHERE Dept='CS'
Result: 11  ← Phantom row appeared!
```

### Summary of Problems

| Problem | Description | Solution |
|---------|-------------|----------|
| Lost Update | Update overwritten | Locking |
| Dirty Read | Read uncommitted data | No read uncommitted |
| Unrepeatable Read | Different values on re-read | Read locks |
| Phantom Read | New rows appear/disappear | Range locks |

---

## Schedules

### Definition

A **schedule** is a sequence of operations from multiple transactions that preserves the order of operations within each transaction.

### Example Schedule

```
Transactions:
T1: R(A) W(A) R(B) W(B)
T2: R(A) W(A) R(B) W(B)

Possible Schedule S:
T1: R(A) W(A)           R(B) W(B)
T2:           R(A) W(A)           R(B) W(B)

Order: R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B)
```

### Types of Schedules

```
                    Schedule
                       |
        +--------------+--------------+
        |                             |
     Serial                      Non-Serial
   (One at a time)              (Interleaved)
                                      |
                    +-----------------+-----------------+
                    |                                   |
              Serializable                        Non-Serializable
           (Equivalent to serial)               (May cause anomalies)
```

---

## Serial Schedule

Transactions execute one after another, no interleaving.

```
Serial Schedule S1:           Serial Schedule S2:
T1 then T2                    T2 then T1

T1: R(A) W(A) R(B) W(B)      T2: R(A) W(A) R(B) W(B)
T2:                R(A)...   T1:                R(A)...
```

**Properties**:
- Always produces correct results
- No concurrency (poor performance)
- n! possible serial schedules for n transactions

---

## Serializability

### Definition

A schedule is **serializable** if it is equivalent to some serial schedule.

### Types of Serializability

| Type | Definition |
|------|------------|
| **Conflict Serializable** | Can be transformed to serial by swapping non-conflicting operations |
| **View Serializable** | Same final values and same read-from relationships |

### Conflict Serializability

Two operations **conflict** if:
1. They belong to different transactions
2. They access the same data item
3. At least one is a WRITE

**Conflicting pairs**:
- R1(A) and W2(A) - conflict
- W1(A) and R2(A) - conflict
- W1(A) and W2(A) - conflict
- R1(A) and R2(A) - NO conflict

### Checking Conflict Serializability

**Precedence Graph Method**:

1. Create node for each transaction
2. Add edge Ti → Tj if:
   - Ti executes R(X) before Tj executes W(X)
   - Ti executes W(X) before Tj executes R(X)
   - Ti executes W(X) before Tj executes W(X)
3. If graph is **acyclic** → Conflict Serializable

### Example: Checking Serializability

**Schedule S:**
```
R1(A) W1(A) R2(A) W2(A) R1(B) W1(B) R2(B) W2(B)
```

**Build Precedence Graph:**
```
Conflicts:
- W1(A) before R2(A): T1 → T2
- W1(A) before W2(A): T1 → T2
- W1(B) before R2(B): T1 → T2
- W1(B) before W2(B): T1 → T2

Graph:
T1 → T2

No cycle! Schedule is conflict serializable.
Equivalent to serial schedule: T1, T2
```

### Example: Non-Serializable Schedule

**Schedule S:**
```
R1(A) R2(A) W1(A) W2(A) R1(B) R2(B) W2(B) W1(B)
```

**Build Precedence Graph:**
```
Conflicts:
- R1(A) before W2(A): T1 → T2
- R2(A) before W1(A): T2 → T1
- W1(A) before W2(A): T1 → T2
- R1(B) before W2(B): T1 → T2
- R2(B) before W1(B): T2 → T1
- W2(B) before W1(B): T2 → T1

Graph:
T1 ⟷ T2 (cycle!)

Has cycle! NOT conflict serializable.
```

---

## View Serializability

A schedule S is **view serializable** if there exists a serial schedule S' such that:

1. Same **initial reads**: If Ti reads initial value of X in S, same in S'
2. Same **read-from**: If Ti reads X written by Tj in S, same in S'
3. Same **final writes**: If Ti writes final value of X in S, same in S'

### Relationship

```
+------------------------+
|  View Serializable     |
|  +------------------+  |
|  |    Conflict      |  |
|  |  Serializable    |  |
|  +------------------+  |
+------------------------+

All conflict serializable schedules are view serializable.
NOT all view serializable schedules are conflict serializable.
```

---

## Isolation Levels

SQL defines four isolation levels to balance consistency vs concurrency.

| Level | Dirty Read | Non-Repeatable Read | Phantom Read |
|-------|------------|---------------------|--------------|
| READ UNCOMMITTED | Yes | Yes | Yes |
| READ COMMITTED | No | Yes | Yes |
| REPEATABLE READ | No | No | Yes |
| SERIALIZABLE | No | No | No |

```sql
-- Set isolation level
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
```

---

## Transaction Implementation

### Log-Based Recovery

```
Log Record Format:
<Ti, START>                    -- Transaction started
<Ti, X, old_value, new_value>  -- Before/after values
<Ti, COMMIT>                   -- Transaction committed
<Ti, ABORT>                    -- Transaction aborted

Example Log:
<T1, START>
<T1, A, 100, 90>
<T1, B, 200, 210>
<T1, COMMIT>
```

### Write-Ahead Logging (WAL)

**Rule**: Log record must be written to stable storage BEFORE the corresponding database modification.

```
1. Write log record to disk
2. Then write data to disk
3. Never write data without log!
```

---

## Previous Year Questions

> **UGC-NET 2023**: Which ACID property ensures "all or nothing"?
>
> **Answer**: Atomicity

> **GATE 2022**: A schedule is conflict serializable if:
>
> **Answer**: Its precedence graph is acyclic

> **UGC-NET 2021**: Reading uncommitted data is called:
>
> **Answer**: Dirty Read

> **GATE 2020**: Which isolation level prevents phantom reads?
>
> **Answer**: SERIALIZABLE

---

*Add your own notes below:*

