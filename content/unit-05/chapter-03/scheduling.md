---
title: "CPU Scheduling"
lastUpdated: "2026-02-10"
---

# CPU Scheduling

## Introduction

**CPU Scheduling** is the process of selecting which process from the ready queue should be allocated the CPU. The scheduler is the OS component that makes this decision.

```
Ready Queue                 CPU
+-------+                 +-----+
| P1    |                 |     |
| P2    |---Scheduler---->| CPU |---> Running Process
| P3    |                 |     |
| P4    |                 +-----+
+-------+

Which process should run next?
```

## Scheduling Objectives

| Objective | Description |
|-----------|-------------|
| CPU Utilization | Keep CPU busy (ideally 40-90%) |
| Throughput | Maximize processes completed per time |
| Turnaround Time | Minimize total time from submission to completion |
| Waiting Time | Minimize time spent in ready queue |
| Response Time | Minimize time from request to first response |

## Scheduling Criteria Formulas

```
Turnaround Time = Completion Time - Arrival Time

Waiting Time = Turnaround Time - Burst Time

Response Time = First CPU Time - Arrival Time

Throughput = Number of Processes Completed / Total Time
```

## Types of Scheduling

### 1. Non-Preemptive (Cooperative)

```
Process P1 starts          P1 completes, P2 starts
     |                              |
     v                              v
+----+----+----+----+----+----+----+----+----+
| P1 | P1 | P1 | P1 | P1 | P1 | P2 | P2 | P2 |
+----+----+----+----+----+----+----+----+----+

P1 runs until completion or voluntary yield
No interruption allowed!
```

### 2. Preemptive

```
P1 runs      Higher priority P2 arrives
   |                |
   v                v
+----+----+----+----+----+----+----+----+----+
| P1 | P1 | P2 | P2 | P2 | P1 | P1 | P1 | P1 |
+----+----+----+----+----+----+----+----+----+

P1 can be interrupted when P2 arrives
```

| Feature | Non-Preemptive | Preemptive |
|---------|---------------|------------|
| Interruption | Not allowed | Allowed |
| Response | Slower | Faster |
| Overhead | Lower | Higher |
| Starvation | Possible | Less likely |

---

## Scheduling Algorithms

## 1. First-Come, First-Served (FCFS)

Processes are executed in the order they arrive.

### Algorithm
```
1. Process arriving first gets CPU first
2. Non-preemptive
3. Uses FIFO queue
```

### Example 1

| Process | Arrival Time | Burst Time |
|---------|-------------|------------|
| P1 | 0 | 24 |
| P2 | 0 | 3 |
| P3 | 0 | 3 |

**Gantt Chart:**
```
+------------------------+-----+-----+
|          P1            | P2  | P3  |
+------------------------+-----+-----+
0                       24    27    30
```

**Calculations:**

| Process | Completion | Turnaround | Waiting |
|---------|------------|------------|---------|
| P1 | 24 | 24-0=24 | 24-24=0 |
| P2 | 27 | 27-0=27 | 27-3=24 |
| P3 | 30 | 30-0=30 | 30-3=27 |
| **Avg** | | **27** | **17** |

### Example 2 (Different Order)

Same processes but order: P2, P3, P1

**Gantt Chart:**
```
+-----+-----+------------------------+
| P2  | P3  |          P1            |
+-----+-----+------------------------+
0     3     6                       30
```

| Process | Completion | Turnaround | Waiting |
|---------|------------|------------|---------|
| P2 | 3 | 3 | 0 |
| P3 | 6 | 6 | 3 |
| P1 | 30 | 30 | 6 |
| **Avg** | | **13** | **3** |

**Convoy Effect:** Short processes wait behind long ones!

---

## 2. Shortest Job First (SJF)

Process with shortest burst time is selected next.

### Non-Preemptive SJF

### Example

| Process | Arrival Time | Burst Time |
|---------|-------------|------------|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

