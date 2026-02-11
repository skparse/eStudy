---
title: "STRIPS"
lastUpdated: "2024-02-10"
---

# STRIPS (Stanford Research Institute Problem Solver)

## Introduction

**STRIPS** is one of the earliest and most influential automated planning systems, developed at Stanford Research Institute in 1971. It introduced a formal representation for actions that is still widely used today.

> **STRIPS** provides a language for describing planning problems using preconditions, add lists, and delete lists.

## STRIPS Representation

### State Representation

```
State = Set of ground atomic formulas (positive literals)

Example State:
S = {On(A, Table),
     On(B, Table),
     On(C, A),
     Clear(B),
     Clear(C),
     ArmEmpty}

Visual:
+-------------------+
|     Table         |
|   +---+  +---+    |
|   | A |  | B |    |
|   +-+-+  +---+    |
|     |             |
|   +---+           |
|   | C |           |
|   +---+           |
+-------------------+
```

### STRIPS Operator

```
STRIPS Operator Format:
+----------------------------------------+
| Operator: Name(parameters)             |
+----------------------------------------+
| Precondition: {P1, P2, ...}            |
|   - Conditions that must be true       |
+----------------------------------------+
| Add List: {A1, A2, ...}                |
|   - Facts made true after execution    |
+----------------------------------------+
| Delete List: {D1, D2, ...}             |
|   - Facts made false after execution   |
+----------------------------------------+

Result of executing operator O in state S:
  Result(S, O) = (S - Delete(O)) U Add(O)
                 if Precond(O) is subset of S
```

### Blocks World Operators

```
Operator: Stack(x, y)
---------------------------
Precondition: {Holding(x), Clear(y)}
Add List:     {ArmEmpty, On(x,y), Clear(x)}
Delete List:  {Holding(x), Clear(y)}


Operator: Unstack(x, y)
---------------------------
Precondition: {On(x,y), Clear(x), ArmEmpty}
Add List:     {Holding(x), Clear(y)}
Delete List:  {On(x,y), ArmEmpty}


Operator: Pickup(x)
---------------------------
Precondition: {On(x,Table), Clear(x), ArmEmpty}
Add List:     {Holding(x)}
Delete List:  {On(x,Table), ArmEmpty}


Operator: Putdown(x)
---------------------------
Precondition: {Holding(x)}
Add List:     {On(x,Table), ArmEmpty, Clear(x)}
Delete List:  {Holding(x)}
```

## STRIPS Algorithm

### Basic Algorithm

```
Algorithm: STRIPS-PLANNER

Input: Initial state S0, Goal G, Operators O
Output: Plan (sequence of operators)

function STRIPS(state, goals, plan):
    if goals is subset of state:
        return plan                    // Success!

    select unsatisfied goal g from goals

    for each operator o that achieves g:
        if preconditions of o not satisfied:
            // Recursively achieve preconditions
            new_plan = STRIPS(state, precond(o), plan)
            if new_plan != failure:
                state = apply all operators in new_plan

        if preconditions of o satisfied in state:
            new_state = apply(o, state)
            result = STRIPS(new_state, goals, plan + [o])
            if result != failure:
                return result

    return failure
```

### Example Execution

```
Initial State S0:
{On(B,Table), On(C,Table), Clear(B), Clear(C), ArmEmpty}

Goal G:
{On(B,C)}

    +---+  +---+              +---+
    | B |  | C |      =>      | B |
    +---+  +---+              +-+-+
    ===Table===               | C |
                              +---+
                              =Table=

Step 1: Goal On(B,C) not satisfied
        Select operator Stack(B,C)
        Preconditions: {Holding(B), Clear(C)}

Step 2: Holding(B) not satisfied
        Select operator Pickup(B)
        Preconditions: {On(B,Table), Clear(B), ArmEmpty}
        All satisfied! Apply Pickup(B)

State after Pickup(B):
{On(C,Table), Clear(B), Clear(C), Holding(B)}

Step 3: Clear(C) is satisfied
        Apply Stack(B,C)

Final State:
{On(C,Table), On(B,C), Clear(B), ArmEmpty}

Plan: [Pickup(B), Stack(B,C)]
```

