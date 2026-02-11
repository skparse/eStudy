---
title: Concurrency Control
lastUpdated: 2024-01-15
---

# Concurrency Control

## Introduction

**Concurrency Control** manages simultaneous execution of transactions while maintaining database consistency and ensuring serializability.

### Goals
- Maximize concurrent execution
- Preserve database consistency
- Ensure serializability
- Avoid anomalies (lost update, dirty read, etc.)

---

## Concurrency Control Techniques

```
+------------------------------------+
|    Concurrency Control Methods     |
+------------------------------------+
           |
    +------+------+
    |             |
+--------+   +-----------+
| Lock   |   | Non-Lock  |
| Based  |   | Based     |
+--------+   +-----------+
    |             |
+---+---+    +----+----+
|       |    |         |
2PL   MGL   TSO    Optimistic
```

---

## Lock-Based Protocols

### Types of Locks

| Lock Type | Notation | Allows |
|-----------|----------|--------|
| **Shared Lock (S)** | lock-S(X) | Read only |
| **Exclusive Lock (X)** | lock-X(X) | Read and Write |

### Lock Compatibility Matrix

```
+------------+--------+--------+
|            | S Lock | X Lock |
+------------+--------+--------+
| S Lock     |   Yes  |   No   |
+------------+--------+--------+
| X Lock     |   No   |   No   |
+------------+--------+--------+

Multiple transactions can hold S lock on same item.
Only one transaction can hold X lock.
```

### Basic Locking Rules

1. Transaction must acquire **S-lock** before reading
2. Transaction must acquire **X-lock** before writing
3. Transaction must **release** locks when done
4. Transaction cannot acquire conflicting lock held by another

### Lock Operations

```
T1:
    lock-S(A)           -- Acquire shared lock on A
    read(A)
    unlock(A)           -- Release lock
    lock-X(B)           -- Acquire exclusive lock on B
    read(B)
    B := B + A
    write(B)
    unlock(B)
```

---

## Two-Phase Locking (2PL)

### Definition

A transaction follows **2PL** if all lock operations precede all unlock operations.

```
        Growing Phase      |     Shrinking Phase
                          |
Locks    ↗               |            ↘
         /                |             \
        /                 |              \
       /                  |               \
      +-------------------+----------------→ Time

    Only acquire locks    |    Only release locks
```

### 2PL Protocol Rules

1. **Growing Phase**: Transaction may acquire locks, cannot release any
2. **Lock Point**: Point where transaction holds maximum locks
3. **Shrinking Phase**: Transaction may release locks, cannot acquire new ones

### Example: 2PL Transaction

```
T1 following 2PL:
    lock-S(A)       ← Growing
    read(A)
    lock-X(B)       ← Growing
    read(B)
    B := B + A      ← Lock Point
    write(B)
    unlock(A)       ← Shrinking
    unlock(B)       ← Shrinking
```

### 2PL Guarantees

**2PL ensures Conflict Serializability!**

But basic 2PL can still have:
- Deadlocks
- Cascading rollbacks (dirty reads before unlock)

### Variants of 2PL

| Variant | Description | Prevents |
|---------|-------------|----------|
| **Basic 2PL** | Growing then shrinking | Ensures serializability |
| **Strict 2PL** | Hold X-locks until commit | Cascading rollbacks |
| **Rigorous 2PL** | Hold ALL locks until commit | Cascading rollbacks |

### Strict 2PL

```
T1 with Strict 2PL:
    lock-S(A)
    read(A)
    lock-X(B)
    read(B)
    write(B)
    COMMIT          ← Then release locks
    unlock(A)
    unlock(B)
```

### Rigorous 2PL

```
T1 with Rigorous 2PL:
    lock-S(A)
    lock-X(B)
    read(A)
    read(B)
    write(B)
    COMMIT          ← Release ALL locks after commit
    unlock(A)
    unlock(B)
```

---

## Multiple Granularity Locking (MGL)

### Granularity Levels

```
Database
    ↓
  Area/File
    ↓
  Table
    ↓
  Page
    ↓
  Tuple/Row
    ↓
  Attribute/Field

Coarse ←------------------→ Fine
(Less concurrency,         (More concurrency,
 less overhead)             more overhead)
```

