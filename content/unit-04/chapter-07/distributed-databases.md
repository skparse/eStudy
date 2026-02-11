---
title: Distributed Databases
lastUpdated: 2024-01-15
---

# Distributed Databases

## Introduction to Distributed Databases

A **Distributed Database System (DDBMS)** is a collection of logically related databases distributed over a computer network that appears to users as a single database.

### Centralized vs Distributed

```
Centralized System:           Distributed System:

+------------+               +--------+    +--------+
|  Database  |               | DB-1   |    | DB-2   |
|            |               |        |    |        |
+------------+               +--------+    +--------+
      |                            \        /
+------------+                     Network
|   Users    |                    /        \
+------------+               +--------+    +--------+
                            | DB-3   |    | DB-4   |
                            |        |    |        |
                            +--------+    +--------+
```

### DDBMS Characteristics

| Property | Description |
|----------|-------------|
| **Distribution** | Data stored at multiple sites |
| **Logical Unity** | Appears as single database |
| **Network** | Sites connected via network |
| **Autonomy** | Local sites may operate independently |
| **No Shared Memory** | Sites don't share RAM |

---

## Advantages and Disadvantages

### Advantages

```
+--------------------------------------------------+
|          Advantages of DDBMS                     |
+--------------------------------------------------+
| - Improved reliability and availability          |
| - Faster data access (local data)               |
| - Modular growth (add new sites)                |
| - Better performance (parallel processing)       |
| - Data close to users (reduced latency)         |
| - Organizational distribution matches           |
+--------------------------------------------------+
```

### Disadvantages

```
+--------------------------------------------------+
|          Disadvantages of DDBMS                  |
+--------------------------------------------------+
| - Increased complexity                           |
| - Higher cost (hardware, network)               |
| - Security challenges                            |
| - Difficult integrity management                 |
| - Lack of standards                             |
| - Database design more complex                   |
+--------------------------------------------------+
```

---

## Distributed Database Architecture

### Architecture Types

```
1. Shared-Nothing Architecture:
+--------+    +--------+    +--------+
| CPU    |    | CPU    |    | CPU    |
| Memory |    | Memory |    | Memory |
| Disk   |    | Disk   |    | Disk   |
+--------+    +--------+    +--------+
     |            |            |
     +------------+------------+
           Network

2. Shared-Disk Architecture:
+--------+    +--------+    +--------+
| CPU    |    | CPU    |    | CPU    |
| Memory |    | Memory |    | Memory |
+--------+    +--------+    +--------+
     |            |            |
     +------------+------------+
              |
        +-----------+
        |   Disk    |
        | (Shared)  |
        +-----------+
```

### Reference Architecture

```
+--------------------------------------------------+
|                 Global Schema                     |
+--------------------------------------------------+
                      |
+--------------------------------------------------+
|              Fragmentation Schema                 |
+--------------------------------------------------+
                      |
+--------------------------------------------------+
|              Allocation Schema                    |
+--------------------------------------------------+
        |                       |
+----------------+     +----------------+
| Local Schema   |     | Local Schema   |
| (Site 1)       |     | (Site 2)       |
+----------------+     +----------------+
```

---

## Data Fragmentation

### Types of Fragmentation

| Type | Description | Example |
|------|-------------|---------|
| **Horizontal** | Row-based division | Employees by region |
| **Vertical** | Column-based division | Sensitive vs non-sensitive |
| **Hybrid** | Combination | Both row and column split |

### Horizontal Fragmentation

```
Original Table: Employee
+-------+--------+--------+----------+
| EmpID | Name   | Salary | Location |
+-------+--------+--------+----------+
| 101   | Alice  | 50000  | NYC      |
| 102   | Bob    | 60000  | LA       |
| 103   | Carol  | 55000  | NYC      |
| 104   | Dave   | 65000  | LA       |
+-------+--------+--------+----------+

Horizontal Fragments:
Fragment 1 (NYC):             Fragment 2 (LA):
+-------+-------+-------+     +-------+------+-------+
| 101   | Alice | 50000 |     | 102   | Bob  | 60000 |
| 103   | Carol | 55000 |     | 104   | Dave | 65000 |
+-------+-------+-------+     +-------+------+-------+
```

