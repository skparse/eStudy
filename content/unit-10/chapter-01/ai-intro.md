---
title: "Introduction to Artificial Intelligence"
lastUpdated: "2026-02-10"
---

# Introduction to Artificial Intelligence

## What is Artificial Intelligence?

Artificial Intelligence (AI) is the branch of computer science that aims to create intelligent machines capable of performing tasks that typically require human intelligence. These tasks include learning, reasoning, problem-solving, perception, language understanding, and decision-making.

### Definition

> **Artificial Intelligence**: The science and engineering of making intelligent machines, especially intelligent computer programs, that can perform tasks typically requiring human intelligence.

## Four Approaches to AI

AI can be defined along two dimensions:

|                    | **Human-Based**                | **Ideal/Rational**              |
|--------------------|--------------------------------|---------------------------------|
| **Thought Process**| Thinking Humanly               | Thinking Rationally             |
| **Behavior**       | Acting Humanly                 | Acting Rationally               |

### 1. Thinking Humanly: Cognitive Modeling Approach

- Focus on understanding how humans think
- Requires understanding of human cognition
- Uses cognitive science and neuroscience
- Example: Creating systems that mimic human problem-solving

### 2. Thinking Rationally: Laws of Thought Approach

- Based on logical reasoning
- Uses formal logic to derive conclusions
- Example: Expert systems using propositional and predicate logic

```
Logical Reasoning Example:
------------------------
Premise 1: All humans are mortal
Premise 2: Socrates is a human
Conclusion: Socrates is mortal

In Logic:
  Human(x) => Mortal(x)
  Human(Socrates)
  ∴ Mortal(Socrates)
```

### 3. Acting Humanly: The Turing Test Approach

The **Turing Test** (proposed by Alan Turing in 1950) provides an operational definition of intelligence.

```
+------------------+                  +------------------+
|                  |    Questions     |                  |
|  Human Evaluator |<---------------->|  Computer/Human  |
|   (Interrogator) |    Responses     |    (Unknown)     |
+------------------+                  +------------------+

If the evaluator cannot distinguish between the computer
and human responses, the computer is said to be intelligent.
```

**Capabilities Required to Pass the Turing Test:**

| Capability | Description |
|------------|-------------|
| Natural Language Processing | Communicate in human language |
| Knowledge Representation | Store and retrieve information |
| Automated Reasoning | Draw conclusions from stored information |
| Machine Learning | Adapt to new circumstances and detect patterns |

**Total Turing Test** (includes physical interaction):
- Computer Vision - to perceive objects
- Robotics - to manipulate objects and move

### 4. Acting Rationally: Rational Agent Approach

- Focus on doing the right thing
- A **rational agent** acts to achieve the best outcome (or best expected outcome under uncertainty)
- Most prevalent approach in modern AI

## Intelligent Agents

An **agent** is anything that perceives its environment through **sensors** and acts upon it through **actuators**.

```
                    AGENT
         +------------------------+
         |                        |
Sensors  |     +------------+     |  Actuators
-------->|     |            |     |---------->
Percepts |     |  Agent     |     | Actions
         |     |  Function  |     |
         |     +------------+     |
         |                        |
         +------------------------+
                    ^
                    |
              Environment
```

### Agent Components

| Component | Human Agent | Robot Agent | Software Agent |
|-----------|-------------|-------------|----------------|
| Sensors | Eyes, ears, skin | Cameras, infrared sensors | File inputs, network requests |
| Actuators | Hands, legs, voice | Motors, grippers | Display outputs, file writes |

### Agent Function vs Agent Program

- **Agent Function**: Mathematical description mapping percept sequences to actions
  - f: P* → A

- **Agent Program**: Implementation of the agent function on a physical system

## Rationality

### Definition

A **rational agent** selects actions that maximize its expected **performance measure**, given:
- The evidence provided by the percept sequence
- Built-in knowledge the agent has

### Performance Measure

A performance measure evaluates the success of an agent's behavior:

| Agent Type | Example Performance Measure |
|------------|----------------------------|
| Vacuum Cleaner | Amount of dirt cleaned in time T |
| Chess Player | Win/lose ratio, Elo rating |
| Taxi Driver | Safety, legality, comfort, trip time |
| Medical Diagnosis | Accuracy of diagnosis, patient outcome |

### Rationality vs Perfection

| Aspect | Rationality | Perfection |
|--------|-------------|------------|
| Definition | Maximizes expected performance | Always achieves optimal outcome |
| Feasibility | Achievable | Often impossible |
| Knowledge | Based on available information | Requires complete information |

## PEAS Framework

PEAS describes the task environment for an agent:

- **P**erformance Measure
- **E**nvironment
- **A**ctuators
- **S**ensors

### Example: Autonomous Taxi

```
+-----------------------------------------------------------+
|                    AUTONOMOUS TAXI                         |
+-----------------------------------------------------------+
| Performance | Safe, fast, legal, comfortable, profitable   |
| Measure     |                                               |
+-------------+-----------------------------------------------+
| Environment | Roads, traffic, pedestrians, weather,         |
|             | customers, other vehicles                     |
+-------------+-----------------------------------------------+
| Actuators   | Steering, accelerator, brake, signal,        |
|             | horn, display                                 |
+-------------+-----------------------------------------------+
| Sensors     | Cameras, LIDAR, GPS, speedometer,            |
|             | engine sensors, keyboard                      |
+-----------------------------------------------------------+
```

