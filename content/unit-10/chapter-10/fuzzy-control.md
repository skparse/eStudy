---
title: "Fuzzy Control Systems"
lastUpdated: "2024-02-10"
---

# Fuzzy Control Systems

## Introduction

**Fuzzy Control Systems** apply fuzzy logic to control engineering problems. They are particularly useful for complex systems that are difficult to model mathematically but can be described using expert knowledge in the form of linguistic rules.

> **Key Advantage**: Fuzzy controllers can handle nonlinear systems and uncertainty without requiring precise mathematical models.

## Fuzzy Controller Architecture

### Basic Structure

```
Fuzzy Controller Block Diagram:

                    +-----------------------------+
                    |      FUZZY CONTROLLER       |
                    |                             |
                    |  +--------+    +--------+   |
     Crisp   --------->|Fuzzify |    |  Rule  |   |
     Input  |       |  +----+---+    |  Base  |   |
            |       |       |        +----+---+   |
            |       |       v             |       |
            |       |  +--------+         |       |     Crisp
            |       |  |Inference|<-------+       |---> Output
            |       |  | Engine |                 |
            |       |  +----+---+                 |
            |       |       |                     |
            |       |       v                     |
            |       |  +--------+                 |
            |       |  |Defuzzy |                 |
            |       |  +--------+                 |
            |       +-----------------------------+
            |                                     ^
            |         +----------+                |
            +-------->|  Plant   |----------------+
                      | (System) |
                      +----------+

Components:
1. Fuzzification: Convert crisp inputs to fuzzy values
2. Rule Base: IF-THEN rules from expert knowledge
3. Inference Engine: Apply rules to get fuzzy output
4. Defuzzification: Convert fuzzy output to crisp value
```

### Closed-Loop Control

```
Typical Fuzzy Control Loop:

     Reference          Error          Control         Plant
        +    +-------+  e(t)  +------+  u(t)  +------+
  r(t) --->O-------->|Fuzzy  |------>| Plant |------>  y(t)
         - ^         |Control|       |       |    |
           |         +-------+       +-------+    |
           |                                      |
           +--------------------------------------+
                         Feedback

Error: e(t) = r(t) - y(t)
Change in Error: de(t) = e(t) - e(t-1)

Common inputs to fuzzy controller:
- Error (E)
- Change in Error (CE or dE)
```

## Designing a Fuzzy Controller

### Design Steps

```
Fuzzy Controller Design Process:

Step 1: DEFINE INPUTS AND OUTPUTS
+----------------------------------------------------------+
| Inputs:  - Error (E)                                     |
|          - Change in Error (CE)                          |
| Output:  - Control Action (U)                            |
+----------------------------------------------------------+

Step 2: DEFINE MEMBERSHIP FUNCTIONS
+----------------------------------------------------------+
| For each variable, define:                               |
| - Universe of discourse (range)                          |
| - Linguistic terms (NB, NS, Z, PS, PB)                   |
| - Shape (triangular, Gaussian, etc.)                     |
+----------------------------------------------------------+

Step 3: CREATE RULE BASE
+----------------------------------------------------------+
| IF E is NB AND CE is NB THEN U is NB                     |
| IF E is Z AND CE is Z THEN U is Z                        |
| ...                                                      |
+----------------------------------------------------------+

Step 4: SELECT INFERENCE METHOD
+----------------------------------------------------------+
| - Mamdani (most common)                                  |
| - Sugeno                                                 |
+----------------------------------------------------------+

Step 5: SELECT DEFUZZIFICATION METHOD
+----------------------------------------------------------+
| - Centroid                                               |
| - MOM, Bisector, etc.                                    |
+----------------------------------------------------------+
```

### Membership Function Design

```
Common Linguistic Terms (5 or 7 terms):

5 Terms: NB  NS  Z   PS  PB
         |   |   |   |   |
         |   |   |   |   +-- Positive Big
         |   |   |   +------ Positive Small
         |   |   +---------- Zero
         |   +-------------- Negative Small
         +------------------ Negative Big

7 Terms: NB  NM  NS  Z   PS  PM  PB
         (adds Negative Medium, Positive Medium)


Typical Membership Function Layout:

mu
1 |  NB      NS       Z       PS      PB
  |   *       *       *       *       *
  |  /|\     /|\     /|\     /|\     /|\
  | / | \   / | \   / | \   / | \   / | \
  |/  |  \ /  |  \ /  |  \ /  |  \ /  |  \
0 +---|-------|-------|-------|-------|----> x
    -100    -50      0      50     100

Symmetry about zero is common for error variables.
```

