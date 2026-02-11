---
title: "Partial Order Planning"
lastUpdated: "2024-02-10"
---

# Partial Order Planning (POP)

## Introduction

**Partial Order Planning (POP)** is a planning approach that creates plans without committing to a specific order of actions until necessary. It overcomes limitations of linear (total order) planners like basic STRIPS.

> **Key Insight**: Instead of fixing action order upfront, POP maintains ordering constraints and commits to specific orderings only when required.

## Total Order vs Partial Order Plans

### Comparison

```
Total Order Plan (Linear):
+--------+     +--------+     +--------+     +--------+
| Action |---->| Action |---->| Action |---->| Action |
|   1    |     |   2    |     |   3    |     |   4    |
+--------+     +--------+     +--------+     +--------+

Partial Order Plan (POP):
+--------+           +--------+
| Action |----+      | Action |
|   1    |    |      |   3    |
+--------+    |      +--------+
              |           |
              v           v
         +--------+  +--------+
         | Action |  | Action |
         |   2    |  |   4    |
         +--------+  +--------+

Actions 1,3 can execute in any order
Actions 2,4 must follow their predecessors
```

### Advantages of POP

| Feature | Total Order | Partial Order |
|---------|-------------|---------------|
| **Flexibility** | Fixed sequence | Multiple valid orderings |
| **Parallelism** | No | Yes (unordered actions) |
| **Commitment** | Early | Late (least commitment) |
| **Backtracking** | More | Less |
| **Handles Sussman** | Poorly | Well |

## POP Components

### Plan Representation

```
Partial Order Plan P = <A, O, L, OC>

Where:
  A  = Set of actions (including Start and Finish)
  O  = Ordering constraints (a < b means a before b)
  L  = Causal links (a --p--> b means a achieves p for b)
  OC = Open conditions (preconditions not yet supported)

Initial Plan:
A  = {Start, Finish}
O  = {Start < Finish}
L  = {}
OC = preconditions of Finish (= Goal)

+-------+                   +--------+
| Start |------------------>| Finish |
+-------+                   +--------+
   All initial state facts      Needs all goals
```

### Causal Links

```
Causal Link: A1 --p--> A2

Meaning: Action A1 achieves proposition p
         which is needed by Action A2

         +--------+    p    +--------+
         |   A1   |-------->|   A2   |
         +--------+         +--------+
         adds p             needs p

Example:
Pickup(A) --Holding(A)--> Stack(A,B)

Pickup(A) achieves Holding(A) needed by Stack(A,B)
```

### Ordering Constraints

```
Ordering Constraint: A1 < A2

Meaning: A1 must execute before A2

Transitive:
If A1 < A2 and A2 < A3, then A1 < A3

+--------+     +--------+     +--------+
|   A1   |---->|   A2   |---->|   A3   |
+--------+     +--------+     +--------+

Implicit orderings from causal links:
If A1 --p--> A2, then A1 < A2
```

## Threats and Resolution

### What is a Threat?

```
Threat: Action that might destroy a causal link

Causal Link: A1 --p--> A2

Threat: Action A3 that deletes p

       +--------+    p    +--------+
       |   A1   |-------->|   A2   |
       +--------+         +--------+
             ^
             |
       +-----+-----+
       |    A3     |  deletes p
       +-----------+

If A3 executes between A1 and A2, it breaks the link!
```

### Threat Resolution Methods

```
Method 1: PROMOTION
Place threatening action BEFORE the causal link

       +--------+    p    +--------+
   +-->|   A1   |-------->|   A2   |
   |   +--------+         +--------+
   |
+--+-------+
|    A3    |  (executes before A1)
+----------+

Add constraint: A3 < A1


Method 2: DEMOTION
Place threatening action AFTER the causal link

       +--------+    p    +--------+
       |   A1   |-------->|   A2   |---+
       +--------+         +--------+   |
                                       |
                          +----------+ |
                          |    A3    |<+
                          +----------+

Add constraint: A2 < A3


Method 3: CONFRONTATION (if applicable)
Add precondition that prevents A3 from being applicable
(Less common, domain-specific)
```

## POP Algorithm

