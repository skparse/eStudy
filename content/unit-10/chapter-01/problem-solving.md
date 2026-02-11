---
title: "Problem Solving Agents"
lastUpdated: "2026-02-10"
---

# Problem Solving Agents

## Introduction

A **problem-solving agent** is an agent that uses atomic representations and searches for a sequence of actions to achieve a goal. It works by considering future actions and their desirability.

## Types of Agents

### 1. Simple Reflex Agent

Acts only on the current percept, ignoring percept history.

```
+-----------------------------------------------------------+
|                  SIMPLE REFLEX AGENT                       |
+-----------------------------------------------------------+
|                                                            |
|    Sensors                                                 |
|       │                                                    |
|       ▼                                                    |
|  +---------+                                               |
|  | What the|                                               |
|  | world is|                                               |
|  | like now|                                               |
|  +---------+                                               |
|       │                                                    |
|       ▼                                                    |
|  +------------+     +---------+                            |
|  | Condition- |---->| Action  |                            |
|  | action     |     |         |                            |
|  | rules      |     +---------+                            |
|  +------------+          │                                 |
|                          ▼                                 |
|                     Actuators                              |
+-----------------------------------------------------------+
```

**Pseudocode:**

```
function SIMPLE-REFLEX-AGENT(percept) returns action
    persistent: rules - a set of condition-action rules

    state ← INTERPRET-INPUT(percept)
    rule ← RULE-MATCH(state, rules)
    action ← rule.ACTION
    return action
```

**Limitations:**
- Cannot handle partially observable environments
- No memory of past states
- Cannot plan ahead

### 2. Model-Based Reflex Agent

Maintains an internal state to track aspects of the world not directly observable.

```
+-----------------------------------------------------------+
|                MODEL-BASED REFLEX AGENT                    |
+-----------------------------------------------------------+
|                                                            |
|    Sensors                                                 |
|       │                                                    |
|       ▼                                                    |
|  +---------+     +-------------------+                     |
|  | State   |<----|How the world      |                     |
|  | (current|     |evolves            |                     |
|  | state)  |<----|                   |                     |
|  +---------+     |What my actions do |                     |
|       │          +-------------------+                     |
|       ▼                                                    |
|  +------------+     +---------+                            |
|  | Condition- |---->| Action  |                            |
|  | action     |     |         |                            |
|  | rules      |     +---------+                            |
|  +------------+          │                                 |
|                          ▼                                 |
|                     Actuators                              |
+-----------------------------------------------------------+
```

**Pseudocode:**

```
function MODEL-BASED-REFLEX-AGENT(percept) returns action
    persistent: state - current conception of world state
                model - description of how world evolves
                rules - condition-action rules
                action - most recent action

    state ← UPDATE-STATE(state, action, percept, model)
    rule ← RULE-MATCH(state, rules)
    action ← rule.ACTION
    return action
```

### 3. Goal-Based Agent

Uses goal information to choose actions that achieve the goal.

```
+-----------------------------------------------------------+
|                    GOAL-BASED AGENT                        |
+-----------------------------------------------------------+
|                                                            |
|    Sensors                                                 |
|       │                                                    |
|       ▼                                                    |
|  +---------+     +-------------------+                     |
|  | State   |<----|How the world      |                     |
|  | (current|     |evolves            |                     |
|  | state)  |<----|                   |                     |
|  +---------+     |What my actions do |                     |
|       │          +-------------------+                     |
|       ▼                                                    |
|  +---------+     +---------+                               |
|  | What it |     |         |                               |
|  | will be |---->|  Goals  |                               |
|  | like if |     |         |                               |
|  | I do    |     +---------+                               |
|  | action A|          │                                    |
|  +---------+          ▼                                    |
|              +----------------+                             |
|              | What action I  |---> Actuators              |
|              | should do now  |                             |
|              +----------------+                             |
+-----------------------------------------------------------+
```

### 4. Utility-Based Agent

Uses a utility function to evaluate how "happy" different states make the agent.

```
+-----------------------------------------------------------+
|                  UTILITY-BASED AGENT                       |
+-----------------------------------------------------------+
|                                                            |
|    Sensors                                                 |
|       │                                                    |
|       ▼                                                    |
|  +---------+     +-------------------+                     |
|  | State   |<----|How the world      |                     |
|  | (current|     |evolves            |                     |
|  | state)  |<----|                   |                     |
|  +---------+     |What my actions do |                     |
|       │          +-------------------+                     |
|       ▼                                                    |
|  +---------+     +----------+                              |
|  | What it |     |          |                              |
|  | will be |---->| Utility  |                              |
|  | like if |     | Function |                              |
|  | I do    |     +----------+                              |
|  | action A|          │                                    |
|  +---------+          ▼                                    |
|              +------------------+                           |
|              | How happy I will |---> Actuators            |
|              | be in such state |                           |
|              +------------------+                           |
+-----------------------------------------------------------+
```

**Utility Function:**
```
U: State → Real Number

Example:
  U(state with gold) = 100
  U(state with pit) = -1000
  U(state near goal) = 50
```

### 5. Learning Agent

Can improve its performance through learning from experience.