## Rule Base Design

### Rule Table

```
Rule Table for 2-Input Controller:

       E
CE     NB    NS    Z     PS    PB
+------+-----+-----+-----+-----+-----+
| NB   | NB  | NB  | NB  | NS  | Z   |
+------+-----+-----+-----+-----+-----+
| NS   | NB  | NB  | NS  | Z   | PS  |
+------+-----+-----+-----+-----+-----+
| Z    | NB  | NS  | Z   | PS  | PB  |
+------+-----+-----+-----+-----+-----+
| PS   | NS  | Z   | PS  | PB  | PB  |
+------+-----+-----+-----+-----+-----+
| PB   | Z   | PS  | PB  | PB  | PB  |
+------+-----+-----+-----+-----+-----+

5 x 5 = 25 rules total

Example Rules from Table:
R1: IF E is NB AND CE is NB THEN U is NB
R2: IF E is NB AND CE is Z THEN U is NB
R3: IF E is Z AND CE is Z THEN U is Z
R4: IF E is PB AND CE is PB THEN U is PB
```

### Rule Interpretation

```
Physical Interpretation:

Error (E):
- E > 0: Output below setpoint (need to increase)
- E < 0: Output above setpoint (need to decrease)
- E = 0: At setpoint

Change in Error (CE):
- CE > 0: Error is increasing
- CE < 0: Error is decreasing
- CE = 0: Error is constant

Control Strategy:
+-----------------+------------------+------------------+
| E               | CE               | Action U         |
+-----------------+------------------+------------------+
| Large positive  | Any              | Strong positive  |
| (far below)     |                  | (increase a lot) |
+-----------------+------------------+------------------+
| Small positive  | Positive         | Positive         |
| (slightly below)| (getting worse)  | (increase)       |
+-----------------+------------------+------------------+
| Zero            | Zero             | Zero             |
| (at setpoint)   | (stable)         | (maintain)       |
+-----------------+------------------+------------------+
| Small negative  | Negative         | Negative         |
| (slightly above)| (getting worse)  | (decrease)       |
+-----------------+------------------+------------------+
```

## Complete Example: Temperature Control

### Problem Definition

```
Temperature Control System:

Goal: Maintain temperature at 25°C
Input: Current temperature (0-50°C)
Output: Heater power (0-100%)

Error = Reference - Actual = 25 - Temp
Range of E: -25 to +25
Range of CE: -10 to +10 (per second)
```

### Membership Functions

```
Error (E) Membership Functions [-25, 25]:

NB       NS        Z        PS       PB
 *        *        *        *        *
 |\      /|\      /|\      /|\      /|
 | \    / | \    / | \    / | \    / |
 |  \  /  |  \  /  |  \  /  |  \  /  |
 |   \/   |   \/   |   \/   |   \/   |
-+----+---+---+----+---+----+---+----+-
-25  -15  -8   0    8   15   25

Change in Error (CE) [-10, 10]:
Similar triangular functions scaled to [-10, 10]

Heater Power (U) [0, 100%]:
Off   Low    Med    High   Full
 *     *      *      *      *
 |\   /|\    /|\    /|\    /|
 | \ / | \  / | \  / | \  / |
 |  X  |  \/  |  \/  |  \/  |
-+--+--+--+---+--+---+--+---+-
 0   25   50   75   100
```

### Inference Example

```
Current Temperature: 22°C
Previous Temperature: 21°C

Calculations:
Error E = 25 - 22 = 3 (slightly below setpoint)
Change CE = (25-22) - (25-21) = 3 - 4 = -1 (error decreasing)

Step 1: Fuzzification
E = 3:
  muZ(3) = 0.6
  muPS(3) = 0.4

CE = -1:
  muNS(-1) = 0.1
  muZ(-1) = 0.9

Step 2: Rule Evaluation
Active Rules:
R1: IF E is Z AND CE is Z THEN U is Med
    w1 = min(0.6, 0.9) = 0.6

R2: IF E is Z AND CE is NS THEN U is Low
    w2 = min(0.6, 0.1) = 0.1

R3: IF E is PS AND CE is Z THEN U is High
    w3 = min(0.4, 0.9) = 0.4

R4: IF E is PS AND CE is NS THEN U is Med
    w4 = min(0.4, 0.1) = 0.1

Step 3: Implication (truncate at firing strength)
R1 output: Med truncated at 0.6
R2 output: Low truncated at 0.1
R3 output: High truncated at 0.4
R4 output: Med truncated at 0.1

Step 4: Aggregation (max)
Combine all outputs

Step 5: Defuzzification (centroid)
Approximate calculation:
U = (0.1*25 + 0.6*50 + 0.4*75) / (0.1+0.6+0.4)
  = (2.5 + 30 + 30) / 1.1
  = 62.5 / 1.1
  = 56.8%

Heater Power = 56.8%
```

