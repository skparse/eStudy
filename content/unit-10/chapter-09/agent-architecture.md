---
title: "Agent Architecture"
lastUpdated: "2024-02-10"
---

# Agent Architecture

## Introduction

**Agent Architecture** defines the internal structure and mechanisms that enable an intelligent agent to perceive its environment, make decisions, and take actions. Different architectures suit different types of problems and environments.

> **Definition**: An agent architecture specifies the computational machinery that makes an agent work - how it maps percepts to actions.

## Types of Agent Architectures

### Classification Overview

```
Agent Architectures:

+----------------------------------------------------------+
|                                                          |
|  +----------------+    +-------------------+             |
|  |   REACTIVE     |    |   DELIBERATIVE    |             |
|  |   (Simple)     |    |   (Symbolic/AI)   |             |
|  +----------------+    +-------------------+             |
|         |                      |                         |
|         v                      v                         |
|  +----------------+    +-------------------+             |
|  | Stimulus-      |    | Model-based       |             |
|  | Response       |    | Planning          |             |
|  +----------------+    +-------------------+             |
|         |                      |                         |
|         +----------+-----------+                         |
|                    |                                     |
|                    v                                     |
|            +---------------+                             |
|            |    HYBRID     |                             |
|            |   (Layered)   |                             |
|            +---------------+                             |
|                                                          |
+----------------------------------------------------------+
```

## Reactive Architectures

### Simple Reflex Agent

```
Simple Reflex Agent:

                     +------------------------+
    Percepts         |    CONDITION-ACTION    |
   ---------->       |        RULES           |       Actions
                     |                        |    ---------->
                     | IF percept THEN action |
                     +------------------------+

Example Rules:
+--------------------------------+-------------------+
| Condition                      | Action            |
+--------------------------------+-------------------+
| IF obstacle_ahead              | THEN turn_right   |
| IF goal_visible                | THEN move_forward |
| IF battery_low                 | THEN go_to_charger|
+--------------------------------+-------------------+

Advantages:
- Fast response
- Simple implementation
- No memory required

Disadvantages:
- Cannot handle complex situations
- No learning
- Limited to observable states
```

### Subsumption Architecture (Brooks)

```
Subsumption Architecture (Rodney Brooks, 1986):

Layer 3: Explore         (highest priority when active)
              |
              v
Layer 2: Wander          (suppressed by Layer 3)
              |
              v
Layer 1: Avoid obstacles (suppressed by Layer 2)
              |
              v
Layer 0: Move forward    (suppressed by Layer 1)
              |
              v
         +--------+
         | MOTORS |
         +--------+

Key Features:
- Layers operate in parallel
- Higher layers can inhibit/suppress lower layers
- No central representation
- Behavior emerges from layer interactions

         +-------------------+
Layer 2  |    Explore        |----+
         +-------------------+    |
                 |                | Suppresses
                 v                |
         +-------------------+    |
Layer 1  |  Avoid Obstacles  |<---+
         +-------------------+
                 |
                 | Suppresses
                 v
         +-------------------+
Layer 0  |   Move Forward    |
         +-------------------+
                 |
                 v
            [Actuators]
```

## Deliberative Architectures

### Model-Based Agent

```
Model-Based Reflex Agent:

         +-------------------------------------------+
         |                AGENT                       |
         |  +-------------+    +------------------+  |
Sensors --->|   State     |--->|    Rules         |---> Actuators
         |  |   Updater   |    | (Condition-Action)|  |
         |  +------+------+    +------------------+  |
         |         |                                  |
         |    +----+----+                             |
         |    |  Model  |  (How world works)         |
         |    |of World |  (How actions affect it)   |
         |    +---------+                             |
         +-------------------------------------------+

Components:
1. World Model: Agent's belief about current state
2. State Updater: Updates model based on percepts and actions
3. Action Rules: Maps states to actions
```

### Goal-Based Agent

```
Goal-Based Agent:

+------------------------------------------------------------------+
|                           AGENT                                   |
|  +--------+    +---------+    +-------+    +---------+           |
|  | Percept|--->| State   |--->| Goal  |--->| Action  |---> Action|
|  |        |    | Update  |    | Check |    | Select  |           |
|  +--------+    +---------+    +-------+    +---------+           |
|                     |              ^                              |
|                +----+----+    +----+----+                         |
|                |  World  |    |  Goals  |                         |
|                |  Model  |    |         |                         |
|                +---------+    +---------+                         |
+------------------------------------------------------------------+

Uses planning/search to achieve goals:
- Considers future consequences of actions
- Selects actions that lead toward goals
- More flexible than reflex agents
```