**Execution Order:**
```
At t=0: Only P1 available -> P1 runs (0-7)
At t=7: P2, P3, P4 available
        P3 has shortest (1) -> P3 runs (7-8)
At t=8: P2, P4 available
        P2 has shortest (4) -> P2 runs (8-12)
At t=12: Only P4 -> P4 runs (12-16)
```

**Gantt Chart:**
```
+-----------+---+--------+--------+
|    P1     |P3 |   P2   |   P4   |
+-----------+---+--------+--------+
0           7   8       12       16
```

**Calculations:**

| Process | Arrival | Burst | Completion | Turnaround | Waiting |
|---------|---------|-------|------------|------------|---------|
| P1 | 0 | 7 | 7 | 7 | 0 |
| P2 | 2 | 4 | 12 | 10 | 6 |
| P3 | 4 | 1 | 8 | 4 | 3 |
| P4 | 5 | 4 | 16 | 11 | 7 |
| **Avg** | | | | **8** | **4** |

---

### Preemptive SJF (Shortest Remaining Time First - SRTF)

### Example

| Process | Arrival Time | Burst Time |
|---------|-------------|------------|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

**Step-by-step Execution:**
```
t=0: P1 arrives, starts (remaining: 7)
t=2: P2 arrives (remaining: 4)
     P1 remaining: 5 > P2 remaining: 4
     Preempt P1, run P2
t=4: P3 arrives (remaining: 1)
     P2 remaining: 2 > P3 remaining: 1
     Preempt P2, run P3
t=5: P3 completes, P4 arrives (remaining: 4)
     P2 remaining: 2 < P4 remaining: 4
     Run P2
t=7: P2 completes
     P1 remaining: 5 > P4 remaining: 4
     Run P4
t=11: P4 completes, run P1
t=16: P1 completes
```

**Gantt Chart:**
```
+----+----+---+----+--------+---------+
| P1 | P2 |P3 | P2 |   P4   |    P1   |
+----+----+---+----+--------+---------+
0    2    4   5    7       11        16
```

**Calculations:**

| Process | Arrival | Burst | Completion | Turnaround | Waiting |
|---------|---------|-------|------------|------------|---------|
| P1 | 0 | 7 | 16 | 16 | 9 |
| P2 | 2 | 4 | 7 | 5 | 1 |
| P3 | 4 | 1 | 5 | 1 | 0 |
| P4 | 5 | 4 | 11 | 6 | 2 |
| **Avg** | | | | **7** | **3** |

---

## 3. Priority Scheduling

Process with highest priority is selected. (Lower number = higher priority in this example)

### Example (Non-Preemptive)

| Process | Arrival Time | Burst Time | Priority |
|---------|-------------|------------|----------|
| P1 | 0 | 10 | 3 |
| P2 | 0 | 1 | 1 |
| P3 | 0 | 2 | 4 |
| P4 | 0 | 1 | 5 |
| P5 | 0 | 5 | 2 |

**Execution Order:** P2 (pri=1) -> P5 (pri=2) -> P1 (pri=3) -> P3 (pri=4) -> P4 (pri=5)

**Gantt Chart:**
```
+---+-------+--------------+----+---+
|P2 |  P5   |      P1      | P3 |P4 |
+---+-------+--------------+----+---+
0   1       6             16   18  19
```

**Calculations:**

| Process | Priority | Burst | Completion | Turnaround | Waiting |
|---------|----------|-------|------------|------------|---------|
| P1 | 3 | 10 | 16 | 16 | 6 |
| P2 | 1 | 1 | 1 | 1 | 0 |
| P3 | 4 | 2 | 18 | 18 | 16 |
| P4 | 5 | 1 | 19 | 19 | 18 |
| P5 | 2 | 5 | 6 | 6 | 1 |
| **Avg** | | | | **12** | **8.2** |

### Starvation Problem

