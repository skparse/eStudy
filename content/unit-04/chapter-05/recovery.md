---
title: Recovery
lastUpdated: 2024-01-15
---

# Database Recovery

## Introduction

**Database Recovery** is the process of restoring the database to a correct state after a failure. It ensures the **Atomicity** and **Durability** properties of ACID.

### Recovery Goals
- Undo effects of incomplete transactions
- Redo effects of committed transactions
- Restore database to consistent state

---

## Types of Failures

```
+------------------------+
|    Database Failures   |
+------------------------+
         |
    +----+----+----+
    |         |    |
+------+ +------+ +--------+
|Trans.| |System| |  Media |
|Failure| |Failure| | Failure|
+------+ +------+ +--------+
```

### Failure Types

| Type | Description | Recovery |
|------|-------------|----------|
| **Transaction Failure** | Logical error, deadlock, abort | Undo transaction |
| **System Failure** | Power outage, OS crash, software bug | Redo/Undo from log |
| **Media Failure** | Disk head crash, disk corruption | Restore from backup |

---

## Storage Types

```
+-------------------+  Fastest, Most Volatile
|  Volatile Storage |  (Main Memory, Cache)
+-------------------+
         ↓
+-------------------+
| Non-Volatile      |  (Hard Disk, SSD)
| Storage           |
+-------------------+
         ↓
+-------------------+  Slowest, Most Durable
| Stable Storage    |  (RAID, Remote Backup)
+-------------------+
```

| Storage Type | Survives | Examples |
|--------------|----------|----------|
| Volatile | Nothing | RAM, Cache |
| Non-Volatile | System failure | Disk, SSD |
| Stable | All failures | RAID, Tape backup |

---

## Log-Based Recovery

### Transaction Log

The **log** is a sequential record of all database modifications, stored in stable storage.

### Log Record Types

| Record Type | Format | Description |
|-------------|--------|-------------|
| Start | <Ti, START> | Transaction Ti started |
| Update | <Ti, X, V1, V2> | Ti changed X from V1 to V2 |
| Commit | <Ti, COMMIT> | Ti successfully completed |
| Abort | <Ti, ABORT> | Ti aborted |
| Checkpoint | <CHECKPOINT, L> | Active transactions list L |

### Example Log

```
Log Sequence:
<T1, START>
<T1, A, 100, 90>
<T2, START>
<T2, B, 200, 220>
<T1, C, 300, 280>
<T1, COMMIT>
<T2, D, 400, 450>
<T2, COMMIT>
```

---

## Write-Ahead Logging (WAL)

### WAL Protocol

**Rule**: Log records must be written to stable storage BEFORE the corresponding database modifications.

```
Order of Operations:
1. Write log record to log buffer
2. Force log buffer to stable storage
3. Write data to database buffer
4. (Eventually) Write database buffer to disk

                Log                    Database
               Buffer                   Buffer
                 ↓                        ↓
Step 1,2:    Log Disk    ──────→     Data Disk
              First!                  Second
```

### WAL Guarantees

- **Undo information** is logged before any uncommitted data is written to disk
- **Redo information** is logged before commit
- Allows recovery of committed transactions
- Allows rollback of uncommitted transactions

---

## Recovery Algorithms

### Deferred Database Modification

**Concept**: Don't write to database until transaction commits.

```
During Transaction:
- Write log records
- Keep changes in local buffer
- Do NOT modify database

At Commit:
1. Write <Ti, COMMIT> to log
2. Apply all modifications to database

At Abort:
- Simply discard local changes
- No database modification to undo
```

**Recovery**:
- Only REDO committed transactions
- No UNDO needed (uncommitted never written)

```
Recovery Algorithm:
For each transaction Ti:
    If <Ti, COMMIT> in log:
        REDO all Ti's updates
    Else:
        Ignore Ti (no changes to undo)
```

### Immediate Database Modification

**Concept**: Write to database before commit (with WAL).

```
During Transaction:
1. Write log record for update
2. Apply update to database
3. Continue...

At Commit:
- Write <Ti, COMMIT> to log

At Abort:
- UNDO all modifications using log
```