```sql
-- Horizontal fragmentation
-- Fragment 1: Employees in NYC
CREATE VIEW Emp_NYC AS
SELECT * FROM Employee WHERE Location = 'NYC';

-- Fragment 2: Employees in LA
CREATE VIEW Emp_LA AS
SELECT * FROM Employee WHERE Location = 'LA';
```

### Vertical Fragmentation

```
Original Table: Employee
+-------+--------+--------+------------+-----------+
| EmpID | Name   | Salary | SSN        | Address   |
+-------+--------+--------+------------+-----------+

Vertical Fragments:
Fragment 1 (Public):          Fragment 2 (Private):
+-------+--------+            +-------+--------+------------+
| EmpID | Name   |            | EmpID | Salary | SSN        |
+-------+--------+            +-------+--------+------------+
```

```sql
-- Vertical fragmentation
-- Fragment 1: Public information
CREATE VIEW Emp_Public AS
SELECT EmpID, Name, Address FROM Employee;

-- Fragment 2: Sensitive information
CREATE VIEW Emp_Private AS
SELECT EmpID, Salary, SSN FROM Employee;
```

### Fragmentation Rules

```
+--------------------------------------------------+
|           Fragmentation Rules                     |
+--------------------------------------------------+
| 1. Completeness: All data must be in fragments   |
| 2. Reconstruction: Original can be rebuilt       |
| 3. Disjointness: Fragments don't overlap         |
|    (except for key in vertical fragmentation)    |
+--------------------------------------------------+
```

---

## Data Replication

### Replication Strategies

```
Full Replication:
+--------+    +--------+    +--------+
| Site A |    | Site B |    | Site C |
| Full   |    | Full   |    | Full   |
| Copy   |    | Copy   |    | Copy   |
+--------+    +--------+    +--------+

Partial Replication:
+--------+    +--------+    +--------+
| Site A |    | Site B |    | Site C |
| Frag 1 |    | Frag 1 |    | Frag 2 |
| Frag 2 |    | Frag 2 |    | Frag 3 |
+--------+    +--------+    +--------+

No Replication:
+--------+    +--------+    +--------+
| Site A |    | Site B |    | Site C |
| Frag 1 |    | Frag 2 |    | Frag 3 |
+--------+    +--------+    +--------+
```

### Replication Trade-offs

| Factor | Full Replication | No Replication |
|--------|-----------------|----------------|
| **Read Performance** | High | Low |
| **Write Performance** | Low | High |
| **Availability** | High | Low |
| **Consistency** | Complex | Simple |
| **Storage** | High | Low |

---

## Data Allocation

### Allocation Problem

```
Given:
- Set of fragments F = {F1, F2, ..., Fn}
- Set of sites S = {S1, S2, ..., Sm}
- Query patterns Q = {Q1, Q2, ..., Qk}
- Network characteristics

Find:
- Optimal allocation of fragments to sites
- Minimize cost (network, storage, processing)
```

### Allocation Strategies

| Strategy | Description | When to Use |
|----------|-------------|-------------|
| **Centralized** | All at one site | High read locality |
| **Partitioned** | Each fragment at one site | Distinct user groups |
| **Fully Replicated** | All fragments everywhere | Read-heavy |
| **Selective** | Based on access patterns | Complex workloads |

---

## Distributed Query Processing

### Query Processing Steps

```
+--------------------------------------------------+
|              Query Processing                     |
+--------------------------------------------------+
                      |
              +---------------+
              | Global Query  |
              +---------------+
                      |
              +---------------+
              | Query         |
              | Decomposition |
              +---------------+
                      |
              +---------------+
              | Data          |
              | Localization  |
              +---------------+
                      |
              +---------------+
              | Global        |
              | Optimization  |
              +---------------+
                      |
        +-------------+-------------+
        |                           |
+---------------+           +---------------+
| Local Query   |           | Local Query   |
| (Site 1)      |           | (Site 2)      |
+---------------+           +---------------+
```