### Utility-Based Agent

```
Utility-Based Agent:

+------------------------------------------------------------------+
|                           AGENT                                   |
|  +--------+    +---------+    +---------+    +---------+         |
|  | Percept|--->| State   |--->| Utility |--->| Action  |---> Act |
|  |        |    | Update  |    | Compute |    | Maximize|         |
|  +--------+    +---------+    +---------+    +---------+         |
|                     |              ^                              |
|                +----+----+    +----+----+                         |
|                |  World  |    | Utility |                         |
|                |  Model  |    | Function|                         |
|                +---------+    +---------+                         |
+------------------------------------------------------------------+

Utility Function U(s): Maps states to real numbers
- Higher utility = more desirable state
- Agent selects action maximizing expected utility

Expected Utility:
EU(a) = SUM over s': P(s'|a) * U(s')
```

## BDI Architecture

### Belief-Desire-Intention Model

```
BDI (Belief-Desire-Intention) Architecture:

+----------------------------------------------------------+
|                        BDI AGENT                          |
|                                                          |
|  Percepts                                                |
|     |                                                    |
|     v                                                    |
| +--------+                                               |
| |Beliefs | <-------------------------------------------+ |
| |(B)     |     What agent believes about world         | |
| +---+----+                                             | |
|     |                                                  | |
|     v                                                  | |
| +--------+                                             | |
| |Desires | <-------------------------------------------| |
| |(D)     |     What agent wants to achieve             | |
| +---+----+                                             | |
|     |                                                  | |
|     v                                                  | |
| +----------+    +----------+    +----------+          | |
| | Option   |--->| Filter   |--->|Intentions|          | |
| |Generator |    |          |    |(I)       |          | |
| +----------+    +----------+    +----+-----+          | |
|                                      |                | |
|                                      v                | |
|                               +------------+          | |
|                               |   Action   |----------+ |
|                               |  Selection |  Actions   |
|                               +------------+            |
+----------------------------------------------------------+

Components:
- Beliefs: Agent's information about the world
- Desires: Goals the agent wants to achieve
- Intentions: Committed plans of action

BDI Reasoning Cycle:
1. Update beliefs from percepts
2. Generate options (possible goals)
3. Filter options based on beliefs and current intentions
4. Update intentions
5. Execute current intention
```

### BDI Example

```
Robot Delivery Agent:

Beliefs:
- Location(Robot, Room_A)
- Package(P1, Room_B)
- Destination(P1, Room_C)
- Path(Room_A, Room_B)
- Path(Room_B, Room_C)

Desires:
- Delivered(P1, Room_C)
- BatteryCharged

Intentions (current plan):
1. GoTo(Room_B)
2. PickUp(P1)
3. GoTo(Room_C)
4. PutDown(P1)

BDI Reasoning:
IF Battery_Low AND NOT At_Charger THEN
   Reconsider intentions
   Add intention: GoTo(Charger)
```

## Hybrid Architectures

### Layered Architecture

```
Horizontal Layering:

Percepts --> +-------+-------+-------+ --> Actions
             |Layer 1|Layer 2|Layer 3|
             +-------+-------+-------+
                 |       |       |
                 v       v       v
                   Action Selection

All layers have access to percepts and can suggest actions.
Requires arbitration mechanism.


Vertical Layering (One-Pass):

Percepts --> +-------+
             |Layer 1|
             +---+---+
                 |
             +---v---+
             |Layer 2|
             +---+---+
                 |
             +---v---+
             |Layer 3| --> Actions
             +-------+

Information flows through layers sequentially.
```

### Three-Layer Architecture (3T)

