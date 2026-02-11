---
title: "Cache Coherence"
lastUpdated: "2026-02-10"
---

# Cache Coherence

Cache coherence ensures that multiple processors with private caches maintain a consistent view of shared memory. It is fundamental to the correct operation of shared-memory multiprocessors.

---

## The Cache Coherence Problem

### Why It Matters

```
Scenario: Variable X stored in memory, initial value = 5

Time 0: Memory[X] = 5
        P0.Cache[X] = 5 (cached copy)
        P1.Cache[X] = 5 (cached copy)

Time 1: P0 writes X = 10
        P0.Cache[X] = 10 (updated)
        P1.Cache[X] = 5  (stale!)  <- PROBLEM!
        Memory[X] = 5 or 10 (depends on write policy)

P1 sees old value - INCOHERENT!
```

### Coherence Definition

A memory system is **coherent** if:
1. A read by processor P to location X that follows a write by P to X always returns the value written by P
2. A read by P to X that follows a write by another processor to X returns the written value if read and write are sufficiently separated
3. Writes to the same location are serialized (seen in same order by all processors)

---

## Write Policies and Coherence

### Write-Through with Invalidation

```
P0 writes X:
1. Update P0's cache
2. Write to memory
3. Invalidate X in all other caches

Other caches:
- Mark X as invalid
- Next read fetches fresh value from memory
```

### Write-Back with Coherence

```
P0 writes X:
1. Update P0's cache
2. Mark line as Modified
3. Inform other caches (invalidate or update)

Memory updated when:
- Line evicted from cache
- Another processor requests the line
```

---

## Snooping Protocols

### Concept

Each cache monitors ("snoops") the shared bus for relevant transactions.

```
Bus Snooping:

┌─────┐     ┌─────┐     ┌─────┐
│ P0  │     │ P1  │     │ P2  │
│Cache│     │Cache│     │Cache│
│Snoop│     │Snoop│     │Snoop│
└──┬──┘     └──┬──┘     └──┬──┘
   │   ▲       │   ▲       │
   │   │       │   │       │
═══╧═══╪═══════╧═══╪═══════╧═══  Bus (monitored by all)
       │           │
       └──── All caches watch bus
             transactions
```

### MSI Protocol

Three states: Modified, Shared, Invalid

```
MSI State Diagram:

                    ┌───────────────────────────┐
                    │                           │
                    ▼                           │
              ┌─────────┐                       │
      ┌──────►│ Invalid │◄─────────────────┐   │
      │       └────┬────┘                  │   │
      │            │                       │   │
      │ Bus        │ Processor Read        │   │
      │ Invalidate │ (Bus Read)            │   │ Bus Write
      │            ▼                       │   │ (from another)
      │       ┌─────────┐                  │   │
      │       │ Shared  │──────────────────┘   │
      │       └────┬────┘                      │
      │            │                           │
      │            │ Processor Write           │
      │            │ (Bus Read Exclusive)      │
      │            ▼                           │
      │       ┌─────────┐                      │
      └───────│Modified │──────────────────────┘
              └─────────┘
                    │
                    │ Eviction (writeback)
                    ▼
              To Memory
```

### MSI State Transitions

| Current State | Event | Action | New State |
|---------------|-------|--------|-----------|
| Invalid | Proc Read | Bus Read | Shared |
| Invalid | Proc Write | Bus RdX | Modified |
| Shared | Proc Read | - | Shared |
| Shared | Proc Write | Bus Invalidate | Modified |
| Shared | Bus RdX | - | Invalid |
| Modified | Proc Read | - | Modified |
| Modified | Proc Write | - | Modified |
| Modified | Bus Read | Writeback, share | Shared |
| Modified | Bus RdX | Writeback | Invalid |

---

## MESI Protocol

### Four States

Adds "Exclusive" state to MSI for better performance.

```
MESI States:

M - Modified:   Only copy, dirty (different from memory)
E - Exclusive:  Only copy, clean (same as memory)
S - Shared:     Multiple copies may exist, clean
I - Invalid:    Cache line not valid

Exclusive allows silent upgrade to Modified
(no bus transaction needed)
```

### MESI State Diagram

