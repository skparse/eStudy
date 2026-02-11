---
title: PERT-CPM
lastUpdated: 2024-02-10
---

# PERT-CPM

## Introduction

**PERT** (Program Evaluation and Review Technique) and **CPM** (Critical Path Method) are project management techniques used to plan, schedule, and control complex projects. They help identify the critical activities that determine project duration.

## Key Concepts

### Activity vs Event

| Concept | Definition | Representation |
|---------|------------|----------------|
| **Activity** | A task that consumes time and resources | Arrow in network |
| **Event/Node** | A point in time marking start/end of activity | Circle in network |
| **Dummy Activity** | Logical connector with zero duration | Dashed arrow |

### Network Diagram

```
Activity-on-Arrow (AOA) Representation:

    [1]----A---->[2]----B---->[3]
                  |           /
                  C          D
                  |         /
                  v        /
                 [4]------>[5]

Node [1] = Start
Arrows = Activities with durations
Nodes = Events (milestones)
```

## PERT vs CPM

| Aspect | PERT | CPM |
|--------|------|-----|
| **Time Estimates** | Three estimates (probabilistic) | Single estimate (deterministic) |
| **Focus** | Research & Development projects | Construction & routine projects |
| **Duration** | Uncertain | Known |
| **Activity Times** | a, m, b (optimistic, most likely, pessimistic) | Fixed duration |

### PERT Time Estimates

```
Expected Time (te) = (a + 4m + b) / 6

Variance = [(b - a) / 6]^2

Where:
a = Optimistic time (best case)
m = Most likely time (normal case)
b = Pessimistic time (worst case)
```

## Network Construction Rules

1. Each activity is represented by one and only one arrow
2. No two activities can have the same start and end nodes
3. Before an activity can begin, all preceding activities must be complete
4. Arrows represent logical precedence, not time scale
5. The network should have only one start and one end node

### Dummy Activities

Used when:
- Two activities have same start and end nodes
- To show logical dependencies without implying resource usage

```
Without Dummy (WRONG):          With Dummy (CORRECT):

[1]====A====>[2]               [1]----A---->[2]
[1]====B====>[2]                |            |
                                B        (dummy)
                                |            |
                                v            v
                               [3]<---------[4]
```

## Forward Pass and Backward Pass

### Forward Pass (Earliest Times)

Calculate **Earliest Start (ES)** and **Earliest Finish (EF)** times.

```
ES(j) = max{EF of all predecessors}
EF(i) = ES(i) + Duration(i)

Start from first node (ES = 0)
Move forward through network
```

### Backward Pass (Latest Times)

Calculate **Latest Start (LS)** and **Latest Finish (LF)** times.

```
LF(i) = min{LS of all successors}
LS(i) = LF(i) - Duration(i)

Start from last node (LF = Project Duration)
Move backward through network
```

## Float/Slack Time

### Types of Float

| Float Type | Formula | Meaning |
|------------|---------|---------|
| **Total Float (TF)** | LS - ES or LF - EF | Max delay without delaying project |
| **Free Float (FF)** | ES(successor) - EF | Max delay without delaying successor |
| **Independent Float** | ES(succ) - LF(pred) - Duration | Float regardless of predecessors/successors |

### Float Calculation

```
For Activity A:
+--------+--------+--------+
|   ES   |Duration|   EF   |
+--------+--------+--------+
|   LS   | Float  |   LF   |
+--------+--------+--------+

Total Float = LS - ES = LF - EF
```

## Critical Path

### Definition

The **Critical Path** is the longest path through the network, determining the minimum project duration.

### Properties

- Activities on critical path have **Total Float = 0**
- Any delay in critical activity delays the entire project
- There may be multiple critical paths
- Project duration = Length of critical path

### Finding Critical Path

1. Perform forward pass (find ES, EF)
2. Perform backward pass (find LS, LF)
3. Calculate Total Float for each activity
4. Critical path includes all activities with TF = 0

## Complete Example

### Given Project Data

| Activity | Predecessor | Duration |
|----------|-------------|----------|
| A | - | 3 |
| B | - | 4 |
| C | A | 2 |
| D | A | 5 |
| E | B | 3 |
| F | C, E | 4 |
| G | D | 2 |
| H | F, G | 3 |

### Network Diagram

```
         +--C(2)--+
        /          \
[1]--A(3)--+        +--F(4)--+
        \          /          \
         +--D(5)--+            +--H(3)--[6]
                   \          /
[1]--B(4)--E(3)-----+--G(2)--+
```

### Forward Pass

