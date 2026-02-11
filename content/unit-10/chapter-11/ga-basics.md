---
title: "GA Basics"
lastUpdated: "2024-02-10"
---

# Genetic Algorithm Basics

## Introduction

**Genetic Algorithms (GAs)** are optimization techniques inspired by natural evolution. They use concepts like selection, crossover, and mutation to evolve solutions to complex problems over successive generations.

> **Key Concept**: GAs mimic the process of natural selection - the fittest individuals survive and reproduce, passing their "genes" (solution characteristics) to the next generation.

## Biological Inspiration

### Natural Evolution vs GA

```
Natural Evolution:              Genetic Algorithm:

Population of organisms    -->  Population of solutions
Chromosomes/DNA            -->  Encoded solutions (strings)
Genes                      -->  Solution components
Fitness (survival ability) -->  Objective function value
Natural Selection          -->  Selection operator
Mating/Reproduction        -->  Crossover operator
Mutation                   -->  Mutation operator
Generations                -->  Iterations

Evolution Process:
+----------------------------------------------------------+
|  Nature                    |  Genetic Algorithm          |
+----------------------------------------------------------+
| Environment challenge      | Problem to solve            |
| Survival of fittest        | Selection of best solutions |
| Offspring inherit traits   | Crossover combines solutions|
| Random genetic variation   | Mutation explores new areas |
| Species evolve over time   | Solutions improve over      |
|                            | generations                 |
+----------------------------------------------------------+
```

## GA Terminology

### Key Terms

```
CHROMOSOME (Individual):
A candidate solution encoded as a string
Example: [1, 0, 1, 1, 0, 0, 1, 0]

GENE:
A single element (position) in the chromosome
Example: The "1" at position 3

ALLELE:
Possible values a gene can take
Example: {0, 1} for binary encoding

POPULATION:
Collection of chromosomes (candidate solutions)
Example: 100 different binary strings

GENERATION:
One iteration of the evolutionary cycle
(selection, crossover, mutation)

GENOTYPE:
The encoded representation (the chromosome)
Example: [1, 0, 1, 1]

PHENOTYPE:
The actual solution the chromosome represents
Example: x = 11 (binary 1011 = decimal 11)

FITNESS:
Quality measure of a solution
Example: f(x) = x² → f(11) = 121
```

### Visual Representation

```
Population of Chromosomes:

Individual 1: [1|0|1|1|0|0|1|0] --> Fitness: 85
                 Gene    Alleles: 0 or 1

Individual 2: [0|1|0|1|1|0|0|1] --> Fitness: 72

Individual 3: [1|1|0|0|1|1|0|1] --> Fitness: 91  <-- Fittest

Individual 4: [0|0|1|1|0|1|1|0] --> Fitness: 63
      ...
Individual N: [1|0|0|1|1|0|1|1] --> Fitness: 78
```

## Basic GA Structure

### Algorithm Framework

```
Algorithm: GENETIC-ALGORITHM

function GA(fitness_function, population_size, max_generations):
    // Step 1: Initialization
    P(0) = generate_initial_population(population_size)
    evaluate_fitness(P(0))
    t = 0

    // Step 2: Evolution loop
    while not termination_condition(t):

        // Step 3: Selection
        parents = select_parents(P(t))

        // Step 4: Crossover
        offspring = crossover(parents)

        // Step 5: Mutation
        offspring = mutate(offspring)

        // Step 6: Evaluate fitness
        evaluate_fitness(offspring)

        // Step 7: Create new population
        P(t+1) = form_new_population(P(t), offspring)

        t = t + 1

    return best_individual(P(t))
```

### Flowchart

```
    +-------------------+
    |  Initialize       |
    |  Population       |
    +--------+----------+
             |
             v
    +--------+----------+
    | Evaluate Fitness  |<--------------+
    +--------+----------+               |
             |                          |
             v                          |
    +--------+----------+               |
    | Selection         |               |
    | (Choose parents)  |               |
    +--------+----------+               |
             |                          |
             v                          |
    +--------+----------+               |
    | Crossover         |               |
    | (Recombination)   |               |
    +--------+----------+               |
             |                          |
             v                          |
    +--------+----------+               |
    | Mutation          |               |
    +--------+----------+               |
             |                          |
             v                          |
    +--------+----------+     No        |
    | Termination?      |---------+     |
    +--------+----------+         |     |
             | Yes                |     |
             v                    +-----+
    +--------+----------+
    | Return Best       |
    | Solution          |
    +-------------------+
```

## Encoding Methods

### Binary Encoding

```
Binary Encoding:
Most common, uses 0s and 1s

Example: Optimize x in [0, 31]
Solution: Use 5-bit binary string

Chromosome: [1, 0, 1, 1, 0]
Decoding:   1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 22

x = 22 is the decoded solution

For range [a, b] with n bits:
x = a + (b-a) × (decimal_value / (2^n - 1))

Example: Range [0, 10], 4 bits, chromosome [1,0,1,0]
decimal = 10
x = 0 + (10-0) × (10 / 15) = 6.67
```

### Real-Valued Encoding