```
+---------------------------------------------------------------+
|                      LEARNING AGENT                            |
+---------------------------------------------------------------+
|                                                                |
|  +----------------+        feedback        +---------------+   |
|  |   Performance  |<-----------------------|    Critic     |   |
|  |    Element     |                        | (performance  |   |
|  | (selects       |        changes         | standard)     |   |
|  | external       |<-----------------------+---------------+   |
|  | actions)       |                              ^             |
|  +----------------+                              |             |
|         │  ^                               knowledge           |
|         │  │                                     │             |
|  actions│  │knowledge                            │             |
|         │  │                        +------------+--------+    |
|         ▼  │                        |                     |    |
|  +----------------+   learning      |  Learning Element   |    |
|  |  Environment   |   goals         |  (makes             |    |
|  |                |<----------------|  improvements)      |    |
|  +----------------+                 +---------------------+    |
|         │                                      ^               |
|         │                                      │               |
|      sensors                              experiments          |
|         │                                      │               |
|         ▼                           +------------------+       |
|  +----------------+                 | Problem          |       |
|  |                |---------------->| Generator        |       |
|  +----------------+                 | (suggests        |       |
|                                     | exploratory      |       |
|                                     | actions)         |       |
|                                     +------------------+       |
+---------------------------------------------------------------+
```

## Agent Type Comparison

| Agent Type | Internal State | Goal | Utility | Learning |
|------------|----------------|------|---------|----------|
| Simple Reflex | No | No | No | No |
| Model-Based | Yes | No | No | No |
| Goal-Based | Yes | Yes | No | No |
| Utility-Based | Yes | Implicit | Yes | No |
| Learning | Yes | Yes | Optional | Yes |

## Problem Formulation

A **well-defined problem** has five components:

### 1. Initial State

The starting state of the agent.

```
Example: Romania Map
Initial State: In(Arad)
```

### 2. Actions (or Successor Function)

Set of possible actions available to the agent.

```
ACTIONS(In(Arad)) = {
    Go(Sibiu),
    Go(Timisoara),
    Go(Zerind)
}
```

### 3. Transition Model (Result Function)

Description of what each action does.

```
RESULT(In(Arad), Go(Sibiu)) = In(Sibiu)
RESULT(In(Arad), Go(Zerind)) = In(Zerind)
```

### 4. Goal Test

Determines whether a given state is a goal state.

```
GOAL-TEST(state) = (state == In(Bucharest))
```

### 5. Path Cost

Function that assigns a numeric cost to each path.

```
Path Cost = Sum of step costs

           g(path) = Σ c(s, a, s')

Where c(s, a, s') is the cost of taking action a
from state s to reach state s'
```

## Example: 8-Puzzle Problem

```
Initial State:          Goal State:
+---+---+---+          +---+---+---+
| 7 | 2 | 4 |          | 1 | 2 | 3 |
+---+---+---+          +---+---+---+
| 5 |   | 6 |          | 4 | 5 | 6 |
+---+---+---+          +---+---+---+
| 8 | 3 | 1 |          | 7 | 8 |   |
+---+---+---+          +---+---+---+
```

**Problem Formulation:**

| Component | Description |
|-----------|-------------|
| **States** | Location of each of the 8 tiles and blank |
| **Initial State** | Any configuration |
| **Actions** | Move blank: Left, Right, Up, Down |
| **Transition Model** | Result of moving blank in chosen direction |
| **Goal Test** | Does current state match goal configuration? |
| **Path Cost** | 1 per move |

**State Space Size:**
```
Total arrangements = 9! = 362,880
Only half are solvable = 181,440 reachable states
```

## Example: 8-Queens Problem

Place 8 queens on an 8x8 chessboard such that no queen attacks another.

```
Goal State Example:
+---+---+---+---+---+---+---+---+
|   | Q |   |   |   |   |   |   |
+---+---+---+---+---+---+---+---+
|   |   |   | Q |   |   |   |   |
+---+---+---+---+---+---+---+---+
|   |   |   |   |   | Q |   |   |
+---+---+---+---+---+---+---+---+
|   |   |   |   |   |   |   | Q |
+---+---+---+---+---+---+---+---+
|   |   | Q |   |   |   |   |   |
+---+---+---+---+---+---+---+---+
| Q |   |   |   |   |   |   |   |
+---+---+---+---+---+---+---+---+
|   |   |   |   |   |   | Q |   |
+---+---+---+---+---+---+---+---+
|   |   |   |   | Q |   |   |   |
+---+---+---+---+---+---+---+---+
```

**Formulation 1: Incremental**

| Component | Description |
|-----------|-------------|
| States | Any arrangement of 0-8 queens |
| Initial State | Empty board |
| Actions | Add queen to any empty square |
| Transition Model | Returns board with queen added |
| Goal Test | 8 queens, none attacking |
| State Space | 64 × 63 × ... × 57 ≈ 1.8 × 10^14 |

**Formulation 2: Complete-State**

| Component | Description |
|-----------|-------------|
| States | All 8 queens on board, one per column |
| Initial State | Random placement |
| Actions | Move queen in its column |
| Transition Model | Returns board with queen moved |
| Goal Test | No attacks |
| State Space | 8^8 ≈ 17 million |