## Detailed Example: Three Block Tower

### Problem Setup

```
Initial State:                  Goal State:
+-------------------+           +-------------------+
|     Table         |           |     Table         |
|   +---+  +---+    |           |       +---+       |
|   | A |  | B |    |           |       | A |       |
|   +---+  +---+    |           |       +---+       |
|   +---+           |           |       +---+       |
|   | C |           |           |       | B |       |
|   +---+           |           |       +---+       |
+-------------------+           |       +---+       |
                                |       | C |       |
                                |       +---+       |
                                +-------------------+

S0 = {On(A,C), On(C,Table), On(B,Table),
      Clear(A), Clear(B), ArmEmpty}

G = {On(A,B), On(B,C)}
```

### Solution Trace

```
Step 1: Analyze goals
        Goals: {On(A,B), On(B,C)}
        Select: On(B,C) - B needs to be on C

Step 2: To achieve On(B,C), use Stack(B,C)
        Preconditions: {Holding(B), Clear(C)}

        Clear(C)? NO - A is on C
        Need to achieve Clear(C) first

Step 3: To achieve Clear(C), move A off C
        Use Unstack(A,C)
        Preconditions: {On(A,C), Clear(A), ArmEmpty}
        All TRUE! Execute Unstack(A,C)

State: {On(C,Table), On(B,Table), Clear(C),
        Clear(B), Holding(A)}

Step 4: Need to put A somewhere temporarily
        Use Putdown(A)
        Precondition: {Holding(A)} - TRUE
        Execute Putdown(A)

State: {On(A,Table), On(C,Table), On(B,Table),
        Clear(A), Clear(B), Clear(C), ArmEmpty}

Step 5: Now achieve On(B,C)
        Stack(B,C) needs Holding(B)
        Use Pickup(B)
        Preconditions: {On(B,Table), Clear(B), ArmEmpty}
        All TRUE! Execute Pickup(B)

State: {On(A,Table), On(C,Table), Clear(A),
        Clear(C), Holding(B)}

Step 6: Execute Stack(B,C)
        Preconditions: {Holding(B), Clear(C)} - TRUE
        Execute Stack(B,C)

State: {On(A,Table), On(C,Table), On(B,C),
        Clear(A), Clear(B), ArmEmpty}

Step 7: Now achieve On(A,B)
        Stack(A,B) needs Holding(A)
        Use Pickup(A)
        Execute Pickup(A)

State: {On(C,Table), On(B,C), Clear(B),
        Holding(A)}

Step 8: Execute Stack(A,B)

Final State: {On(C,Table), On(B,C), On(A,B),
              Clear(A), ArmEmpty}

PLAN: [Unstack(A,C), Putdown(A), Pickup(B),
       Stack(B,C), Pickup(A), Stack(A,B)]
```

## State Transition Diagram

```
States as nodes, operators as edges:

S0: {On(A,C), On(B,Table), On(C,Table), Clear(A), Clear(B), ArmEmpty}
           |
           | Unstack(A,C)
           v
S1: {On(B,Table), On(C,Table), Clear(B), Clear(C), Holding(A)}
           |
           | Putdown(A)
           v
S2: {On(A,Table), On(B,Table), On(C,Table), Clear(A), Clear(B), Clear(C), ArmEmpty}
           |
           | Pickup(B)
           v
S3: {On(A,Table), On(C,Table), Clear(A), Clear(C), Holding(B)}
           |
           | Stack(B,C)
           v
S4: {On(A,Table), On(C,Table), On(B,C), Clear(A), Clear(B), ArmEmpty}
           |
           | Pickup(A)
           v
S5: {On(C,Table), On(B,C), Clear(B), Holding(A)}
           |
           | Stack(A,B)
           v
GOAL: {On(C,Table), On(B,C), On(A,B), Clear(A), ArmEmpty}
```

## STRIPS Assumptions

### Frame Problem

```
Frame Problem: How to represent what DOESN'T change?

STRIPS Solution: Frame Axioms (implicit)
- Only effects in add/delete lists change
- Everything else remains the same

Explicit Frame Axiom example:
"If On(x,y) and action doesn't delete On(x,y),
 then On(x,y) remains true"

STRIPS avoids listing these by using:
Result(S, O) = (S - Delete(O)) U Add(O)
```