```
                         ┌───────────────────────────────┐
                         │                               │
                         ▼                               │
                   ┌─────────┐                          │
       ┌──────────►│ Invalid │◄─────────────────────┐  │
       │           └────┬────┘                      │  │
       │                │                           │  │
       │ Bus Inv        │ Read Miss                │  │
       │ or RdX         │ (Bus Read)               │  │ Bus RdX
       │                ▼                           │  │
       │    ┌─────┬─────────┬─────┐                │  │
       │    │     │ Shared  │     │                │  │
       │    │     └────┬────┘     │                │  │
       │    │          │          │                │  │
       │ No │          │ Write    │ No sharers    │  │
       │sharers        │          │ (exclusive)   │  │
       │    │          ▼          │                │  │
       │    │    ┌─────────┐      │                │  │
       │    └───►│Modified │◄─────┘                │  │
       │         └─────────┘                       │  │
       │              │                            │  │
       │              │ (silent upgrade from E)    │  │
       │              ▼                            │  │
       │        ┌─────────┐                        │  │
       └────────│Exclusive│────────────────────────┘  │
                └─────────┘                           │
                     │                                 │
                     │ Bus Read (share)                │
                     └─────────────────────────────────┘
```

### MESI Transaction Examples

**Example 1: Read Miss, No Sharers**
```
Initial: X not in any cache

P0 reads X:
1. P0 issues Bus Read
2. Memory responds with data
3. No other cache has X
4. P0 caches X in Exclusive state

P0 later writes X:
1. P0 upgrades to Modified (no bus traffic!)
```

**Example 2: Read Miss, With Sharers**
```
Initial: P1 has X in Exclusive

P0 reads X:
1. P0 issues Bus Read
2. P1 snoops, responds with data (or memory)
3. P1 changes state to Shared
4. P0 caches X in Shared state
```

**Example 3: Write Miss**
```
Initial: P1 has X in Shared

P0 writes X:
1. P0 issues Bus Read Exclusive (RdX)
2. P1 snoops, invalidates its copy
3. Memory (or P1) provides data
4. P0 caches X in Modified state
```

---

## MOESI Protocol

### Five States

Adds "Owned" state for more efficient sharing of dirty data.

```
MOESI States:

M - Modified:  Only copy, dirty, must supply data
O - Owned:     Possibly shared, dirty, must supply data
E - Exclusive: Only copy, clean
S - Shared:    Possibly shared, clean (may have Owner)
I - Invalid:   Not valid

Owner supplies data (not memory) on requests
Memory not updated until O/M evicted
```

### Owned State Benefit

```
Without Owned (MESI):
P0 has X in Modified
P1 reads X:
1. P0 must write back to memory
2. Memory supplies data to P1
3. Both P0, P1 in Shared state

With Owned (MOESI):
P0 has X in Modified
P1 reads X:
1. P0 supplies data to P1 directly
2. P0 moves to Owned state
3. P1 gets Shared state
4. Memory NOT updated (saved bandwidth!)
```

---

## Directory-Based Protocols

### Why Directories?

Bus-based snooping doesn't scale:
- Bus bandwidth limits processor count
- All caches must monitor all transactions

Directory-based protocols:
- Track which caches have copies
- Point-to-point messages instead of broadcast
- Scales to hundreds of processors

### Directory Structure

```
Directory Entry for each memory block:

┌─────────────────────────────────────────────────────────┐
│                    Directory Entry                       │
├─────────┬─────────────────────────────────────────────┤
│  State  │           Sharer Vector                      │
│  (2 bit)│  P0  P1  P2  P3  P4  P5  P6  P7  ...       │
├─────────┼──────────────────────────────────────────────┤
│    S    │   1   0   1   0   0   1   0   0  ...       │
└─────────┴──────────────────────────────────────────────┘

States: Uncached, Shared, Modified
Sharer vector: Which caches have copies
```

### Directory Protocol Operation

**Read Miss:**
```
1. P0 sends Read request to home directory
2. Directory checks state:
   - Uncached: Send data from memory, add P0 to sharers
   - Shared: Send data, add P0 to sharers
   - Modified: Forward request to owner, await response
3. Directory updates sharer vector
4. P0 receives data
```

**Write Miss:**
```
1. P0 sends Write request to home directory
2. Directory checks sharers
3. Directory sends Invalidate to all sharers
4. Wait for invalidation acknowledgments
5. Send data to P0, set owner = P0
6. P0 receives data, caches in Modified state
```

### Directory Protocol Diagram