**Recovery**: Need both REDO and UNDO

```
Recovery Algorithm:
1. REDO Phase: Replay all logged updates (forward)
2. UNDO Phase: Undo uncommitted transactions (backward)
```

---

## UNDO and REDO Operations

### UNDO

Restores old value (before update).

```
Log Record: <Ti, X, old_value, new_value>
UNDO: X = old_value
```

### REDO

Applies new value (after update).

```
Log Record: <Ti, X, old_value, new_value>
REDO: X = new_value
```

### When to UNDO/REDO

| Transaction State | At Recovery |
|-------------------|-------------|
| Has COMMIT record | REDO |
| No COMMIT record | UNDO |

---

## Checkpointing

### Purpose

Checkpoints reduce recovery time by limiting how far back in the log we need to go.

### Checkpoint Types

#### Simple Checkpoint

```
Checkpoint Process:
1. Stop accepting new transactions
2. Wait for active transactions to complete
3. Flush all modified buffers to disk
4. Write <CHECKPOINT> record to log
5. Resume normal operation

Recovery starts from last checkpoint
```

**Drawback**: Stops all activity during checkpoint

#### Fuzzy Checkpoint

```
Fuzzy Checkpoint Process:
1. Write <CHECKPOINT, [T1, T2, ...]> with active transactions
2. Continue normal operation
3. Periodically flush buffers

No need to halt transactions!
```

### Recovery with Checkpoints

```
Log:
... <CHECKPOINT, [T1]> ... <T2, START> ... <T1, COMMIT> ... <T2, A, 10, 20> ... [CRASH]

Recovery:
1. Find last checkpoint
2. T1 committed → REDO T1's updates after checkpoint
3. T2 not committed → UNDO T2's updates
```

---

## ARIES Recovery Algorithm

**ARIES** (Algorithm for Recovery and Isolation Exploiting Semantics) is the industry-standard recovery algorithm.

### Key Concepts

| Concept | Description |
|---------|-------------|
| **LSN** | Log Sequence Number - unique ID for each log record |
| **PageLSN** | LSN of last update to a page |
| **RecLSN** | LSN of first update to dirty page |
| **Dirty Page Table** | Pages modified but not yet flushed |
| **Transaction Table** | Active transactions and their state |

### ARIES Log Records

```
<LSN, TransID, PrevLSN, Type, PageID, Offset, Before, After>

Example:
<001, T1, NULL, UPDATE, P5, 100, 'ABC', 'XYZ'>
```

### Three Phases of ARIES

```
+-------------+    +-----------+    +-------------+
|  Analysis   | → |   REDO    | → |    UNDO     |
|   Phase     |    |   Phase   |    |   Phase     |
+-------------+    +-----------+    +-------------+
```

#### Phase 1: Analysis

Scans log from last checkpoint to determine:
1. Which transactions to UNDO (active at crash)
2. Which pages are dirty (need REDO)

```
Analysis:
1. Start from last checkpoint
2. Build dirty page table
3. Build transaction table
4. Identify:
   - Winner transactions (committed)
   - Loser transactions (active at crash)
```

#### Phase 2: REDO

Repeats history to reconstruct database state at crash.

```
REDO Phase:
1. Start from smallest RecLSN in dirty page table
2. For each UPDATE log record:
   If page in dirty page table AND RecLSN <= LSN:
      If PageLSN < LSN:
         REDO the update
```

#### Phase 3: UNDO

Rolls back incomplete transactions.

```
UNDO Phase:
1. Create ToUndo list from loser transactions
2. While ToUndo not empty:
   - Pick log record with largest LSN
   - Write Compensation Log Record (CLR)
   - UNDO the operation
   - Add PrevLSN to ToUndo (if any)
```

### Compensation Log Records (CLR)

CLRs are logged during UNDO to ensure idempotency.

```
CLR: <LSN, TransID, UndoNextLSN, Type=CLR, UNDO of original>

If crash during UNDO, CLR tells us where to continue
```

---

## Shadow Paging

### Concept

Maintain two page tables: **current** and **shadow**.