### Basic Algorithm

```
Algorithm: PARTIAL-ORDER-PLANNER

Input: Initial state, Goal conditions
Output: Partial order plan or failure

function POP():
    // Initialize plan
    plan.actions = {Start, Finish}
    plan.orderings = {Start < Finish}
    plan.links = {}
    plan.open = preconditions(Finish)

    while plan.open is not empty:
        // Select open condition
        select <p, Aneed> from plan.open

        // Choose action to achieve p
        choose Aadd that achieves p
        if Aadd is new:
            add Aadd to plan.actions
            add plan.orderings: Start < Aadd < Finish
            add preconditions(Aadd) to plan.open

        // Add causal link
        add causal link: Aadd --p--> Aneed
        add ordering: Aadd < Aneed

        // Resolve threats
        for each action At that threatens any causal link:
            choose to promote or demote At
            add appropriate ordering constraint
            if inconsistent:
                backtrack

        remove <p, Aneed> from plan.open

    return plan
```

### Detailed Algorithm Steps

```
Step 1: INITIALIZATION
+-------+                  +--------+
| Start |----------------->| Finish |
+-------+                  +--------+
   |                           ^
   | produces initial state    | needs goals
   v                           |
   Open conditions = Goals (unsupported preconditions)


Step 2: SELECT OPEN CONDITION
Choose an unsupported precondition <p, Aneed>
Example: <Clear(B), Stack(A,B)>


Step 3: CHOOSE ACTION
Find action that adds p:
- Existing action in plan, OR
- New action from operators

Add causal link and ordering


Step 4: RESOLVE THREATS
For each new/existing action that might threaten
any causal link, add promotion or demotion


Step 5: REPEAT until no open conditions

Step 6: RETURN plan
```

## Example: Blocks World with POP

### Problem

```
Initial State:              Goal:
+---+  +---+                +---+
| A |  | B |                | A |
+---+  +---+                +-+-+
===Table===                 | B |
                            +---+
                            =Table=

Initial = {On(A,Table), On(B,Table), Clear(A), Clear(B), ArmEmpty}
Goal = {On(A,B)}
```

### Solution Steps

```
Step 1: Initialize
Actions: {Start, Finish}
Orderings: {Start < Finish}
Open: {<On(A,B), Finish>}

       +-------+           +--------+
       | Start |---------->| Finish |
       +-------+           +--------+
                           needs On(A,B)


Step 2: Achieve On(A,B)
Choose Stack(A,B) to achieve On(A,B)
Add causal link: Stack(A,B) --On(A,B)--> Finish

       +-------+     +----------+     +--------+
       | Start |---->| Stack    |---->| Finish |
       +-------+     | (A,B)    |     +--------+
                     +----------+
                     needs: Holding(A), Clear(B)

Open: {<Holding(A), Stack(A,B)>, <Clear(B), Stack(A,B)>}


Step 3: Achieve Holding(A)
Choose Pickup(A)
Add: Pickup(A) --Holding(A)--> Stack(A,B)

       +-------+     +----------+     +----------+     +--------+
       | Start |---->| Pickup   |---->| Stack    |---->| Finish |
       +-------+     | (A)      |     | (A,B)    |     +--------+
                     +----------+     +----------+

Open: {<Clear(B), Stack(A,B)>,
       <On(A,Table), Pickup(A)>,
       <Clear(A), Pickup(A)>,
       <ArmEmpty, Pickup(A)>}


Step 4: Achieve Clear(B)
Start has Clear(B) in initial state
Add: Start --Clear(B)--> Stack(A,B)

Check for threats: Does Pickup(A) delete Clear(B)? NO
No threat resolution needed.


Step 5: Achieve remaining preconditions
Start has On(A,Table), Clear(A), ArmEmpty
Add causal links from Start

Final Plan:
       +-------+     +----------+     +----------+     +--------+
       | Start |---->| Pickup   |---->| Stack    |---->| Finish |
       +-------+     | (A)      |     | (A,B)    |     +--------+
         |           +----------+     +----------+         ^
         |                                |                |
         +------------Clear(B)------------+                |
         +------------On(A,Table)------->Pickup            |
         +------------Clear(A)---------->Pickup            |
         +------------ArmEmpty---------->Pickup            |
         +----------------------------------------------On(A,B)

Plan: Pickup(A) < Stack(A,B)
```