### Query Optimization Strategies

| Strategy | Description |
|----------|-------------|
| **Ship query** | Send query to data site |
| **Ship data** | Bring data to query site |
| **Hybrid** | Combination based on size |

### Cost Factors

```
Total Cost = Local Processing Cost +
             Communication Cost +
             Remote Processing Cost

Communication Cost = Message Count * Message Size * Unit Cost
```

---

## Distributed Transaction Management

### Transaction Properties (ACID in Distributed)

| Property | Challenge in Distributed |
|----------|-------------------------|
| **Atomicity** | All sites must commit or abort |
| **Consistency** | Maintain across all sites |
| **Isolation** | Concurrent access at multiple sites |
| **Durability** | Survive failures at any site |

### Transaction Types

```
Local Transaction:
+--------+
| Site A |
| T1     |
+--------+

Global Transaction:
+--------+     +--------+     +--------+
| Site A | --> | Site B | --> | Site C |
| T1.a   |     | T1.b   |     | T1.c   |
+--------+     +--------+     +--------+
```

---

## Two-Phase Commit Protocol (2PC)

### 2PC Architecture

```
+------------------+
|   Coordinator    |
|   (Transaction   |
|    Manager)      |
+------------------+
    /    |    \
   /     |     \
  v      v      v
+----+ +----+ +----+
|Par | |Par | |Par |
| 1  | | 2  | | 3  |
+----+ +----+ +----+
```

### 2PC Phases

```
Phase 1: Voting (Prepare)
+-------------+         +-------------+
| Coordinator |         | Participant |
|             |         |             |
| PREPARE ----|-------> |             |
|             |         | (log READY) |
|             | <------ | VOTE-YES    |
|             |         | or VOTE-NO  |
+-------------+         +-------------+

Phase 2: Decision (Commit/Abort)
+-------------+         +-------------+
| Coordinator |         | Participant |
| (log COMMIT)|         |             |
| COMMIT -----|-------> | (log COMMIT)|
|             |         | (do commit) |
|             | <------ | ACK         |
+-------------+         +-------------+
```

### 2PC States

```
Coordinator States:      Participant States:
+---------+             +---------+
| Initial |             | Initial |
+---------+             +---------+
    |                       |
    v (send PREPARE)        v (receive PREPARE)
+---------+             +---------+
| Waiting |             | Prepared|
+---------+             +---------+
    |                       |
    v (receive votes)       v (receive decision)
+---------+             +---------+
| Decided |             | Decided |
| (Commit |             | (Commit |
| /Abort) |             | /Abort) |
+---------+             +---------+
```

### 2PC Problems

| Problem | Description |
|---------|-------------|
| **Blocking** | Participants wait if coordinator fails |
| **Single Point of Failure** | Coordinator is critical |
| **Network Partition** | Split-brain scenarios |

---

## Three-Phase Commit Protocol (3PC)

### 3PC Phases

```
Phase 1: CanCommit
Coordinator --> Participants: "Can you commit?"
Participants --> Coordinator: "Yes" or "No"

Phase 2: PreCommit
Coordinator --> Participants: "Prepare to commit"
Participants --> Coordinator: "ACK"

Phase 3: DoCommit
Coordinator --> Participants: "Commit"
Participants --> Coordinator: "Done"
```

### 3PC vs 2PC

| Aspect | 2PC | 3PC |
|--------|-----|-----|
| **Phases** | 2 | 3 |
| **Blocking** | Yes | Reduced |
| **Complexity** | Simple | Complex |
| **Messages** | 4n | 6n |
| **Recovery** | Harder | Easier |

---

## CAP Theorem

### The Theorem