```
+---------------+           +---------------+
| Shadow Page   |           | Current Page  |
|    Table      |           |    Table      |
+---------------+           +---------------+
       |                           |
       ↓                           ↓
+------+------+             +------+------+
| Old Pages   |             | Modified    |
| (Consistent)|             |   Pages     |
+-------------+             +-------------+
```

### Operation

```
At Transaction Start:
- Copy shadow table to current table

During Transaction:
- Modify pages through current table
- Shadow table points to old pages

At Commit:
- Make current table the new shadow table
- Write new shadow table to disk

At Abort:
- Discard current table
- Shadow table still valid
```

### Shadow Paging vs Logging

| Aspect | Shadow Paging | Logging |
|--------|---------------|---------|
| Complexity | Simpler | More complex |
| Overhead | Page table management | Log management |
| Concurrent transactions | Difficult | Well supported |
| Clustering | Fragments data | Preserves clustering |

---

## Recovery Example

### Scenario

```
Log:
<T1, START>
<T1, A, 100, 80>
<T2, START>
<T2, B, 200, 250>
<CHECKPOINT, [T1, T2]>
<T1, C, 300, 280>
<T1, COMMIT>
<T3, START>
<T3, D, 400, 420>
<T2, E, 500, 550>
[SYSTEM CRASH]

At crash:
- T1: Committed (REDO)
- T2: Not committed (UNDO)
- T3: Not committed (UNDO)
```

### Recovery Steps

```
1. Analysis Phase:
   - Last checkpoint: [T1, T2] active
   - After checkpoint:
     - T1 committed → Winner
     - T3 started, no commit → Loser
     - T2 no commit → Loser
   - Losers: {T2, T3}

2. REDO Phase (from checkpoint):
   - REDO <T1, C, 300, 280>
   - (T1, COMMIT already done)
   - REDO <T3, D, 400, 420>
   - REDO <T2, E, 500, 550>

3. UNDO Phase (losers T2, T3):
   - UNDO <T2, E, 500, 550>: E = 500
   - UNDO <T3, D, 400, 420>: D = 400
   - UNDO <T2, B, 200, 250>: B = 200

Final State:
- A = 80 (T1's committed change)
- B = 200 (T2's change undone)
- C = 280 (T1's committed change)
- D = 400 (T3's change undone)
- E = 500 (T2's change undone)
```

---

## Backup and Media Recovery

### Types of Backup

| Type | Description | Recovery Time |
|------|-------------|---------------|
| **Full Backup** | Complete database copy | Fastest |
| **Incremental** | Changes since last backup | Medium |
| **Differential** | Changes since last full | Medium |
| **Archive Log** | Transaction logs | Slowest (but most current) |

### Backup Strategy

```
Weekly Full + Daily Incremental + Archive Logs

Mon Tue Wed Thu Fri Sat Sun
Full Inc Inc Inc Inc Inc Full
  ↑
  +-- Archive logs continuous

Recovery: Last Full + Incrementals + Logs
```

### Remote Backup

```
+------------+        +------------+
|  Primary   |  Log   |   Remote   |
|   Site     | ----→  |   Backup   |
+------------+ Shipping+------------+

Log shipping for disaster recovery
```

---

## Previous Year Questions

> **UGC-NET 2023**: WAL stands for:
>
> **Answer**: Write-Ahead Logging

> **GATE 2022**: In ARIES, which phase reconstructs the database state?
>
> **Answer**: REDO Phase

> **UGC-NET 2021**: Checkpoints reduce:
>
> **Answer**: Recovery time

> **GATE 2020**: Transaction without COMMIT record at crash needs:
>
> **Answer**: UNDO (rollback)

---

## Quick Reference

### Recovery Decision Table

| Has COMMIT? | Has ABORT? | Action |
|-------------|------------|--------|
| Yes | No | REDO |
| No | Yes | Nothing (already undone) |
| No | No | UNDO |

### ARIES Phases

```
Analysis → REDO → UNDO
(What to do) → (Repeat history) → (Rollback losers)
```

---

*Add your own notes below:*