## Sussman Anomaly Solution

### Problem Setup

```
Initial:        Goal:
  C               A
  A  B            B
=Table=           C
                =Table=

Initial = {On(C,A), On(A,Table), On(B,Table),
           Clear(C), Clear(B), ArmEmpty}
Goal = {On(A,B), On(B,C)}
```

### POP Solution

```
Step 1: Open conditions = {On(A,B), On(B,C)}

Step 2: Choose to achieve On(A,B)
Use Stack(A,B)
Needs: Holding(A), Clear(B)

Step 3: Choose to achieve On(B,C)
Use Stack(B,C)
Needs: Holding(B), Clear(C)

Step 4: Achieve Holding(A)
C is on A, so use Unstack(C,A) first
Then Pickup(A)

Step 5: Achieve Holding(B)
Use Pickup(B)

Step 6: Achieve Clear(C)
Need to move C off A first - already planning this!

Step 7: Check for threats
Pickup(A) deletes ArmEmpty needed by Pickup(B)
Stack(B,C) deletes Clear(C) needed by... nothing
Stack(A,B) deletes Clear(B) - threaten Stack(B,C)?

Resolution:
If Stack(A,B) threatens Stack(B,C)'s need for Clear(B):
  DEMOTE Stack(A,B): Add Stack(B,C) < Stack(A,B)

Final Ordering:
Unstack(C,A) < Putdown(C) < Pickup(B) < Stack(B,C) < Pickup(A) < Stack(A,B)

                    +----------+     +---------+
               +--->| Pickup   |---->| Stack   |---+
               |    | (B)      |     | (B,C)   |   |
+-------+      |    +----------+     +---------+   |    +--------+
| Start |------+                                   +--->| Finish |
+-------+      |    +----------+     +---------+   |    +--------+
               +--->| Unstack  |---->| Putdown |   |
               |    | (C,A)    |     | (C)     |   |
               |    +----------+     +---------+   |
               |                          |        |
               |    +----------+     +---------+   |
               +--->| Pickup   |---->| Stack   |---+
                    | (A)      |     | (A,B)   |
                    +----------+     +---------+
```

## Summary

| Concept | Description |
|---------|-------------|
| **POP** | Planning without fixed action order |
| **Causal Link** | A1 --p--> A2: A1 provides p for A2 |
| **Threat** | Action that might break causal link |
| **Promotion** | Put threatening action before link |
| **Demotion** | Put threatening action after link |
| **Open Condition** | Unsupported precondition |
| **Least Commitment** | Only order when necessary |

## Key Concepts

```
Plan Representation:
P = <Actions, Orderings, Links, OpenConditions>

Causal Link:
Aadd --p--> Aneed

Threat:
Athreat deletes p where Aadd --p--> Aneed exists
and Aadd < Athreat < Aneed is possible

Resolution:
Promotion: Athreat < Aadd
Demotion: Aneed < Athreat
```

## Exam Tips

1. **Causal links**: Always draw them showing which action achieves what for whom

2. **Threat identification**: Look for actions that delete a condition in any causal link

3. **Resolution choice**: Promotion puts threat early, demotion puts threat late

4. **Sussman Anomaly**: POP handles it by not committing to goal order

5. **Start and Finish**: Start produces initial state, Finish needs goals

6. **Open conditions**: Track what still needs to be achieved

## Practice Questions

1. **Define a partial order plan** and explain its components (A, O, L, OC).

2. **Given a causal link** Stack(A,B) --On(A,B)--> Finish, identify if Pickup(B) is a threat and how to resolve it.

3. **Trace POP algorithm** for achieving On(A,B), On(B,C) from On(A,Table), On(B,Table), On(C,Table).

4. **Explain how POP handles** the Sussman Anomaly differently from linear planners.

5. **Draw the final partial order plan** for a given blocks world problem showing all causal links.

6. **Compare promotion and demotion**. When would you prefer one over the other?