## Control Surface

### Visualization

```
Control Surface Plot:

3D surface showing output as function of two inputs:

    U
    |      ____________
    |     /            \
    |    /              \
    |   /                \
    |  /                  \
    | /                    \
    |/______________________\______ E
    /                        \
   /                          \
  /_____________________________\__ CE

The surface shows how control output varies
with different combinations of E and CE.

Top view (contour):
CE
 |     NB    NS    Z    PS    PB
 |    +----+----+----+----+----+
PB    |  Z |  PS|  PB|  PB|  PB|
 |    +----+----+----+----+----+
PS    |  NS|  Z |  PS|  PB|  PB|
 |    +----+----+----+----+----+
Z     |  NB|  NS|  Z |  PS|  PB|
 |    +----+----+----+----+----+
NS    |  NB|  NB|  NS|  Z |  PS|
 |    +----+----+----+----+----+
NB    |  NB|  NB|  NB|  NS|  Z |
 |    +----+----+----+----+----+
      +-------------------------> E
```

## Applications

### Common Applications

| Application | Inputs | Output |
|-------------|--------|--------|
| **AC Controller** | Temp, Humidity | Compressor power |
| **Washing Machine** | Dirt, Load size | Wash time |
| **Cruise Control** | Speed error, Acceleration | Throttle |
| **Camera Autofocus** | Blur, Movement | Lens position |
| **Elevator** | Load, Traffic | Speed |
| **Antilock Brakes** | Slip, Acceleration | Brake pressure |

### Advantages of Fuzzy Control

```
Advantages:
+----------------------------------------------------------+
| 1. No mathematical model needed                          |
| 2. Uses expert knowledge directly                        |
| 3. Handles nonlinearity naturally                        |
| 4. Robust to noise and disturbances                      |
| 5. Easy to understand and modify                         |
| 6. Can combine with conventional controllers             |
+----------------------------------------------------------+

Disadvantages:
+----------------------------------------------------------+
| 1. No guaranteed stability (like PID)                    |
| 2. May require tuning of membership functions            |
| 3. Rule explosion for many inputs                        |
| 4. Less precise than optimal control                     |
+----------------------------------------------------------+
```

## Summary

| Concept | Description |
|---------|-------------|
| **Fuzzy Controller** | Uses fuzzy rules for control |
| **Fuzzification** | Convert crisp input to fuzzy |
| **Rule Base** | IF-THEN rules from expert knowledge |
| **Inference** | Apply rules to get output |
| **Defuzzification** | Convert fuzzy output to crisp |
| **Control Surface** | 3D plot of output vs inputs |

## Design Guidelines

```
Membership Function Tips:
- Use 5-7 terms per variable
- Overlap between adjacent terms (50%)
- Symmetric about zero for error variables

Rule Base Tips:
- Cover all input combinations
- Ensure smooth transitions
- Diagonal symmetry for E-CE tables

Tuning:
- Adjust membership function widths
- Modify rule consequents
- Test with various inputs
```

## Exam Tips

1. **Controller structure**: Know the four main blocks (fuzzify, rules, inference, defuzzify)

2. **Rule table**: Be able to create and interpret E-CE rule table

3. **Design process**: Five main steps in controller design

4. **Applications**: Know common real-world applications

5. **Advantages**: No math model needed, uses expert knowledge

6. **Complete example**: Be able to trace input through entire system

## Practice Questions

1. **Design a fuzzy controller** for a water tank level control system.

2. **Create a rule table** for a 5x5 controller with E and CE inputs.

3. **Given membership functions and rules**, calculate the output for specific inputs.

4. **Explain the physical interpretation** of a rule: IF E is PB AND CE is NB THEN U is PS.

5. **What are the advantages** of fuzzy control over conventional PID control?

6. **Draw the control surface** for a given rule table and explain its shape.
