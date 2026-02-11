---
title: "Fuzzy Inference"
lastUpdated: "2024-02-10"
---

# Fuzzy Inference

## Introduction

**Fuzzy Inference** is the process of mapping input values to output values using fuzzy logic rules. It is the core reasoning mechanism in fuzzy systems, enabling approximate reasoning similar to human decision-making.

> **Key Concept**: Fuzzy inference uses IF-THEN rules with fuzzy sets to make decisions based on imprecise or uncertain information.

## Fuzzy Rules

### Rule Structure

```
Fuzzy IF-THEN Rule:

IF <antecedent> THEN <consequent>

Where:
- Antecedent: Fuzzy condition (premise)
- Consequent: Fuzzy conclusion (action)

Example Rules:
IF temperature IS hot THEN fan_speed IS high
IF distance IS small AND velocity IS high THEN brake IS strong

Rule Components:
+----------------------------------------------------------+
| IF    | temperature IS hot  | Antecedent (premise)       |
|       |  AND pressure IS low|                            |
+-------+---------------------+----------------------------+
| THEN  | valve IS open       | Consequent (conclusion)    |
+----------------------------------------------------------+
```

### Rule Base

```
Rule Base Example: Air Conditioner Control

Rule 1: IF temp IS cold THEN power IS off
Rule 2: IF temp IS cool THEN power IS low
Rule 3: IF temp IS comfortable THEN power IS medium
Rule 4: IF temp IS warm THEN power IS high
Rule 5: IF temp IS hot THEN power IS maximum

        Temperature                    Power
   Cold Cool Comf Warm Hot       Off Low Med High Max
    |    |    |    |    |         |   |   |   |   |
    *    *    *    *    *         *   *   *   *   *
   /|\  /|\  /|\  /|\  /|\       /|\ /|\ /|\ /|\ /|\
  / | \/ | \/ | \/ | \/ | \     / | \ | \ | \ | \ | \
 /  | /\ | /\ | /\ | /\ |  \   /  | / \ | / \ | / \ | \
    |    |    |    |    |         |   |   |   |   |
   15   20   25   30   35        0   25  50  75  100 (%)
```

## Fuzzy Inference Systems

### Types of FIS

```
Two Main Types:

1. MAMDANI FIS (Most common)
   - Fuzzy consequent
   - IF x IS A THEN y IS B
   - Output: Fuzzy set, needs defuzzification

2. SUGENO FIS (TSK)
   - Crisp consequent (function)
   - IF x IS A THEN y = f(x)
   - Output: Weighted average, no defuzzification

Comparison:
+--------------+-------------------+------------------+
| Aspect       | Mamdani           | Sugeno           |
+--------------+-------------------+------------------+
| Consequent   | Fuzzy set         | Function/constant|
| Output       | Fuzzy set         | Crisp value      |
| Defuzzify    | Required          | Not required     |
| Computation  | More intensive    | More efficient   |
| Interpretable| More intuitive    | Less intuitive   |
+--------------+-------------------+------------------+
```

## Mamdani Inference

### Step-by-Step Process

```
Mamdani Fuzzy Inference Steps:

1. FUZZIFICATION
   - Convert crisp inputs to fuzzy membership values

2. RULE EVALUATION
   - Apply fuzzy operators (AND/OR) to antecedents
   - Get firing strength for each rule

3. IMPLICATION
   - Apply firing strength to consequent
   - Truncate/scale the consequent fuzzy set

4. AGGREGATION
   - Combine all rule outputs into single fuzzy set

5. DEFUZZIFICATION
   - Convert aggregated fuzzy output to crisp value


    Input      Fuzzify    Rules    Aggregate    Defuzzify    Output
      x    -->  mu(x)  --> Apply --> Combine  -->  Crisp  -->   y
             membership    rules     outputs       value
```

### Detailed Example