### Intention Locks

| Lock | Meaning |
|------|---------|
| **IS** (Intention Shared) | Intend to acquire S lock at finer granularity |
| **IX** (Intention Exclusive) | Intend to acquire X lock at finer granularity |
| **SIX** (Shared + Intention Exclusive) | S lock on node, IX on descendants |

### MGL Compatibility Matrix

```
+-----+-----+-----+-----+-----+-----+
|     |  IS |  IX |  S  | SIX |  X  |
+-----+-----+-----+-----+-----+-----+
| IS  | Yes | Yes | Yes | Yes | No  |
+-----+-----+-----+-----+-----+-----+
| IX  | Yes | Yes | No  | No  | No  |
+-----+-----+-----+-----+-----+-----+
| S   | Yes | No  | Yes | No  | No  |
+-----+-----+-----+-----+-----+-----+
| SIX | Yes | No  | No  | No  | No  |
+-----+-----+-----+-----+-----+-----+
| X   | No  | No  | No  | No  | No  |
+-----+-----+-----+-----+-----+-----+
```

### MGL Protocol

To lock a node in S or IS mode:
1. Acquire IS or IX on all ancestors

To lock a node in X, IX, or SIX mode:
1. Acquire IX or SIX on all ancestors

```
Example: Lock row R in table T in database D

To read R (S lock):
    lock-IS(D)
    lock-IS(T)
    lock-S(R)

To write R (X lock):
    lock-IX(D)
    lock-IX(T)
    lock-X(R)
```

---

## Deadlock

### Definition

**Deadlock** occurs when two or more transactions are waiting for each other to release locks.

### Deadlock Example

```
T1                          T2
----                        ----
lock-X(A)  ✓
                            lock-X(B)  ✓
lock-X(B)  WAIT...
                            lock-X(A)  WAIT...

Both waiting forever! → Deadlock
```

### Wait-For Graph

```
T1 holds A, waits for B
T2 holds B, waits for A

Wait-For Graph:
    T1 → T2
    T2 → T1

Cycle detected → Deadlock!
```

### Deadlock Handling

#### 1. Prevention

| Method | Description |
|--------|-------------|
| **Wait-Die** | Older waits, younger dies (rollback) |
| **Wound-Wait** | Older wounds (preempts) younger, younger waits |

```
Wait-Die (Non-preemptive):
- If Ti wants lock held by Tj:
  - If Ti older: Ti waits
  - If Ti younger: Ti aborts (dies)

Wound-Wait (Preemptive):
- If Ti wants lock held by Tj:
  - If Ti older: Tj aborts (wounded)
  - If Ti younger: Ti waits
```

#### 2. Detection

Periodically check for cycles in wait-for graph.

```
Algorithm:
1. Build wait-for graph
2. Detect cycles using DFS
3. If cycle found:
   - Select victim transaction
   - Abort victim to break cycle
```

**Victim Selection Criteria:**
- Youngest transaction
- Transaction with fewest operations
- Transaction holding fewest locks
- Transaction that will cost least to restart

#### 3. Timeout

If transaction waits too long, assume deadlock and abort.

```
Simple but may cause false positives!
```

---

## Timestamp-Based Protocols

### Concept

Each transaction Ti gets a unique timestamp TS(Ti) when it starts.
- Older transactions have smaller timestamps
- Order transactions by timestamps for serializability

### Timestamp Ordering (TSO)

For each data item X, maintain:
- **W-TS(X)**: Timestamp of last transaction that wrote X
- **R-TS(X)**: Timestamp of last transaction that read X

### TSO Rules

**Read Operation (Ti wants to read X):**
```
If TS(Ti) < W-TS(X):
    // Ti is too old, would read "future" write
    ABORT Ti and restart with new timestamp
Else:
    Allow read
    R-TS(X) = max(R-TS(X), TS(Ti))
```