```
Three-Layer Architecture:

+------------------------------------------+
|              DELIBERATIVE LAYER          |
|    (Planning, Goal Management)           |
|    - Long-term planning                  |
|    - Symbolic reasoning                  |
+------------------------------------------+
           ^                    |
           |    Goals/Plans     |
           |                    v
+------------------------------------------+
|              EXECUTIVE LAYER             |
|    (Sequencing, Monitoring)              |
|    - Executes plans                      |
|    - Handles exceptions                  |
+------------------------------------------+
           ^                    |
           |    Commands        |
           |                    v
+------------------------------------------+
|              REACTIVE LAYER              |
|    (Behaviors, Control)                  |
|    - Fast response                       |
|    - Direct sensor-actuator coupling     |
+------------------------------------------+
           ^                    |
    Sensors |                   | Actuators
           |                    v
+------------------------------------------+
|              ENVIRONMENT                 |
+------------------------------------------+

Example - Autonomous Vehicle:
Deliberative: Route planning, destination selection
Executive: Lane change sequences, intersection handling
Reactive: Obstacle avoidance, lane keeping
```

### InteRRaP Architecture

```
InteRRaP (Integration of Reactive behavior and Rational Planning):

+------------------------------------------+
|       COOPERATIVE PLANNING LAYER         |  Social
|    (Multi-agent coordination)            |  Knowledge
+------------------------------------------+
                    |
+------------------------------------------+
|          LOCAL PLANNING LAYER            |  Planning
|    (Single-agent planning)               |  Knowledge
+------------------------------------------+
                    |
+------------------------------------------+
|          BEHAVIOR-BASED LAYER            |  World Model
|    (Reactive behaviors)                  |
+------------------------------------------+
                    |
               WORLD INTERFACE
                    |
              ENVIRONMENT
```

## Comparison of Architectures

### Architecture Comparison Table

| Aspect | Reactive | Deliberative | BDI | Hybrid |
|--------|----------|--------------|-----|--------|
| **Response Time** | Very Fast | Slow | Medium | Variable |
| **Reasoning** | None | Symbolic | Practical | Mixed |
| **World Model** | None | Complete | Beliefs | Partial |
| **Planning** | No | Yes | Yes | Yes |
| **Adaptability** | Low | Medium | High | High |
| **Complexity** | Low | High | High | Very High |
| **Applications** | Simple robots | Expert systems | Agents | Autonomous systems |

### When to Use Which

```
Use REACTIVE when:
- Fast response is critical
- Environment is simple
- No long-term planning needed
- Resources are limited

Use DELIBERATIVE when:
- Complex reasoning required
- Time for planning is available
- Complete world model exists
- Goals are well-defined

Use BDI when:
- Agent must be autonomous
- Goals may change dynamically
- Social reasoning needed
- Practical reasoning required

Use HYBRID when:
- Multiple requirements exist
- Need both fast and planned responses
- Complex real-world applications
- Varying time constraints
```

## Summary

| Architecture | Key Feature | Main Use |
|--------------|-------------|----------|
| **Simple Reflex** | Condition-action rules | Simple tasks |
| **Model-Based** | Internal world model | Partial observability |
| **Goal-Based** | Planning to achieve goals | Complex goals |
| **Utility-Based** | Maximize expected utility | Decision making |
| **BDI** | Beliefs, Desires, Intentions | Autonomous agents |
| **Subsumption** | Layered behaviors | Robots |
| **Hybrid/3T** | Multiple layers | Real-world systems |

## Key Concepts

```
Agent Types by Capability:
Reactive < Model-Based < Goal-Based < Utility-Based < Learning

BDI Components:
B: What agent knows/believes
D: What agent wants (goals)
I: What agent is committed to do

Hybrid Layer Responsibilities:
Reactive: Fast, simple responses
Executive: Sequencing, monitoring
Deliberative: Planning, reasoning
```

## Exam Tips

1. **Know the hierarchy**: Simple reflex < Model-based < Goal-based < Utility-based

2. **BDI**: Remember Beliefs (knowledge), Desires (goals), Intentions (commitments)

3. **Subsumption**: Layers suppress lower layers, no central control

4. **Hybrid architectures**: Combine reactive and deliberative capabilities

5. **Utility function**: Maps states to real numbers representing desirability

6. **Common question**: Compare architectures for specific scenarios

## Practice Questions

1. **Compare and contrast** simple reflex agents and model-based agents.

2. **Design a BDI agent** for a vacuum cleaner robot. Define its beliefs, desires, and intentions.

3. **Explain subsumption architecture** with an example of a mobile robot.

4. **When would you choose** a utility-based agent over a goal-based agent?

5. **Describe the three-layer architecture** and explain the role of each layer.

6. **What are the advantages and disadvantages** of reactive vs deliberative architectures?