## Example: Vacuum World

```
State Space (2 locations, dirt can be present or not):

Dirt in both:     Dirt in A only:    Dirt in B only:    Clean:
+-----+-----+     +-----+-----+      +-----+-----+      +-----+-----+
|  *  |  *  |     |  *  |     |      |     |  *  |      |     |     |
+-----+-----+     +-----+-----+      +-----+-----+      +-----+-----+
   A     B           A     B            A     B            A     B

Agent can be in A or B → 2 × 4 = 8 possible states
```

**Problem Formulation:**

| Component | Description |
|-----------|-------------|
| States | Agent location + dirt status of each square |
| Initial State | Any of 8 possible states |
| Actions | Left, Right, Suck |
| Transition Model | Effects of actions on state |
| Goal Test | No dirt in any square |
| Path Cost | 1 per action |

## State Space Representation

### State Space Graph

```
Romania Map - Partial State Space:

                    Oradea
                    /    \
                  71      151
                  /        \
            Zerind         Sibiu
              │           /    \
             75         99     80
              │         /        \
            Arad ─────────      Fagaras
              │     140           │
             118                  211
              │                   │
          Timisoara            Bucharest
              │                   │
             111                  90
              │                   │
           Lugoj              Giurgiu
```

### Search Tree vs State Space Graph

| Aspect | State Space Graph | Search Tree |
|--------|------------------|-------------|
| Nodes | States | Paths to states |
| Edges | Actions | Actions |
| Duplicates | No (states are unique) | Yes (same state, different paths) |
| Size | Number of states | Can be infinite |

## Tree Search Algorithm

### General Tree Search

```
function TREE-SEARCH(problem) returns solution or failure
    initialize frontier using initial state of problem

    loop do
        if frontier is empty then return failure

        choose a leaf node and remove it from frontier

        if node contains a goal state then
            return corresponding solution

        expand the chosen node, adding resulting
        nodes to the frontier
```

### Graph Search (avoids repeated states)

```
function GRAPH-SEARCH(problem) returns solution or failure
    initialize frontier using initial state of problem
    initialize explored set to be empty

    loop do
        if frontier is empty then return failure

        choose a leaf node and remove it from frontier

        if node contains a goal state then
            return corresponding solution

        add node.STATE to explored set

        expand the chosen node, adding resulting nodes
        to frontier only if not in frontier or explored
```

## Node Data Structure

```
Node Structure:
+------------------------------------------+
| STATE      - state in the state space    |
| PARENT     - node that generated this    |
| ACTION     - action applied to parent    |
| PATH-COST  - cost from initial to here   |
| DEPTH      - number of steps from root   |
+------------------------------------------+

Example Node:
+------------------------------------------+
| STATE      = In(Sibiu)                   |
| PARENT     = Node(Arad)                  |
| ACTION     = Go(Sibiu)                   |
| PATH-COST  = 140                         |
| DEPTH      = 1                           |
+------------------------------------------+
```

## Measuring Problem-Solving Performance

### Evaluation Metrics

| Metric | Description |
|--------|-------------|
| **Completeness** | Is the algorithm guaranteed to find a solution if one exists? |
| **Optimality** | Does it find the optimal (least-cost) solution? |
| **Time Complexity** | How long does it take to find a solution? |
| **Space Complexity** | How much memory is needed? |

### Complexity Parameters

```
b = branching factor (maximum successors per node)
d = depth of shallowest goal node
m = maximum depth of state space (may be infinite)
```

## Search Strategy Comparison Preview

| Strategy | Complete? | Optimal? | Time | Space |
|----------|-----------|----------|------|-------|
| BFS | Yes* | Yes** | O(b^d) | O(b^d) |
| UCS | Yes | Yes | O(b^(C*/ε)) | O(b^(C*/ε)) |
| DFS | No | No | O(b^m) | O(bm) |
| DLS | No | No | O(b^l) | O(bl) |
| IDS | Yes* | Yes** | O(b^d) | O(bd) |

*If b is finite
**If step costs are equal

## Summary

| Concept | Key Points |
|---------|------------|
| Agent Types | Simple Reflex, Model-Based, Goal-Based, Utility-Based, Learning |
| Problem Components | Initial State, Actions, Transition Model, Goal Test, Path Cost |
| State Space | Set of all possible states |
| Search Tree | Tree of possible action sequences |
| Node | Data structure for search algorithms |
| Performance | Completeness, Optimality, Time, Space |

## Practice Questions

1. **Compare and contrast** goal-based and utility-based agents with examples.

2. **Formulate the following as search problems:**
   - Finding a route from city A to city B
   - Solving a Sudoku puzzle
   - Robot navigation in a warehouse

3. **For the 8-puzzle problem:**
   - Calculate the branching factor
   - Estimate the search tree size
   - Discuss why graph search is more efficient than tree search

4. **Design a PEAS description** for a learning agent that plays chess.

5. **Explain why** a simple reflex agent cannot solve the 8-queens problem.

6. **Draw the state space graph** for a 2×2 sliding tile puzzle.