```
High priority processes keep arriving:
+---+---+---+---+---+---+...
|H1 |H2 |H3 |H4 |H5 |H6 |...  High priority
+---+---+---+---+---+---+...

Low priority process:
+-------------------------------------------+
|              L1 (waiting forever!)        |
+-------------------------------------------+
```

**Solution: Aging** - Gradually increase priority of waiting processes

---

## 4. Round Robin (RR)

Each process gets a fixed time quantum, then moves to end of queue.

### Example

| Process | Arrival Time | Burst Time |
|---------|-------------|------------|
| P1 | 0 | 5 |
| P2 | 0 | 3 |
| P3 | 0 | 1 |
| P4 | 0 | 7 |

**Time Quantum = 2**

**Step-by-step Execution:**
```
Ready Queue: [P1, P2, P3, P4]

t=0-2:  P1 runs for 2 (remaining: 3)
        Queue: [P2, P3, P4, P1]

t=2-4:  P2 runs for 2 (remaining: 1)
        Queue: [P3, P4, P1, P2]

t=4-5:  P3 runs for 1 (COMPLETE)
        Queue: [P4, P1, P2]

t=5-7:  P4 runs for 2 (remaining: 5)
        Queue: [P1, P2, P4]

t=7-9:  P1 runs for 2 (remaining: 1)
        Queue: [P2, P4, P1]

t=9-10: P2 runs for 1 (COMPLETE)
        Queue: [P4, P1]

t=10-12: P4 runs for 2 (remaining: 3)
         Queue: [P1, P4]

t=12-13: P1 runs for 1 (COMPLETE)
         Queue: [P4]

t=13-15: P4 runs for 2 (remaining: 1)
         Queue: [P4]

t=15-16: P4 runs for 1 (COMPLETE)
```

**Gantt Chart:**
```
+----+----+---+----+----+---+----+---+----+---+
| P1 | P2 |P3 | P4 | P1 |P2 | P4 |P1 | P4 |P4 |
+----+----+---+----+----+---+----+---+----+---+
0    2    4   5    7    9  10   12  13   15  16
```

**Calculations:**

| Process | Burst | Completion | Turnaround | Waiting |
|---------|-------|------------|------------|---------|
| P1 | 5 | 13 | 13 | 8 |
| P2 | 3 | 10 | 10 | 7 |
| P3 | 1 | 5 | 5 | 4 |
| P4 | 7 | 16 | 16 | 9 |
| **Avg** | | | **11** | **7** |

### Effect of Time Quantum

```
Small Quantum (q=1):           Large Quantum (q=100):
+--+--+--+--+--+--+--+         +----------+----------+
|P1|P2|P3|P1|P2|P1|P1|         |    P1    |    P2    |
+--+--+--+--+--+--+--+         +----------+----------+

Many context switches!          Like FCFS
High overhead                   Poor response time

Optimal: q should be larger than 80% of CPU bursts
```

---

## 5. Multilevel Queue Scheduling

Multiple queues with different priorities and scheduling algorithms.

```
+----------------------------------------------------+
|     HIGH PRIORITY                                   |
|  +-------------------------------------------+     |
|  | System Processes Queue      (Priority)    |--+  |
|  +-------------------------------------------+  |  |
|                                                 |  |
|  +-------------------------------------------+  |  |
|  | Interactive Processes Queue (RR, q=4)     |--+->CPU
|  +-------------------------------------------+  |  |
|                                                 |  |
|  +-------------------------------------------+  |  |
|  | Batch Processes Queue       (FCFS)        |--+  |
|  +-------------------------------------------+     |
|     LOW PRIORITY                                   |
+----------------------------------------------------+

Lower queues only run when higher queues empty
```

### Example Configuration

| Queue | Type | Algorithm | Priority |
|-------|------|-----------|----------|
| Q1 | Real-time | Priority | Highest |
| Q2 | System | Priority | High |
| Q3 | Interactive | Round Robin | Medium |
| Q4 | Batch | FCFS | Low |