```
Read Miss (Directory):

    P0                  Directory              P1 (owner)
     │                      │                      │
     │    Read Request      │                      │
     │─────────────────────►│                      │
     │                      │   Forward Read       │
     │                      │─────────────────────►│
     │                      │                      │
     │                      │   Data + Ack         │
     │◄─────────────────────│◄─────────────────────│
     │                      │                      │
     │    Data              │                      │
     │◄─────────────────────│                      │
```

---

## Comparison of Coherence Protocols

| Feature | Snooping (MESI) | Directory |
|---------|-----------------|-----------|
| Scalability | Limited (~32) | High (1000+) |
| Network | Broadcast bus | Point-to-point |
| Complexity | Lower | Higher |
| Latency | Lower (small) | Higher |
| Bandwidth | Higher (broadcast) | Lower |
| Storage | None | Directory memory |

---

## False Sharing

### The Problem

```
Two variables A and B in same cache line:

┌─────────────────────────────────────────┐
│ Cache Line: [  A  ][  B  ][ padding ]   │
└─────────────────────────────────────────┘

P0 writes A repeatedly
P1 writes B repeatedly

Both modify the same cache line!
Coherence traffic even though A and B independent
```

### Example

```
struct { int x; int y; } shared;  // Both in same cache line

Thread 0:                Thread 1:
for (i...)              for (i...)
  shared.x++;             shared.y++;

Each write invalidates the other's cache line!
Performance disaster - ping-pong between caches
```

### Solution

```
Pad data to separate cache lines:

struct {
    int x;
    char padding[60];  // Assume 64-byte cache line
    int y;
} shared;

Now x and y in different cache lines
No false sharing
```

---

## Solved Examples

### Example 1: MESI Protocol Trace

Trace MESI states for sequence: P0:R(X), P1:R(X), P0:W(X)

**Solution:**
```
Initial: X not cached anywhere

P0:R(X):
- P0 issues Bus Read
- No sharers, memory responds
- P0: X in Exclusive state
States: P0=E, P1=I

P1:R(X):
- P1 issues Bus Read
- P0 snoops, supplies data
- P0 transitions to Shared
- P1 enters Shared state
States: P0=S, P1=S

P0:W(X):
- P0 issues Bus Upgrade (invalidate)
- P1 snoops, invalidates
- P0 transitions to Modified
States: P0=M, P1=I
```

### Example 2: Directory Protocol

P2 reads X, currently Modified in P0's cache.

**Solution:**
```
1. P2 sends Read(X) to home directory
2. Directory sees state=Modified, owner=P0
3. Directory forwards Read to P0
4. P0 sends data to directory (and/or P2)
5. P0 transitions to Shared (or Owned in MOESI)
6. Directory updates: state=Shared, sharers={P0,P2}
7. P2 receives data, caches in Shared state

Messages: 3 (P2->Dir, Dir->P0, P0->P2/Dir->P2)
```

### Example 3: False Sharing Impact

Array updated by 4 threads, 64-byte cache lines, 8-byte elements.

**Solution:**
```
Array: [e0][e1][e2][e3][e4][e5][e6][e7]...
       └────── Line 0 ─────┘└── Line 1...

If thread i updates element i:
Line 0 contains elements 0-7 (8 elements × 8 bytes = 64 bytes)

Threads 0,1,2,3 all modify Line 0!
Each write invalidates other three caches
4× cache misses per update

Solution: Pad so each thread's element is in separate line
```

---

## Practice Problems

1. Trace MESI states for: P0:R(X), P0:W(X), P1:R(X), P1:W(X), P2:R(X)

2. How many invalidation messages for write to data shared by 8 processors in snooping vs directory protocol?

3. Calculate directory storage overhead for 1GB memory, 64-byte lines, 64 processors.

4. Design padding to avoid false sharing for 4 threads updating adjacent counters.

---

## Key Concepts Summary

| Concept | Description |
|---------|-------------|
| Cache Coherence | Consistent view of shared data |
| Snooping | Broadcast-based, caches monitor bus |
| Directory | Centralized tracking of sharers |
| MESI | Modified, Exclusive, Shared, Invalid |
| False Sharing | Unrelated data in same cache line |
| Write Invalidate | Invalidate other copies on write |

---

## Exam Tips

1. **Know MESI states** - what each state means

2. **Trace state transitions** - common exam question

3. **Exclusive vs Shared** - Exclusive allows silent upgrade

4. **Directory overhead** - storage for sharer vectors

5. **Snooping scalability** - limited by bus bandwidth

6. **False sharing** - independent data, same line, bad performance

7. **Write-invalidate vs write-update** - invalidate more common