### Example: Medical Diagnosis System

```
+-----------------------------------------------------------+
|               MEDICAL DIAGNOSIS SYSTEM                     |
+-----------------------------------------------------------+
| Performance | Accurate diagnosis, minimize costs,          |
| Measure     | patient health outcome                        |
+-------------+-----------------------------------------------+
| Environment | Hospital, patients, doctors, medical         |
|             | records, lab results                          |
+-------------+-----------------------------------------------+
| Actuators   | Display recommendations, generate reports,   |
|             | request tests                                 |
+-------------+-----------------------------------------------+
| Sensors     | Keyboard input, patient data files,          |
|             | lab interfaces                                |
+-----------------------------------------------------------+
```

## Environment Types

### Classification of Environments

| Property | Type 1 | Type 2 | Description |
|----------|--------|--------|-------------|
| Observability | Fully Observable | Partially Observable | Can the agent see the complete state? |
| Agents | Single Agent | Multi-Agent | One or multiple agents? |
| Determinism | Deterministic | Stochastic | Is the next state completely determined? |
| Episodic vs Sequential | Episodic | Sequential | Do actions affect future decisions? |
| Static vs Dynamic | Static | Dynamic | Does environment change while agent deliberates? |
| Discrete vs Continuous | Discrete | Continuous | Finite or infinite states/actions? |
| Known vs Unknown | Known | Unknown | Are the rules of the environment known? |

### Environment Examples

```
Environment Comparison Table:
+------------------+-------+-------+-------+-------+-------+-------+
| Environment      | Obs.  | Det.  | Epis. | Stat. | Disc. | Agent |
+------------------+-------+-------+-------+-------+-------+-------+
| Chess (with clock)|Fully | Yes   | No    | Semi  | Yes   | Multi |
| Chess (no clock) | Fully | Yes   | No    | Yes   | Yes   | Multi |
| Poker            | Part. | No    | No    | Yes   | Yes   | Multi |
| Backgammon       | Fully | No    | No    | Yes   | Yes   | Multi |
| Taxi Driving     | Part. | No    | No    | No    | No    | Multi |
| Medical Diagnosis| Part. | No    | No    | No    | No    | Single|
| Image Analysis   | Fully | Yes   | Yes   | Semi  | No    | Single|
| Robot Navigation | Part. | No    | No    | No    | No    | Multi |
+------------------+-------+-------+-------+-------+-------+-------+
```

## History of AI

### Timeline of Key Events

```
1943 ──── McCulloch & Pitts: First mathematical model of neurons
   │
1950 ──── Alan Turing: "Computing Machinery and Intelligence"
   │      Proposes the Turing Test
   │
1956 ──── Dartmouth Conference: Birth of AI as a field
   │      Term "Artificial Intelligence" coined
   │
1966 ──── ELIZA: First chatbot (Joseph Weizenbaum)
   │
1969 ──── SHAKEY: First general-purpose mobile robot
   │
1972 ──── MYCIN: Expert system for medical diagnosis
   │
1980s ─── Expert Systems boom
   │      First AI Winter begins (late 1980s)
   │
1997 ──── Deep Blue defeats Garry Kasparov
   │
2011 ──── IBM Watson wins Jeopardy!
   │
2012 ──── Deep Learning breakthrough (AlexNet)
   │
2016 ──── AlphaGo defeats Lee Sedol
   │
2017 ──── Transformer architecture introduced
   │
2020s ─── Large Language Models (GPT, BERT, etc.)
   │      Generative AI revolution
   ▼
Present
```

## Applications of AI

### Current AI Applications

| Domain | Applications |
|--------|-------------|
| Healthcare | Disease diagnosis, drug discovery, medical imaging |
| Finance | Fraud detection, algorithmic trading, risk assessment |
| Transportation | Self-driving cars, traffic optimization, route planning |
| Entertainment | Game AI, content recommendation, music generation |
| Manufacturing | Quality control, predictive maintenance, robotics |
| Customer Service | Chatbots, sentiment analysis, personalization |
| Security | Facial recognition, threat detection, cybersecurity |

## Summary

| Concept | Key Points |
|---------|------------|
| AI Definition | Making intelligent machines that perform human-like tasks |
| Four Approaches | Thinking/Acting Humanly/Rationally |
| Turing Test | Operational test for machine intelligence |
| Rational Agent | Acts to maximize expected performance |
| PEAS | Performance, Environment, Actuators, Sensors |
| Environment Properties | Observable, Deterministic, Episodic, Static, Discrete |

## Key Formulas

### Rationality Equation

```
Rational Action = argmax E[U(outcome) | evidence, knowledge]
                   action

Where:
  E[U] = Expected Utility
  evidence = percept sequence
  knowledge = prior knowledge of the agent
```

### Agent Function

```
Agent Function: f : P* → A

Where:
  P* = set of all possible percept sequences
  A = set of all possible actions
```

## Practice Questions

1. **Define Artificial Intelligence** and explain the four approaches to AI.

2. **Describe the Turing Test.** What capabilities must a computer have to pass it?

3. **What is a rational agent?** How does rationality differ from perfection?

4. **Apply the PEAS framework** to a robot vacuum cleaner.

5. **Classify the environment** of an online chess game according to all environment properties.

6. **Compare and contrast** the "thinking humanly" and "thinking rationally" approaches to AI.
