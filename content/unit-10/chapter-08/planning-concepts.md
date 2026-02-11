---
title: "Planning Concepts"
lastUpdated: "2024-02-10"
---

# Planning Concepts

## Introduction

**Planning** in AI is the task of finding a sequence of actions that transforms an initial state into a goal state. It is a fundamental problem-solving approach used in robotics, game AI, scheduling, and automated reasoning.

> **Definition**: Planning is the process of deliberating about actions to achieve specific goals, given a model of the world and its dynamics.

## Classical Planning

### Assumptions of Classical Planning

```
Classical Planning Assumptions (Restrictive):

+--------------------------------------------------+
| 1. FINITE          | Finite number of states     |
+--------------------------------------------------+
| 2. FULLY OBSERVABLE| Agent knows current state   |
+--------------------------------------------------+
| 3. DETERMINISTIC   | Actions have predictable    |
|                    | outcomes                    |
+--------------------------------------------------+
| 4. STATIC          | World changes only by       |
|                    | agent's actions             |
+--------------------------------------------------+
| 5. DISCRETE        | Finite actions and states   |
+--------------------------------------------------+
| 6. SINGLE AGENT    | No other agents acting      |
+--------------------------------------------------+
```

### Planning vs Problem Solving

| Aspect | Search/Problem Solving | Planning |
|--------|------------------------|----------|
| **State Representation** | Atomic (black box) | Factored (predicates) |
| **Goal** | Goal test function | Logical formula |
| **Actions** | Successor function | Preconditions + Effects |
| **Solution** | Path in state space | Sequence of operators |
| **Approach** | State-space search | Plan-space search |

## State Representation

### Factored State Representation

```
State as a set of logical propositions:

World State:
+-------------------+
|     Table         |
|   +---+  +---+    |
|   | A |  | C |    |
|   +---+  +---+    |
|          +---+    |
|          | B |    |
|          +---+    |
+-------------------+

State Representation:
S = {On(A, Table),
     On(C, Table),
     On(B, C),
     Clear(A),
     Clear(B),
     HandEmpty}

Each proposition is either TRUE or FALSE
State is conjunction of all true propositions
```

### Closed World Assumption

```
Closed World Assumption (CWA):
- Any proposition not stated is assumed FALSE
- Only true facts need to be explicitly listed

State: {On(A,Table), Clear(A)}

Under CWA:
- On(A,Table) = TRUE (stated)
- Clear(A) = TRUE (stated)
- On(B,A) = FALSE (not stated)
- On(A,B) = FALSE (not stated)
```

## Actions and Operators

### Action Schema

```
Action Schema (Operator Template):

+------------------------------------------+
|  Action: Move(block, from, to)           |
+------------------------------------------+
|  Precondition:                           |
|    On(block, from)                       |
|    Clear(block)                          |
|    Clear(to)                             |
|    block != to                           |
+------------------------------------------+
|  Effect:                                 |
|    On(block, to)                         |
|    Clear(from)                           |
|    NOT On(block, from)                   |
|    NOT Clear(to)                         |
+------------------------------------------+

Precondition: What must be true to execute
Effect: How the world changes after execution
```

### Action Components

| Component | Description | Example |
|-----------|-------------|---------|
| **Name** | Action identifier | Move(B, C, A) |
| **Parameters** | Variables in action | block, from, to |
| **Preconditions** | Required conditions | Clear(B), On(B,C) |
| **Add List** | Facts made true | On(B,A) |
| **Delete List** | Facts made false | On(B,C), Clear(A) |

### Ground Actions

```
Action Schema (Template):
  Move(block, from, to)

Ground Actions (Instantiated):
  Move(A, Table, B)
  Move(A, Table, C)
  Move(B, A, Table)
  Move(B, A, C)
  Move(B, C, A)
  Move(B, C, Table)
  ... (all valid substitutions)

Ground action = Schema with all variables
                replaced by constants
```

## Planning Problem Definition

### Formal Definition

```
Planning Problem P = <S0, G, A>

Where:
  S0 = Initial state (set of propositions)
  G  = Goal state (conjunction of propositions)
  A  = Set of actions (operators)

Solution: Sequence of actions <a1, a2, ..., an>
          that transforms S0 to state satisfying G
```

### Example: Blocks World

```
Initial State S0:            Goal State G:
+-------------------+        +-------------------+
|     Table         |        |     Table         |
|   +---+  +---+    |        |       +---+       |
|   | A |  | C |    |        |       | A |       |
|   +---+  +---+    |        |       +---+       |
|          +---+    |        |       +---+       |
|          | B |    |        |       | B |       |
|          +---+    |        |       +---+       |
+-------------------+        |       +---+       |
                             |       | C |       |
                             |       +---+       |
                             +-------------------+

S0 = {On(A,Table), On(C,Table), On(B,C),
      Clear(A), Clear(B), HandEmpty}

G = {On(A,B), On(B,C)}

Find: Sequence of Move actions to achieve G
```

## Planning Approaches

### Forward Search (Progression)

