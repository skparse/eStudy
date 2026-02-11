---
title: "Genetic Operators"
lastUpdated: "2024-02-10"
---

# Genetic Operators

## Introduction

**Genetic Operators** are the mechanisms that drive evolution in genetic algorithms. The three main operators - selection, crossover, and mutation - work together to explore the solution space and converge toward optimal solutions.

> **Key Insight**: Selection provides exploitation (focusing on good solutions), while crossover and mutation provide exploration (discovering new solutions).

## Selection Operators

### Purpose of Selection

```
Selection: Choose individuals for reproduction

Goal: Give better (fitter) individuals higher
      probability of being selected as parents

Balance needed:
- Too strong: Premature convergence
- Too weak: No progress toward optimum

          Selection Pressure
Low <-------------------------> High
Random                          Best only
selection                       selection
(no progress)                   (premature conv.)
```

### Roulette Wheel Selection

```
Roulette Wheel (Fitness Proportionate) Selection:

Probability of selection:
P(i) = f(i) / sum(f(j))

Example:
Individual  Fitness   P(i)
    A         10      10/40 = 0.25
    B         15      15/40 = 0.375
    C          5       5/40 = 0.125
    D         10      10/40 = 0.25
             ----
Total:       40       1.00

Visualization (wheel):
        +-------+
       /    A    \
      /  (25%)    \
     |-------------|
     |      B      |
     |   (37.5%)   |
     |-------------|
      \    C (12.5%)
       \    D (25%) /
        +---------+

Spin the wheel, select where it lands.
B has highest chance of selection.
```

### Tournament Selection

```
Tournament Selection:

1. Randomly select k individuals
2. The fittest wins the tournament
3. Winner becomes a parent
4. Repeat for each parent needed

Example (k=3):
Population: [A(85), B(72), C(91), D(63), E(78)]

Tournament 1: Select B, D, E
  Compare: B(72), D(63), E(78)
  Winner: E (highest fitness)

Tournament 2: Select A, C, E
  Compare: A(85), C(91), E(78)
  Winner: C (highest fitness)

Parents: E and C

Advantages:
- Simple to implement
- Adjustable selection pressure (change k)
- Works with negative fitness values
```

### Rank Selection

```
Rank Selection:

1. Sort population by fitness
2. Assign rank-based probability
3. Select based on rank, not fitness

Example:
Individual  Fitness   Rank   P(rank)
    C         91       4     4/10 = 0.4
    A         85       3     3/10 = 0.3
    E         78       2     2/10 = 0.2
    B         72       1     1/10 = 0.1
             Sum: 10    1.0

Advantage: Prevents dominance by super-fit individuals
Maintains diversity longer
```

### Selection Comparison

| Method | Complexity | Selection Pressure | Notes |
|--------|------------|-------------------|-------|
| Roulette | O(n) | Fitness proportional | Can have premature convergence |
| Tournament | O(k) | Adjustable via k | Most popular |
| Rank | O(n log n) | Moderate, stable | Good for varied fitness ranges |
| Truncation | O(n log n) | Very high | Only top x% reproduce |

## Crossover Operators

### Purpose of Crossover

```
Crossover (Recombination):

Combines genetic material from two parents
to create offspring with mixed characteristics.

Parent 1: [A A A A A A A A]
Parent 2: [B B B B B B B B]
                 ↓ Crossover
Child 1:  [A A A B B B B B]
Child 2:  [B B B A A A A A]

Key parameter: Crossover rate (pc)
- Typical: 0.6 to 0.9
- Probability that crossover occurs
```

### Single-Point Crossover

```
Single-Point Crossover:

1. Select random crossover point
2. Exchange segments after that point

Parent 1: [1 0 1 1 | 0 0 1 0]
Parent 2: [0 1 0 0 | 1 1 0 1]
                 ↓
Child 1:  [1 0 1 1 | 1 1 0 1]
Child 2:  [0 1 0 0 | 0 0 1 0]

Crossover point: Position 4
```

### Two-Point Crossover

