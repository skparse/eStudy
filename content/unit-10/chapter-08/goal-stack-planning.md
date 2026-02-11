---
title: "Goal Stack Planning"
lastUpdated: "2024-02-10"
---

# Goal Stack Planning

## Introduction

**Goal Stack Planning** is a linear planning technique that uses a stack data structure to manage goals and subgoals. It was one of the first AI planning methods and forms the basis of means-end analysis.

> **Key Concept**: Goals are pushed onto a stack and achieved one at a time. When an action's precondition is not met, it becomes a subgoal pushed onto the stack.

## Basic Concept

### Goal Stack Structure

```
Goal Stack: LIFO (Last In, First Out) structure

+------------------+
|   Current Goal   |  <-- Top (work on this first)
+------------------+
|   Subgoal 1      |
+------------------+
|   Subgoal 2      |
+------------------+
|       ...        |
+------------------+
|   Main Goal      |  <-- Bottom
+------------------+

Operations:
- PUSH: Add goal to top of stack
- POP: Remove and return top goal
- PEEK: Look at top goal without removing
```

### Planning Process

```
Goal Stack Planning Process:

1. Push main goal(s) onto stack

2. While stack is not empty:
   a. PEEK at top of stack

   b. If top is a conjunctive goal (G1 AND G2):
      - POP it
      - PUSH G1 and G2 separately

   c. If top is a simple goal:
      - If already satisfied in current state:
        - POP it (done!)
      - Else:
        - Find operator that achieves it
        - POP the goal
        - PUSH the operator
        - PUSH operator's preconditions

   d. If top is an operator:
      - If preconditions satisfied:
        - POP operator
        - EXECUTE operator
        - Update current state
      - Else:
        - (Should not happen if algorithm is correct)

3. Return sequence of executed operators as plan
```

## Algorithm

### Formal Algorithm

```
Algorithm: GOAL-STACK-PLANNER

Input: Initial state S0, Goal G, Operators O
Output: Plan P (sequence of operators)

function GoalStackPlanner(S0, G, O):
    state = S0
    plan = []
    stack = new Stack()

    stack.push(G)           // Push main goal

    while not stack.isEmpty():
        current = stack.peek()

        if isConjunction(current):
            stack.pop()
            for each subgoal g in current:
                stack.push(g)

        else if isGoal(current):
            if satisfied(current, state):
                stack.pop()
            else:
                op = findOperator(current, O)
                if op is null:
                    return FAILURE
                stack.pop()
                stack.push(op)
                stack.push(preconditions(op))

        else if isOperator(current):
            if satisfied(preconditions(current), state):
                stack.pop()
                state = apply(current, state)
                plan.append(current)
            else:
                // Push unsatisfied preconditions
                for each p in preconditions(current):
                    if not satisfied(p, state):
                        stack.push(p)

    return plan
```

## Detailed Example

### Simple Blocks World

```
Initial State:                  Goal:
+-------------------+           +-------------------+
|     Table         |           |     Table         |
|   +---+  +---+    |           |       +---+       |
|   | A |  | B |    |           |       | A |       |
|   +---+  +---+    |           |       +-+-+       |
+-------------------+           |       | B |       |
                                |       +---+       |
                                +-------------------+

S0 = {On(A,Table), On(B,Table), Clear(A), Clear(B), ArmEmpty}
G = {On(A,B)}

Operators:
- Pickup(x): Pre: On(x,Table), Clear(x), ArmEmpty
             Add: Holding(x)
             Del: On(x,Table), ArmEmpty

- Stack(x,y): Pre: Holding(x), Clear(y)
              Add: On(x,y), Clear(x), ArmEmpty
              Del: Holding(x), Clear(y)
```

### Execution Trace