```
Problem: Tipping System
Inputs: Service Quality, Food Quality
Output: Tip Percentage

Membership Functions:
Service: Poor, Good, Excellent [0-10]
Food: Bad, Good, Delicious [0-10]
Tip: Cheap, Average, Generous [0-25%]

Rules:
R1: IF service IS poor OR food IS bad THEN tip IS cheap
R2: IF service IS good THEN tip IS average
R3: IF service IS excellent OR food IS delicious THEN tip IS generous

Given: Service = 7.5, Food = 6.5

Step 1: FUZZIFICATION
Service = 7.5:
  muPoor(7.5) = 0.0
  muGood(7.5) = 0.4
  muExcellent(7.5) = 0.6

Food = 6.5:
  muBad(6.5) = 0.0
  muGood(6.5) = 0.7
  muDelicious(6.5) = 0.3

Step 2: RULE EVALUATION
R1: max(0.0, 0.0) = 0.0  (poor OR bad)
R2: 0.4                  (good)
R3: max(0.6, 0.3) = 0.6  (excellent OR delicious)

Step 3: IMPLICATION (Truncation method)
R1 output: Cheap truncated at 0.0
R2 output: Average truncated at 0.4
R3 output: Generous truncated at 0.6

Step 4: AGGREGATION (Maximum)
Combine truncated outputs using max

Step 5: DEFUZZIFICATION (Centroid)
y = integral(mu(y) * y) / integral(mu(y))
```

## Implication Methods

### Common Methods

```
1. MIN (Mamdani) - Truncation:
   mu_output(y) = min(alpha, mu_consequent(y))

   Original:        Truncated (alpha=0.6):
       *                   ___
      /|\               __/   \__
     / | \             /         \
    /  |  \           /           \
   /___|___\         /             \

2. PROD (Larsen) - Scaling:
   mu_output(y) = alpha * mu_consequent(y)

   Original:        Scaled (alpha=0.6):
       *                   *
      /|\                 /|\
     / | \               / | \
    /  |  \             /  |  \
   /___|___\           /___|___\
```

## Aggregation Methods

### Combining Rule Outputs

```
Aggregation Methods:

1. MAXIMUM (Most common):
   mu_agg(y) = max(mu_1(y), mu_2(y), ..., mu_n(y))

2. SUM:
   mu_agg(y) = sum(mu_i(y))  (may exceed 1)

3. PROBABILISTIC OR:
   mu_agg(y) = mu_1 + mu_2 - mu_1*mu_2


Example (Max Aggregation):
Rule 1 output:    Rule 2 output:    Aggregated:
    ___               ___              _____
   /   \             /   \            /     \
  /     \           /     \          /       \
 /       \         /       \        /         \
          max            =
```

## Defuzzification Methods

### Common Methods

```
1. CENTROID (Center of Gravity):
   y* = integral(mu(y) * y dy) / integral(mu(y) dy)

   Most common method
   Discrete: y* = sum(mu_i * y_i) / sum(mu_i)

      ___
     /   \
    /     \___
   /          \
   |     *     |   * = centroid
   +-----|-----+
         y*


2. BISECTOR:
   Find y where area is divided in half

      ___
     /   \
    /     \___
   /    |     \
   |    |     |
   +----|-----+
        y*


3. MOM (Mean of Maximum):
   Average of y values where mu is maximum

      ___
     /   \
    /     \
   |  ***  |   Mean of *** values
   +---|---+
       y*


4. LOM/SOM (Largest/Smallest of Maximum):
   Largest or smallest y with maximum mu


5. CENTER OF SUMS:
   y* = sum_i(y_ci * A_i) / sum_i(A_i)
   Where y_ci = centroid of rule i output
         A_i = area of rule i output
```

### Defuzzification Comparison

| Method | Description | Use Case |
|--------|-------------|----------|
| **Centroid** | Center of gravity | General purpose |
| **Bisector** | Equal area division | Symmetric outputs |
| **MOM** | Mean of max region | Fast computation |
| **LOM** | Largest of maxima | Bias toward higher |
| **SOM** | Smallest of maxima | Bias toward lower |

## Sugeno Inference

### Sugeno FIS Process