```
Two-Point Crossover:

1. Select two random crossover points
2. Exchange segment between points

Parent 1: [1 0 | 1 1 0 0 | 1 0]
Parent 2: [0 1 | 0 0 1 1 | 0 1]
                   ↓
Child 1:  [1 0 | 0 0 1 1 | 1 0]
Child 2:  [0 1 | 1 1 0 0 | 0 1]

Crossover points: 2 and 6
Middle segment is swapped
```

### Uniform Crossover

```
Uniform Crossover:

For each gene, randomly choose parent to inherit from

Mask:     [0 1 1 0 1 0 1 0]  (random)
Parent 1: [A A A A A A A A]
Parent 2: [B B B B B B B B]
                   ↓
Child 1:  [A B B A B A B A]  (0→P1, 1→P2)
Child 2:  [B A A B A B A B]  (opposite)

Each bit has 50% chance from either parent
```

### Crossover for Real-Valued Encoding

```
Arithmetic Crossover:

Child = alpha × Parent1 + (1-alpha) × Parent2

Example (alpha = 0.5):
Parent 1: [3.2, 5.1, 2.8]
Parent 2: [1.6, 4.3, 6.2]

Child 1:  [2.4, 4.7, 4.5]  (average)

BLX-alpha (Blend Crossover):
Generate offspring in range [min-alpha*d, max+alpha*d]
where d = |parent1 - parent2|
```

### Crossover for Permutations

```
Order Crossover (OX):
For TSP and ordering problems

Parent 1: [1 2 3 | 4 5 6 | 7 8 9]
Parent 2: [9 3 7 | 8 2 4 | 5 6 1]

Step 1: Copy segment from P1
Child 1:  [_ _ _ | 4 5 6 | _ _ _]

Step 2: Fill remaining from P2 (preserving order)
P2 order: 9 3 7 8 2 4 5 6 1 (excluding 4,5,6)
        : 9 3 7 8 2 1
Child 1:  [8 2 1 | 4 5 6 | 9 3 7]


PMX (Partially Mapped Crossover):
Uses mapping based on crossover segment
```

## Mutation Operators

### Purpose of Mutation

```
Mutation:
Introduces random changes to maintain diversity

Purpose:
- Prevent premature convergence
- Explore new areas of solution space
- Restore lost genetic material

Key parameter: Mutation rate (pm)
- Typical: 0.001 to 0.05 (very small)
- Too high: Random search
- Too low: May miss good solutions
```

### Bit Flip Mutation (Binary)

```
Bit Flip Mutation:

For each bit, flip with probability pm

Before: [1 0 1 1 0 0 1 0]
               ↓ (flip bit 5)
After:  [1 0 1 1 1 0 1 0]

Example with pm = 0.05:
Each bit has 5% chance of flipping

For 8-bit chromosome:
Expected mutations per chromosome = 8 × 0.05 = 0.4
Most chromosomes unchanged, some have 1 flip
```

### Gaussian Mutation (Real-Valued)

```
Gaussian Mutation:

x' = x + N(0, sigma)

Where N(0, sigma) is random number from
normal distribution with mean 0, std dev sigma

Before: [3.2, 5.1, 2.8]
               ↓ (mutate second gene)
After:  [3.2, 5.4, 2.8]  (5.1 + 0.3)

Sigma typically decreases over generations
(start with large exploration, end with fine-tuning)
```

### Swap Mutation (Permutation)

```
Swap Mutation:
Select two positions, swap values

Before: [1 2 3 4 5 6 7 8 9]
        Swap positions 3 and 7
After:  [1 2 7 4 5 6 3 8 9]


Inversion Mutation:
Select segment, reverse it

Before: [1 2 3 4 5 6 7 8 9]
        Invert segment 3-7
After:  [1 2 7 6 5 4 3 8 9]


Insertion Mutation:
Remove element, insert at new position

Before: [1 2 3 4 5 6 7 8 9]
        Remove 3, insert after 7
After:  [1 2 4 5 6 7 3 8 9]
```

## Elitism

### Concept