**Write Operation (Ti wants to write X):**
```
If TS(Ti) < R-TS(X):
    // Future transaction already read old value
    ABORT Ti and restart
Else If TS(Ti) < W-TS(X):
    // Future transaction already wrote
    // Thomas Write Rule: Skip write (don't abort)
    // Basic TSO: ABORT Ti
Else:
    Allow write
    W-TS(X) = TS(Ti)
```

### Thomas Write Rule

Ignore obsolete writes instead of aborting.

```
If TS(Ti) < W-TS(X):
    // Ti's write is obsolete
    // Don't abort, just skip the write
    Continue execution
```

### TSO Example

```
Initial: X has W-TS(X) = 0, R-TS(X) = 0

T1 starts at time 5: TS(T1) = 5
T2 starts at time 10: TS(T2) = 10

T2: read(X)
    TS(T2) = 10 >= W-TS(X) = 0 ✓
    R-TS(X) = 10

T1: write(X)
    TS(T1) = 5 < R-TS(X) = 10 ✗
    ABORT T1! (T2 already read "newer" version)
```

---

## Optimistic Concurrency Control

### Concept

Assume conflicts are rare. Execute without locks, validate before commit.

### Three Phases

```
+----------+    +----------+    +----------+
|   Read   | → | Validate | → |  Write   |
|  Phase   |    |  Phase   |    |  Phase   |
+----------+    +----------+    +----------+

1. Read Phase: Execute, keep changes in private workspace
2. Validation Phase: Check for conflicts
3. Write Phase: If valid, apply changes to database
```

### Validation Rules

For Ti to commit, for all Tj that committed before Ti:

**Rule 1**: Tj completes before Ti starts (serial)

**Rule 2**: Tj completes write phase before Ti starts write phase, AND Ti doesn't read items written by Tj

**Rule 3**: Tj completes read phase before Ti completes read phase, AND Ti doesn't read/write items written by Tj

### OCC Example

```
T1 starts at time 1, validates at time 5
T2 starts at time 3, validates at time 7

T2 must validate against T1:

If T2 reads any item that T1 wrote:
    ABORT T2
Else:
    T2 commits
```

---

## Comparison of Protocols

| Protocol | Advantages | Disadvantages |
|----------|------------|---------------|
| **2PL** | Guarantees serializability | Deadlocks possible |
| **Strict 2PL** | No cascading rollbacks | Lower concurrency |
| **TSO** | No deadlocks | May have many restarts |
| **OCC** | High concurrency for read-heavy | Wasted work if conflicts |

### When to Use

| Scenario | Best Protocol |
|----------|---------------|
| High conflict rate | Strict 2PL |
| Read-heavy workload | OCC |
| Real-time requirements | TSO |
| Mixed workload | 2PL with deadlock detection |

---

## Multiversion Concurrency Control (MVCC)

### Concept

Maintain multiple versions of data items. Readers don't block writers.

```
Data Item X:
Version 1: Value = 100, Written by T1
Version 2: Value = 150, Written by T2
Version 3: Value = 200, Written by T3

Read selects appropriate version based on timestamp
```

### MVCC Benefits

- Readers never blocked
- Writers never blocked by readers
- Increased concurrency

Used by: PostgreSQL, Oracle, MySQL InnoDB

---

## Previous Year Questions

> **UGC-NET 2023**: In 2PL, the phase where locks are acquired is called:
>
> **Answer**: Growing Phase

> **GATE 2022**: Which protocol guarantees no deadlocks?
>
> **Answer**: Timestamp Ordering (TSO)

> **UGC-NET 2021**: Wait-Die is a:
>
> **Answer**: Non-preemptive deadlock prevention scheme

> **GATE 2020**: Strict 2PL prevents:
>
> **Answer**: Cascading rollbacks

---

## Quick Reference

### Lock Compatibility

```
S ∩ S = Yes    (Multiple readers OK)
S ∩ X = No     (Reader blocks writer)
X ∩ S = No     (Writer blocks reader)
X ∩ X = No     (Writers block each other)
```

### 2PL Variants Summary

```
Basic 2PL:    Growing → Shrinking
Strict 2PL:   Growing → Commit → Release X-locks
Rigorous 2PL: Growing → Commit → Release ALL locks
```

---

*Add your own notes below:*