```
Sugeno (TSK) Inference:

Rule format:
IF x IS A THEN z = f(x)

Types:
- Zero-order: z = constant
- First-order: z = ax + b

Output (Weighted Average):
z* = sum(w_i * z_i) / sum(w_i)

Where:
  w_i = firing strength of rule i
  z_i = output of rule i


Example:
Rule 1: IF x IS low THEN z1 = 0.1x + 5
Rule 2: IF x IS high THEN z2 = 0.5x + 2

Given x = 7:
  mu_low(7) = 0.3    --> w1 = 0.3
  mu_high(7) = 0.7   --> w2 = 0.7

  z1 = 0.1(7) + 5 = 5.7
  z2 = 0.5(7) + 2 = 5.5

Output:
z* = (0.3 * 5.7 + 0.7 * 5.5) / (0.3 + 0.7)
   = (1.71 + 3.85) / 1.0
   = 5.56
```

## Complete Example

### Mamdani FIS: Temperature Control

```
Input: Temperature (15-35 C)
Output: Fan Speed (0-100%)

Membership Functions:
Temperature: Cold, Normal, Hot
Fan Speed: Slow, Medium, Fast

Rules:
R1: IF temp IS cold THEN fan IS slow
R2: IF temp IS normal THEN fan IS medium
R3: IF temp IS hot THEN fan IS fast

Given: Temperature = 28 C

Step 1: FUZZIFICATION
muCold(28) = 0.0
muNormal(28) = 0.4
muHot(28) = 0.6

Step 2: RULE EVALUATION
R1 firing strength: w1 = 0.0
R2 firing strength: w2 = 0.4
R3 firing strength: w3 = 0.6

Step 3: IMPLICATION (min truncation)
R1: Slow truncated at 0.0 (no contribution)
R2: Medium truncated at 0.4
R3: Fast truncated at 0.6

Step 4: AGGREGATION (max)
Combine R2 and R3 outputs

Step 5: DEFUZZIFICATION (centroid)
Assuming discrete values:
y* = (0.4*50 + 0.6*75) / (0.4 + 0.6)
   = (20 + 45) / 1.0
   = 65%

Fan Speed = 65%
```

## Summary

| Concept | Description |
|---------|-------------|
| **Fuzzy Rule** | IF-THEN statement with fuzzy conditions |
| **Rule Base** | Collection of fuzzy rules |
| **Mamdani** | Fuzzy consequent, needs defuzzification |
| **Sugeno** | Crisp function consequent |
| **Fuzzification** | Convert crisp to fuzzy |
| **Defuzzification** | Convert fuzzy to crisp |
| **Centroid** | Most common defuzzification method |

## Key Formulas

```
Mamdani Implication:
mu_output = min(alpha, mu_consequent)

Aggregation (Max):
mu_agg = max(mu_1, mu_2, ..., mu_n)

Centroid Defuzzification:
y* = sum(mu_i * y_i) / sum(mu_i)

Sugeno Output:
z* = sum(w_i * z_i) / sum(w_i)
```

## Exam Tips

1. **Five steps**: Fuzzification, Rule Evaluation, Implication, Aggregation, Defuzzification

2. **Mamdani vs Sugeno**: Know the key difference (fuzzy vs crisp consequent)

3. **Centroid formula**: Most frequently asked defuzzification method

4. **AND/OR in rules**: AND = min, OR = max (standard)

5. **Firing strength**: Result of evaluating antecedent

6. **Step-by-step**: Be able to trace through complete example

## Practice Questions

1. **Perform Mamdani inference** for given inputs, rules, and membership functions.

2. **Calculate centroid** defuzzification for a given aggregated fuzzy set.

3. **Compare Mamdani and Sugeno** inference systems. When would you use each?

4. **Given a rule base**, determine the output for specific input values.

5. **Apply different defuzzification methods** (centroid, MOM, bisector) to the same fuzzy output.

6. **Design a fuzzy rule base** for a washing machine controller with inputs (dirtiness, load) and output (wash time).