### STRIPS Assumptions Table

| Assumption | Description |
|------------|-------------|
| **Atomic Time** | Actions are instantaneous |
| **Deterministic** | Actions have certain outcomes |
| **Omniscience** | Agent knows complete state |
| **Sole Agent** | No other agents acting |
| **Goals Remain** | Goals don't change during planning |

## Limitations of STRIPS

### Problems with Basic STRIPS

```
1. Inefficiency:
   - May undo work already done
   - No protection of achieved goals

2. Incompleteness:
   - Linear planning can fail
   - Sussman Anomaly demonstrates this

3. No Conditional Effects:
   - Can't express "if X then Y else Z"

4. No Quantification:
   - Can't express "for all blocks"

5. No Durations:
   - All actions instantaneous
```

### Sussman Anomaly

```
Classic example showing STRIPS limitation:

Initial:        Goal:
  C               A
  A  B            B
=Table=           C
                =Table=

Goals: On(A,B) AND On(B,C)

Problem: Any linear order of achieving goals fails!

If achieve On(A,B) first:
  - Must put A on B
  - Later need to move B to C
  - This requires moving A off B first!

If achieve On(B,C) first:
  - C is under A, need to move A first
  - Then achieve On(B,C)
  - Then achieve On(A,B) - works!

But STRIPS may try wrong order and fail or
produce very long plan.
```

## Extensions to STRIPS

### ADL (Action Description Language)

```
ADL extends STRIPS with:

1. Negative preconditions:
   Precond: Clear(x) AND NOT Holding(y)

2. Conditional effects:
   Effect: WHEN Fragile(x) THEN Broken(x)

3. Quantified effects:
   Effect: FOR ALL x: NOT On(x, Table)

4. Equality:
   Precond: x != y

5. Typing:
   Parameters: x:Block, y:Location
```

### PDDL (Planning Domain Definition Language)

```
PDDL is the standard planning language today:

(define (domain blocks)
  (:predicates (on ?x ?y) (clear ?x)
               (holding ?x) (arm-empty))

  (:action pickup
    :parameters (?x)
    :precondition (and (clear ?x)
                       (on ?x table)
                       (arm-empty))
    :effect (and (holding ?x)
                 (not (on ?x table))
                 (not (arm-empty)))))
```

## Summary

| Concept | Description |
|---------|-------------|
| **STRIPS** | First-order planning language |
| **Operator** | Action with preconditions and effects |
| **Precondition** | What must be true to execute |
| **Add List** | Facts made true by action |
| **Delete List** | Facts made false by action |
| **Frame Problem** | What doesn't change? (implicit in STRIPS) |
| **Sussman Anomaly** | Shows linear planning limitation |

## Key Formulas

```
State Transition:
Result(S, O) = (S - Delete(O)) U Add(O)
               if Precond(O) is subset of S

Applicability:
Applicable(O, S) iff Precond(O) is subset of S

Goal Achievement:
Success iff G is subset of Final_State

Plan Validity:
Valid(plan) iff executing all actions in sequence
             transforms S0 to state containing G
```

## Exam Tips

1. **Operator format**: Always write Precondition, Add List, Delete List

2. **State transitions**: Remember to remove Delete list, then add Add list

3. **Check preconditions**: Before applying any operator

4. **Sussman Anomaly**: Classic example - know it well

5. **Frame problem**: Understand how STRIPS handles unchanged facts

6. **Common errors**:
   - Forgetting to update state after each action
   - Not checking preconditions before applying operators

## Practice Questions

1. **Write STRIPS operators** for a robot moving between rooms (at(robot,room), connected(room1,room2), door_open(room1,room2)).

2. **Trace STRIPS execution** for achieving On(A,B) from On(A,Table), On(B,Table).

3. **Explain the Sussman Anomaly** with a step-by-step example.

4. **Given initial state and goal**, list all applicable operators and the resulting states.

5. **Compare STRIPS and ADL**. What limitations of STRIPS does ADL address?

6. **Write the state transition** for applying Stack(A,B) to state {Holding(A), Clear(B), On(B,Table)}.