```
+--------------------------------------------------+
|                 CAP Theorem                       |
|                                                   |
| A distributed system can provide at most         |
| 2 of the following 3 guarantees:                 |
|                                                   |
|     Consistency (C)                              |
|           /\                                      |
|          /  \                                     |
|         /    \                                    |
|        /      \                                   |
|  Availability (A) ---- Partition Tolerance (P)   |
|                                                   |
+--------------------------------------------------+
```

### CAP Trade-offs

| Choice | Provides | Sacrifices | Example |
|--------|----------|------------|---------|
| **CA** | Consistency, Availability | Partition Tolerance | Traditional RDBMS |
| **CP** | Consistency, Partition | Availability | MongoDB, HBase |
| **AP** | Availability, Partition | Consistency | Cassandra, DynamoDB |

---

## Distributed Concurrency Control

### Locking Protocols

```
Centralized Locking:
+------------------+
| Central Lock     |
| Manager          |
+------------------+
    |    |    |
    v    v    v
+----+ +----+ +----+
|Site| |Site| |Site|
| 1  | | 2  | | 3  |
+----+ +----+ +----+

Distributed Locking:
+------------------+     +------------------+
| Site 1           |     | Site 2           |
| Local Lock Mgr   | <-> | Local Lock Mgr   |
+------------------+     +------------------+
```

### Timestamp-Based Control

```
Each transaction T assigned global timestamp TS(T)

Rules:
- Read: If TS(T) >= Write-TS(data), allow
- Write: If TS(T) >= Read-TS(data) AND
         TS(T) >= Write-TS(data), allow
```

---

## Distributed Deadlock Detection

### Global Wait-For Graph

```
Site 1:          Site 2:          Site 3:
T1 -> T2         T2 -> T3         T3 -> T1

Global WFG:
T1 -> T2 -> T3 -> T1  (DEADLOCK!)
```

### Detection Methods

| Method | Description |
|--------|-------------|
| **Centralized** | One site maintains global WFG |
| **Hierarchical** | Tree of deadlock detectors |
| **Distributed** | Each site detects locally |
| **Timeout** | Abort after time limit |

---

## Distributed Recovery

### Recovery Considerations

```
+--------------------------------------------------+
|           Distributed Recovery                    |
+--------------------------------------------------+
| - Site failure                                   |
| - Network failure                                |
| - Media failure                                  |
| - Transaction failure                            |
+--------------------------------------------------+

Recovery Protocol:
1. Log-based recovery at each site
2. Coordinate with transaction manager
3. Handle partial failures
4. Maintain global consistency
```

---

## Distributed Database Systems

| System | Type | Features |
|--------|------|----------|
| **CockroachDB** | Distributed SQL | ACID, auto-sharding |
| **Google Spanner** | Distributed SQL | Global consistency |
| **Amazon Aurora** | Cloud RDBMS | Multi-master |
| **TiDB** | Distributed SQL | MySQL compatible |
| **VoltDB** | In-memory | ACID, high performance |

---

## Previous Year Questions

> **UGC-NET 2023**: In a distributed database, horizontal fragmentation divides:
>
> **Answer**: Rows of a table based on some condition

> **UGC-NET 2022**: The Two-Phase Commit protocol is used for:
>
> **Answer**: Ensuring atomicity in distributed transactions

> **GATE 2021**: According to CAP theorem, a distributed system can guarantee at most:
>
> **Answer**: Two of three properties (Consistency, Availability, Partition Tolerance)

> **UGC-NET 2020**: In distributed databases, data replication helps with:
>
> **Answer**: Improved availability and read performance

---

## Key Points to Remember

1. **DDBMS** = logically unified, physically distributed
2. **Horizontal fragmentation** = rows split by condition
3. **Vertical fragmentation** = columns split (keep key)
4. **2PC** ensures atomic commit across sites
5. **CAP theorem** = choose 2 of 3 properties
6. **Replication** improves reads but complicates writes
7. **Global deadlock** requires distributed detection
8. **Transparency** hides distribution from users

---

*Add your own notes below:*