```
Start from initial state, apply actions toward goal:

S0 ---a1---> S1 ---a2---> S2 ---a3---> ... ---> Sg

Algorithm: FORWARD-SEARCH
Input: Initial state S0, Goal G, Actions A
Output: Plan (sequence of actions)

1. frontier = {S0}
2. while frontier not empty:
   a. current = remove state from frontier
   b. if current satisfies G:
      return path to current
   c. for each action a applicable in current:
      - compute result state s' = apply(a, current)
      - add s' to frontier with path
3. return failure
```

### Backward Search (Regression)

```
Start from goal, regress backward to initial state:

S0 <---a3--- ... <---a2--- S2 <---a1--- G

Regression: Given goal G and action a
  regress(G, a) = (G - add(a)) U precond(a) U
                 (precond(a) intersect delete(a))

Advantage: Can be more focused (goal-directed)
```

### Plan-Space Search

```
Search through space of partial plans:

Null Plan --> Partial Plan 1 --> Partial Plan 2 --> ... --> Complete Plan

Operations:
1. Add action to plan
2. Add ordering constraint
3. Add causal link
4. Resolve threats

Used in: Partial Order Planning (POP)
```

## Planning Graphs

### Structure

```
Planning Graph alternates between state and action levels:

Level 0     Level 1        Level 2         Level 3
(State)     (Action)       (State)         (Action)

On(A,Tbl)----> Move(A,B) ----> On(A,B) ---->
    |              |              |
    v              v              v
On(B,C) -----> Noop --------> On(B,C) ---->
    |              |              |
    v              v              v
Clear(A) ----> Noop --------> Clear(A) --->
    |
    +---> Move(B,A) ----> On(B,A)

Propositions and actions connected by:
- Precondition edges (action needs proposition)
- Effect edges (action produces proposition)
```

### Mutual Exclusion (Mutex)

```
Two actions are mutex if:
1. Inconsistent effects: One deletes effect of other
2. Interference: One deletes precondition of other
3. Competing needs: Preconditions are mutex

Two propositions are mutex if:
1. One is negation of other
2. All ways to achieve them are mutex

Example:
Move(A,B) and Move(B,A) are mutex
  - Inconsistent: Both need Clear(A)/Clear(B)
```

## Complexity of Planning

### Computational Complexity

| Problem | Complexity |
|---------|------------|
| STRIPS planning | PSPACE-complete |
| Plan existence | PSPACE-complete |
| Shortest plan | NP-hard |
| Bounded plan existence | NP-complete |

### Why Planning is Hard

```
Complexity sources:

1. Large state space: 2^n for n propositions
2. Long plans: Exponential in plan length
3. Interactions: Actions may undo each other

Blocks World:
n blocks -> O(n!) possible arrangements
           -> Very large search space!
```

## Heuristics for Planning

### Common Heuristics

```
1. Goal Count Heuristic:
   h(s) = number of unsatisfied goal propositions

2. Level Heuristic (from Planning Graph):
   h(s) = first level where all goals appear
          (without mutex)

3. Ignore Delete List:
   h(s) = optimal plan length ignoring deletes
          (relaxed problem)

4. Max-pair Heuristic:
   h(s) = max of level costs for goal pairs
```

### Admissibility

```
Heuristic h is admissible if:
  h(s) <= h*(s) for all states s

Where h*(s) = true optimal cost

Admissible heuristics for planning:
- Planning graph level heuristic (max)
- Ignore delete list (with max)

Non-admissible but useful:
- Goal count (can overestimate)
```

## Summary

| Concept | Description |
|---------|-------------|
| **Planning** | Finding action sequence to achieve goals |
| **Classical Planning** | Deterministic, fully observable, finite |
| **State** | Set of true propositions (factored) |
| **Action** | Preconditions + Effects (add/delete) |
| **Forward Search** | Progress from initial to goal |
| **Backward Search** | Regress from goal to initial |
| **Planning Graph** | Layered structure for heuristics |

## Key Formulas

```
Planning Problem:
P = <S0, G, A>

Action Execution:
Result(s, a) = (s - delete(a)) U add(a)
               if precond(a) subset of s

Regression:
regress(G, a) = (G - add(a)) U precond(a)

Goal Count Heuristic:
h(s) = |G - s|
```

## Exam Tips

1. **State representation**: Always use predicate logic format

2. **Action format**: Know preconditions, add list, delete list

3. **Forward vs Backward**: Forward from initial, backward from goal

4. **Planning graph**: Understand levels and mutex relations

5. **Complexity**: Remember PSPACE-complete for STRIPS

6. **Common mistakes**:
   - Forgetting delete list in action effects
   - Not checking preconditions before applying action

## Practice Questions

1. **Define the Blocks World** planning problem with initial state On(A,B), On(B,Table) and goal On(B,A).

2. **List all applicable actions** in state {On(A,Table), On(B,Table), Clear(A), Clear(B)}.

3. **Apply forward search** to find a plan for stacking three blocks.

4. **Explain mutex relations** in planning graphs with examples.

5. **Compare forward and backward search** in planning. When is each preferred?

6. **Calculate the goal count heuristic** for a given state and goal.