```
Real-Valued Encoding:
Genes are real numbers directly

Example: Optimize f(x, y, z)
Chromosome: [3.14, -2.5, 7.89]

Advantages:
- No encoding/decoding needed
- Higher precision
- Natural for continuous problems
```

### Other Encodings

| Encoding | Format | Use Case |
|----------|--------|----------|
| **Binary** | [1,0,1,1,0] | Integer/discrete problems |
| **Real** | [3.14, 2.71] | Continuous optimization |
| **Permutation** | [3,1,4,2,5] | Ordering problems (TSP) |
| **Tree** | Expression tree | Genetic programming |

## Fitness Function

### Definition

```
Fitness Function:
Measures the quality of a solution

Properties:
- Maps chromosome to a numerical value
- Higher (or lower) is better
- Guides the search process

Example: Maximize f(x) = x²
Chromosome: [1,0,1,1] = 11
Fitness: f(11) = 121

Example: Minimize distance (TSP)
Chromosome: [1,3,2,4,5] (city order)
Fitness: 1/total_distance (maximize reciprocal)

Fitness = objective_function(decode(chromosome))
```

### Fitness Scaling

```
Fitness Scaling Methods:

1. LINEAR SCALING:
   f' = a × f + b
   Prevents premature convergence

2. SIGMA SCALING:
   f' = max(0, f - (f_avg - c × sigma))
   Based on standard deviation

3. RANK-BASED:
   Rank individuals, assign fitness by rank
   Avoids fitness value extremes

4. BOLTZMANN SCALING:
   f' = exp(f / T)
   Temperature T decreases over time
```

## Simple Example

### Maximize f(x) = x², x in [0, 31]

```
Step 1: Encoding
Use 5-bit binary encoding (covers 0-31)

Step 2: Initial Population (4 individuals)
P1: [0,1,1,0,0] = 12  --> f(12) = 144
P2: [1,0,0,1,0] = 18  --> f(18) = 324
P3: [0,0,1,1,1] = 7   --> f(7)  = 49
P4: [1,1,0,0,1] = 25  --> f(25) = 625  <-- Best

Total fitness = 144 + 324 + 49 + 625 = 1142

Step 3: Selection (Roulette Wheel)
Probability P1 = 144/1142 = 0.126
Probability P2 = 324/1142 = 0.284
Probability P3 = 49/1142  = 0.043
Probability P4 = 625/1142 = 0.547  <-- Highest

P4 most likely to be selected

Step 4: Crossover
Parents: P2 [1,0,0,1,0] and P4 [1,1,0,0,1]
Crossover point: 3
Offspring 1: [1,0,0|0,1] = 9   --> f(9) = 81
Offspring 2: [1,1,0|1,0] = 26  --> f(26) = 676

Step 5: Mutation (flip random bit)
Offspring 2: [1,1,0,1,0] --> [1,1,1,1,0] = 30
f(30) = 900  <-- Better!

Step 6: New population formed, repeat
```

## Termination Conditions

### Common Criteria

```
Termination Conditions:

1. MAXIMUM GENERATIONS:
   Stop after G generations

2. CONVERGENCE:
   Stop when fitness doesn't improve
   for N consecutive generations

3. THRESHOLD:
   Stop when fitness reaches target value

4. STAGNATION:
   Stop when population diversity is too low

5. TIME LIMIT:
   Stop after T seconds/minutes

6. COMBINATION:
   Use multiple criteria (any satisfied)

Typical: Max generations + convergence check
```

## Summary

| Concept | Description |
|---------|-------------|
| **Chromosome** | Encoded candidate solution |
| **Gene** | Single element of chromosome |
| **Population** | Collection of chromosomes |
| **Generation** | One evolutionary cycle |
| **Fitness** | Quality measure of solution |
| **Encoding** | How solutions are represented |

## Key Components

```
GA Components:
1. Encoding: Binary, Real, Permutation
2. Fitness Function: Measures solution quality
3. Selection: Choose parents for reproduction
4. Crossover: Combine parent solutions
5. Mutation: Introduce random variations
6. Replacement: Form new population

Parameters:
- Population size: 50-200 typical
- Crossover rate: 0.6-0.9
- Mutation rate: 0.001-0.05
- Max generations: Problem-dependent
```

## Exam Tips

1. **Terminology**: Know chromosome, gene, allele, genotype, phenotype

2. **Binary encoding**: Be able to encode/decode values

3. **Fitness function**: Understand it guides the search

4. **Algorithm steps**: Initialize, Select, Crossover, Mutate, Repeat

5. **Natural evolution analogy**: Connect GA terms to biology

6. **Termination**: Max generations + convergence are most common

## Practice Questions

1. **Encode the value x = 19** using 5-bit binary encoding.

2. **Calculate fitness** for chromosome [1,0,1,0,1] if f(x) = x².

3. **Describe the main steps** of a genetic algorithm.

4. **Compare binary and real-valued encoding**. When would you use each?

5. **What is the role of fitness function** in a genetic algorithm?

6. **Design a chromosome encoding** for the problem: find (x, y) where x, y in [0, 15].