---

## 6. Multilevel Feedback Queue (MLFQ)

Processes can move between queues based on behavior.

```
Q0 (highest priority, quantum=8)
+--------+--------+--------+
| New processes enter here  |
+--------+--------+--------+
    |         |
    | timeout | complete in quantum
    v         v
Q1 (medium priority, quantum=16)        CPU done
+--------+--------+--------+
| Demoted from Q0           |
+--------+--------+--------+
    |         |
    | timeout | complete in quantum
    v         v
Q2 (lowest priority, FCFS)              CPU done
+--------+--------+--------+
| Long CPU-bound processes  |
+--------+--------+--------+
```

### MLFQ Rules

1. New jobs enter highest priority queue
2. If job uses entire quantum, demote to lower queue
3. If job releases CPU before quantum expires, stay in same queue
4. Periodically boost all jobs to top queue (prevent starvation)

### Example

| Process | Arrival | Burst |
|---------|---------|-------|
| P1 | 0 | 20 |
| P2 | 0 | 5 |

**Queue configuration:**
- Q0: RR with q=4
- Q1: RR with q=8
- Q2: FCFS

**Execution:**
```
t=0:  P1, P2 in Q0
      P1 runs for 4 (uses full quantum -> demote to Q1)

t=4:  P2 runs for 4 (uses full quantum -> demote to Q1)

t=8:  Q0 empty, run Q1
      P1 runs for 8 (uses full quantum -> demote to Q2)

t=16: P2 runs for 1 (P2 complete!)

t=17: Q1 empty, run Q2
      P1 runs for 8 (P1 complete at t=25)
```

**Gantt Chart:**
```
+------+------+----------+---+----------+
|  P1  |  P2  |    P1    |P2 |    P1    |
+------+------+----------+---+----------+
0      4      8         16  17         25
  Q0     Q0       Q1      Q1     Q2
```

---

## Algorithm Comparison

### Example Problem

| Process | Arrival | Burst |
|---------|---------|-------|
| P1 | 0 | 8 |
| P2 | 1 | 4 |
| P3 | 2 | 9 |
| P4 | 3 | 5 |

### Results Comparison

| Algorithm | Avg Turnaround | Avg Waiting |
|-----------|---------------|-------------|
| FCFS | 16.25 | 9.75 |
| SJF (Non-Preemptive) | 13.0 | 6.5 |
| SRTF (Preemptive SJF) | 11.5 | 5.0 |
| RR (q=4) | 15.5 | 9.0 |

---

## Summary Table

| Algorithm | Preemptive | Advantages | Disadvantages |
|-----------|------------|------------|---------------|
| FCFS | No | Simple | Convoy effect |
| SJF | No | Optimal avg wait | Starvation possible |
| SRTF | Yes | Better response | High overhead |
| Priority | Both | Important jobs first | Starvation |
| RR | Yes | Fair, good response | High context switch |
| MLFQ | Yes | Adaptive | Complex |

## Key Formulas

```
Turnaround Time (TAT) = Completion Time - Arrival Time

Waiting Time (WT) = Turnaround Time - Burst Time
                  = Completion Time - Arrival Time - Burst Time

Response Time (RT) = First CPU Time - Arrival Time

Average TAT = Sum of all TAT / Number of processes

Average WT = Sum of all WT / Number of processes

CPU Utilization = (Total Burst Time / Total Time) x 100%

Throughput = Number of processes / Total Time
```

## Key Takeaways

1. **FCFS** is simple but suffers from convoy effect
2. **SJF** minimizes average waiting time but may cause starvation
3. **Priority scheduling** ensures important processes run first
4. **Round Robin** provides fair CPU sharing and good response
5. **Time quantum** choice affects RR performance significantly
6. **Multilevel Queue** separates processes by type
7. **MLFQ** adapts to process behavior dynamically