```
Elitism:
Preserve best individuals across generations

Without Elitism:
Best solution might be lost due to
random selection, crossover, or mutation

With Elitism:
Top N individuals automatically survive
to next generation

Example (elitism = 2):
Generation t:   [Best1, Best2, Ind3, Ind4, ...]
                   ↓ copy
Generation t+1: [Best1, Best2, new1, new2, ...]

Benefits:
- Guarantees monotonic improvement
- Never lose best solution found
- Typically N = 1 or 2
```

## Complete Generation Example

```
Population Size: 4
Crossover Rate: 0.8
Mutation Rate: 0.1
Elitism: 1

Initial Population:
P1: [1,0,1,1,0] = 22  f(22) = 484
P2: [0,1,1,0,1] = 13  f(13) = 169
P3: [1,1,0,0,1] = 25  f(25) = 625  <-- Elite
P4: [0,0,1,1,0] = 6   f(6)  = 36

Step 1: SELECTION (Tournament, k=2)
Tournament 1: P1 vs P4 → P1 wins
Tournament 2: P3 vs P2 → P3 wins
Tournament 3: P2 vs P4 → P2 wins
Tournament 4: P1 vs P3 → P3 wins

Parents: [P1, P3], [P2, P3]

Step 2: CROSSOVER (rate = 0.8)
Pair 1 (P1, P3): Crossover occurs (random < 0.8)
  P1: [1,0,1|1,0]
  P3: [1,1,0|0,1]
  C1: [1,0,1|0,1] = 21
  C2: [1,1,0|1,0] = 26

Pair 2 (P2, P3): No crossover (random > 0.8)
  C3: [0,1,1,0,1] = 13 (copy P2)
  C4: [1,1,0,0,1] = 25 (copy P3)

Step 3: MUTATION (rate = 0.1)
C1: [1,0,1,0,1] → [1,0,1,0,0] (bit 5 flips) = 20
C2, C3, C4: No mutation

Step 4: EVALUATE FITNESS
C1: f(20) = 400
C2: f(26) = 676  <-- New best!
C3: f(13) = 169
C4: f(25) = 625

Step 5: FORM NEW POPULATION (with elitism)
Keep elite P3 (625), replace worst (C3)
New Population: [C1, C2, P3(elite), C4]
               = [20, 26, 25, 25]

Best fitness improved: 625 → 676
```

## Summary

| Operator | Purpose | Key Parameter |
|----------|---------|---------------|
| **Selection** | Choose parents | Selection pressure |
| **Crossover** | Combine solutions | Rate (0.6-0.9) |
| **Mutation** | Introduce diversity | Rate (0.001-0.05) |
| **Elitism** | Preserve best | Count (1-2) |

## Key Formulas

```
Roulette Wheel Probability:
P(i) = f(i) / sum(f(j))

Expected Mutations:
E[mutations] = chromosome_length × mutation_rate

Crossover Types:
- Single-point: 1 cut
- Two-point: 2 cuts, swap middle
- Uniform: Each gene independent

Selection Pressure:
Tournament: Increase k for higher pressure
Rank: Linear or exponential ranking
```

## Exam Tips

1. **Selection methods**: Know roulette wheel probability calculation

2. **Crossover types**: Be able to perform single-point, two-point, uniform

3. **Mutation rates**: Very small (0.001-0.05), prevents premature convergence

4. **Elitism**: Preserves best solutions, guarantees monotonic improvement

5. **Order crossover**: Important for permutation problems (TSP)

6. **Tournament selection**: Most practical, adjustable via k

## Practice Questions

1. **Calculate selection probabilities** using roulette wheel for fitness values [20, 35, 15, 30].

2. **Perform single-point crossover** at position 4 on [1,0,1,1,0,1,0,1] and [0,1,0,0,1,0,1,0].

3. **Apply bit flip mutation** with pm=0.125 to [1,0,1,1,0,0,1,0]. What is expected number of flips?

4. **Explain why elitism** is important in genetic algorithms.

5. **Compare tournament and roulette wheel** selection. What are advantages of each?

6. **Design crossover operator** for TSP problem that preserves valid city tours.