| Activity | ES | Duration | EF |
|----------|-----|----------|-----|
| A | 0 | 3 | 3 |
| B | 0 | 4 | 4 |
| C | 3 | 2 | 5 |
| D | 3 | 5 | 8 |
| E | 4 | 3 | 7 |
| F | 7 | 4 | 11 |
| G | 8 | 2 | 10 |
| H | 11 | 3 | 14 |

Project Duration = 14

### Backward Pass

| Activity | LF | Duration | LS | TF |
|----------|-----|----------|-----|-----|
| H | 14 | 3 | 11 | 0 |
| G | 11 | 2 | 9 | 1 |
| F | 11 | 4 | 7 | 0 |
| E | 7 | 3 | 4 | 0 |
| D | 9 | 5 | 4 | 1 |
| C | 7 | 2 | 5 | 2 |
| B | 4 | 4 | 0 | 0 |
| A | 4 | 3 | 1 | 1 |

### Critical Path

Activities with TF = 0: **B -> E -> F -> H**

Critical Path Length = 4 + 3 + 4 + 3 = **14**

## PERT Probability Analysis

### Project Completion Probability

For critical path activities:
- Project Expected Time = Sum of te for critical activities
- Project Variance = Sum of variances for critical activities
- Project Standard Deviation = sqrt(Project Variance)

### Z-Score Calculation

```
Z = (T - Te) / sigma

Where:
T = Target completion time
Te = Expected project time
sigma = Project standard deviation
```

### Example

If Te = 14 weeks, Variance = 4, and we want P(Complete by 16 weeks):

```
sigma = sqrt(4) = 2
Z = (16 - 14) / 2 = 1.0

From Z-table: P(Z < 1.0) = 0.8413 = 84.13%
```

## Crashing (Time-Cost Trade-off)

### Concept

**Crashing** reduces project duration by allocating additional resources to critical activities.

### Crash Cost Slope

```
Cost Slope = (Crash Cost - Normal Cost) / (Normal Time - Crash Time)
```

### Crashing Procedure

1. Identify critical path
2. Find activity on critical path with lowest cost slope
3. Crash this activity (reduce duration)
4. Recalculate critical path
5. Repeat until desired duration reached or no more crashing possible

### Example Table

| Activity | Normal Time | Crash Time | Normal Cost | Crash Cost | Cost Slope |
|----------|-------------|------------|-------------|------------|------------|
| A | 5 | 3 | 500 | 900 | 200/day |
| B | 4 | 2 | 400 | 600 | 100/day |
| C | 3 | 2 | 300 | 450 | 150/day |

Crash B first (lowest slope), then C, then A.

## Quick Reference

### Key Formulas

| Formula | Expression |
|---------|------------|
| Expected Time (PERT) | te = (a + 4m + b) / 6 |
| Variance (PERT) | sigma^2 = [(b-a)/6]^2 |
| Total Float | TF = LS - ES = LF - EF |
| Free Float | FF = ES(successor) - EF |
| Z-Score | Z = (T - Te) / sigma |
| Cost Slope | (Crash Cost - Normal Cost) / (Normal Time - Crash Time) |

### Critical Path Characteristics

- Longest path through network
- Determines project duration
- All activities have zero total float
- Must be completed on time to meet deadline

## Exam Tips

1. **Network drawing:**
   - Use dummy activities to show dependencies without duration
   - Ensure single start and end nodes

2. **Forward/Backward pass:**
   - Forward: ES = max of predecessor EFs
   - Backward: LF = min of successor LSs

3. **Float calculation:**
   - TF = 0 for critical activities
   - Free Float <= Total Float always

4. **PERT time estimates:**
   - Remember: (a + 4m + b) / 6
   - Beta distribution assumption

5. **Critical path identification:**
   - Check all paths; longest one is critical
   - Activities with TF = 0

6. **Crashing strategy:**
   - Always crash activity with lowest cost slope first
   - Recalculate critical path after each crash
   - Multiple critical paths may emerge

## Common Exam Question Types

**Type 1:** Draw network diagram from activity data
- Identify dependencies
- Use dummy activities where needed

**Type 2:** Find critical path and project duration
- Forward pass, backward pass
- Identify TF = 0 activities

**Type 3:** Calculate floats
- Total float, free float, independent float

**Type 4:** PERT probability questions
- Calculate expected time and variance
- Use Z-score for probability

**Type 5:** Time-cost trade-off (Crashing)
- Calculate cost slopes
- Determine optimal crashing sequence

**Type 6:** Calculate expected project completion time
- Sum of expected times on critical path