```
Step 1: Initialize
Stack: [On(A,B)]
State: {On(A,Table), On(B,Table), Clear(A), Clear(B), ArmEmpty}
Plan: []

+------------------+
|    On(A,B)       |
+------------------+


Step 2: On(A,B) not satisfied
Find operator: Stack(A,B) achieves On(A,B)
Pop On(A,B), Push Stack(A,B) and its preconditions

Stack: [Holding(A) AND Clear(B), Stack(A,B)]

+------------------+
| Holding(A) AND   |
| Clear(B)         |
+------------------+
| Stack(A,B)       |
+------------------+


Step 3: Expand conjunction
Pop conjunction, Push individual goals

Stack: [Holding(A), Clear(B), Stack(A,B)]

+------------------+
|   Holding(A)     |
+------------------+
|   Clear(B)       |
+------------------+
|   Stack(A,B)     |
+------------------+


Step 4: Holding(A) not satisfied
Find operator: Pickup(A) achieves Holding(A)

Stack: [On(A,Table) AND Clear(A) AND ArmEmpty, Pickup(A), Clear(B), Stack(A,B)]

+------------------+
| On(A,Table) AND  |
| Clear(A) AND     |
| ArmEmpty         |
+------------------+
| Pickup(A)        |
+------------------+
| Clear(B)         |
+------------------+
| Stack(A,B)       |
+------------------+


Step 5: Expand conjunction

Stack: [On(A,Table), Clear(A), ArmEmpty, Pickup(A), Clear(B), Stack(A,B)]

+------------------+
| On(A,Table)      |
+------------------+
| Clear(A)         |
+------------------+
| ArmEmpty         |
+------------------+
| Pickup(A)        |
+------------------+
| Clear(B)         |
+------------------+
| Stack(A,B)       |
+------------------+


Step 6: On(A,Table) satisfied in state
Pop On(A,Table)


Step 7: Clear(A) satisfied in state
Pop Clear(A)


Step 8: ArmEmpty satisfied in state
Pop ArmEmpty


Step 9: Pickup(A) - all preconditions satisfied
Execute Pickup(A)
State: {On(B,Table), Clear(B), Holding(A), Clear(A)}
Plan: [Pickup(A)]

Stack: [Clear(B), Stack(A,B)]


Step 10: Clear(B) satisfied in state
Pop Clear(B)


Step 11: Stack(A,B) - check preconditions
Holding(A): satisfied
Clear(B): satisfied
Execute Stack(A,B)
State: {On(B,Table), On(A,B), Clear(A), ArmEmpty}
Plan: [Pickup(A), Stack(A,B)]

Stack: []


DONE! Plan: [Pickup(A), Stack(A,B)]
```

## Means-End Analysis

### Concept

```
Means-End Analysis:
"What is the difference between current state and goal?
 What action (means) can reduce this difference (end)?"

+-------------+                      +-------------+
|   Current   |   ---Difference-->   |    Goal     |
|    State    |                      |    State    |
+-------------+                      +-------------+
      |                                    ^
      |                                    |
      v                                    |
  +--------+    reduces difference    +--------+
  | Action |------------------------->| Action |
  +--------+                          +--------+

GPS (General Problem Solver) used this approach:
1. Identify difference between current and goal
2. Find operator to reduce difference
3. If operator not applicable, make it a subgoal
4. Recursively solve subgoals
```

### Operator-Difference Table

```
Table mapping differences to operators:

+------------------+-------------------+
| Difference       | Suggested         |
|                  | Operator          |
+------------------+-------------------+
| Block not on X   | Stack or Move     |
+------------------+-------------------+
| Block on wrong   | Unstack           |
| location         |                   |
+------------------+-------------------+
| Not holding      | Pickup or Unstack |
| block            |                   |
+------------------+-------------------+
| Holding block    | Stack or Putdown  |
+------------------+-------------------+
| Block not clear  | Unstack blocks    |
|                  | above it          |
+------------------+-------------------+
```

## Sussman Anomaly Revisited

### The Problem

```
Initial:              Goal:
   C                    A
   A    B               B
 =Table=                C
                      =Table=

Goals: On(A,B) AND On(B,C)

The order in which goals are pushed matters!
```

### Case 1: Push On(A,B) first, then On(B,C)

```
Stack: [On(A,B), On(B,C)]

Process On(A,B):
- Stack(A,B) needs Holding(A), Clear(B)
- Unstack(C,A) to get Clear(A)
- Pickup(A)
- Stack(A,B)

Current state: On(A,B), On(B,Table), On(C,Table)

Process On(B,C):
- Stack(B,C) needs Holding(B), Clear(C)
- Clear(C) is TRUE
- Holding(B) needs Pickup(B)
- But On(B,Table)? NO! A is on B!

PROBLEM: We need to Unstack(A,B) first!
This UNDOES the goal On(A,B) we just achieved!

Plan: [Unstack(C,A), Putdown(C), Pickup(A), Stack(A,B),
       Unstack(A,B), Putdown(A), Pickup(B), Stack(B,C),
       Pickup(A), Stack(A,B)]

Very long plan with wasted work!
```

### Case 2: Push On(B,C) first, then On(A,B)

```
Stack: [On(B,C), On(A,B)]

Process On(B,C):
- Need Holding(B), Clear(C)
- Clear(C)? NO - nothing on C, but C is under A!
  Wait, C is ON A, so Clear(C) is TRUE
- Holding(B)? Pickup(B)
- Pickup(B) needs On(B,Table) - TRUE
- Execute: Pickup(B), Stack(B,C)

State: On(B,C), On(C,A), On(A,Table), ...

Process On(A,B):
- Need Holding(A), Clear(B)
- But C is on A! Need to move C first!

Still complex, but potentially better order exists.
```

### Why Goal Stack Fails

```
Goal Stack Planning Limitations:

1. LINEAR ASSUMPTION:
   - Goals achieved one at a time
   - Later goals may undo earlier achievements

2. NO PROTECTION:
   - Once a goal is achieved, nothing prevents
     undoing it for other goals

3. ORDER DEPENDENCY:
   - Different goal orderings give different results
   - May produce suboptimal or very long plans

4. NO BACKTRACKING (basic version):
   - Commits to first operator found
   - May not explore better alternatives

Solutions:
- Use Partial Order Planning (POP)
- Add goal protection mechanisms
- Use heuristic search with planning graphs
```

## Summary

| Concept | Description |
|---------|-------------|
| **Goal Stack** | LIFO structure for managing goals |
| **Means-End Analysis** | Find action to reduce goal difference |
| **Subgoaling** | Preconditions become subgoals |
| **Linear Planning** | One goal at a time |
| **Sussman Anomaly** | Shows limitation of linear approach |

## Key Algorithm Steps

```
1. Push main goal onto stack

2. While stack not empty:
   - If top is conjunction: expand to individual goals
   - If top is goal: find operator, push it and preconditions
   - If top is satisfied goal: pop it
   - If top is operator with satisfied preconditions: execute

3. Return plan (sequence of executed operators)
```

## Comparison with Other Methods

| Aspect | Goal Stack | POP | GraphPlan |
|--------|------------|-----|-----------|
| Order | Total (linear) | Partial | Level-based |
| Efficiency | Low | Medium | High |
| Optimality | Poor | Better | Good |
| Handles Sussman | Poorly | Well | Well |
| Complexity | Simple | Medium | Complex |

## Exam Tips

1. **Stack operations**: Know PUSH, POP, PEEK clearly

2. **Trace execution**: Be able to show stack state at each step

3. **Sussman Anomaly**: Classic example - memorize it

4. **Means-End Analysis**: Understand the principle

5. **Limitations**: Know why linear planning fails

6. **Order of goals**: Different orders can give different plans

## Practice Questions

1. **Trace goal stack execution** for achieving On(A,B) from On(A,Table), On(B,Table).

2. **Show the Sussman Anomaly** failure case with goal stack.

3. **What is means-end analysis?** How does it relate to goal stack planning?

4. **Compare goal stack planning** with partial order planning.

5. **Given initial state and goals**, show the stack contents at each step of planning.

6. **Why does goal order matter** in goal stack planning? Give an example.
