---
title: "Fitness Functions"
lastUpdated: "2024-02-10"
---

# Fitness Functions

## Introduction

The **Fitness Function** (also called evaluation function or objective function) measures the quality of each candidate solution in a genetic algorithm. It is the driving force that guides the evolutionary search toward optimal solutions.

> **Key Insight**: The fitness function is problem-specific and must accurately reflect what makes a solution "good" for the problem at hand.

## Role of Fitness Function

### Importance

```
Fitness Function in GA:

             +-------------------+
             |                   |
Chromosome ─>│ FITNESS FUNCTION  │─> Fitness Value
             |                   |
             +-------------------+

Purpose:
1. Evaluate solution quality
2. Guide selection (better fitness = more likely to reproduce)
3. Define the optimization objective
4. Determine convergence

Good Fitness Function:
- Accurately measures solution quality
- Computationally efficient
- Provides gradient (smooth landscape)
- Distinguishes between similar solutions
```

### Fitness vs Objective Function

```
Relationship:

OBJECTIVE FUNCTION: f(x)
- The actual function being optimized
- May be minimization or maximization

FITNESS FUNCTION: F(x)
- Used by GA for selection
- Always: Higher fitness = Better solution

Conversion for Minimization:
F(x) = 1 / (1 + f(x))      (for f(x) >= 0)
F(x) = C - f(x)            (for bounded f(x))
F(x) = -f(x)               (if negative OK)

Example:
Minimize f(x) = x²

Objective: f(10) = 100, f(2) = 4
Better solution: x = 2 (smaller)

Fitness: F(x) = 1/(1+x²)
F(10) = 1/101 = 0.0099
F(2) = 1/5 = 0.2        <-- Higher fitness (better)
```

## Fitness Landscape

### Visualization

```
Fitness Landscape:
Surface showing fitness as function of solution space

             *  Global Maximum
            /|\
           / | \     * Local Maximum
          /  |  \   /\
         /   |   \ /  \
        /    |    X    \
       /     |   / \    \
      /      |  /   \    \
_____/       | /     \    \_____
     Solution Space

Features:
- Peaks: High fitness regions (maxima)
- Valleys: Low fitness regions (minima)
- Plateaus: Flat regions (constant fitness)
- Ridges: Connected high-fitness areas
```

### Landscape Characteristics

```
1. SMOOTH LANDSCAPE (Easy):
       _______
      /       \
     /         \
____/           \____

- Gradual fitness changes
- Easy for GA to navigate
- Hill climbing works

2. RUGGED LANDSCAPE (Hard):
    /\    /\
   /  \  /  \    /\
  /    \/    \  /  \
_/            \/    \_

- Many local optima
- GA may get stuck
- Requires diversity maintenance

3. DECEPTIVE LANDSCAPE (Very Hard):
    *  Global opt
   /|
  / |    ______
 /  |   /      \
/   |__/        \____
    Leads away from global opt

- Local gradient misleads search
- Requires special techniques
```

## Fitness Function Design

### Design Guidelines

```
Fitness Function Design Steps:

1. DEFINE OBJECTIVES
   - What are we optimizing?
   - Maximize or minimize?
   - Single or multiple objectives?

2. IDENTIFY CONSTRAINTS
   - What makes a solution invalid?
   - Hard constraints (must satisfy)
   - Soft constraints (prefer to satisfy)

3. FORMULATE FUNCTION
   - Mathematical expression
   - Weighted combination if multiple objectives

4. HANDLE CONSTRAINTS
   - Penalty method
   - Repair method
   - Decoder method

5. TEST AND REFINE
   - Check for discrimination
   - Verify computational efficiency
   - Adjust scaling if needed
```

### Multi-Objective Fitness

```
Multi-Objective Optimization:

Multiple competing objectives:
f1(x): Minimize cost
f2(x): Maximize quality
f3(x): Minimize time

Approaches:

1. WEIGHTED SUM:
F(x) = w1*f1(x) + w2*f2(x) + w3*f3(x)
(Normalize and assign weights)

2. PARETO DOMINANCE:
Solution A dominates B if:
- A is no worse than B in all objectives
- A is strictly better in at least one

Pareto Front:
    Quality
       |      *
       |    *
       |  *
       |*______________
              Cost

3. LEXICOGRAPHIC:
Optimize objectives in priority order
```

## Constraint Handling

### Penalty Functions

```
Penalty Method:
Add penalty for constraint violations

F(x) = f(x) - P(x)

Where P(x) = sum of penalties for violations

Example: Optimize f(x) = x² subject to x <= 10

Without penalty:
  f(15) = 225  <-- Looks better but violates constraint!

With penalty:
  P(x) = { 0         if x <= 10
         { 1000*(x-10)² otherwise

  F(15) = 225 - 1000*(5)² = 225 - 25000 = -24775
  F(10) = 100 - 0 = 100  <-- Now preferred

Penalty Types:
- Static: Fixed penalty
- Dynamic: Increases over generations
- Adaptive: Adjusts based on population
```

### Death Penalty

```
Death Penalty:
Infeasible solutions get zero fitness

F(x) = { f(x)  if x is feasible
       { 0     otherwise

Advantage: Simple, strict enforcement
Disadvantage: May eliminate useful genetic material

Better alternative: Repair infeasible solutions
```

## Common Fitness Functions

### Benchmark Functions

```
1. SPHERE FUNCTION:
f(x) = sum(xi²)
Minimum: f(0,0,...,0) = 0
Smooth, easy to optimize

2. RASTRIGIN FUNCTION:
f(x) = 10n + sum(xi² - 10*cos(2*pi*xi))
Highly multimodal (many local minima)
Tests global search ability

3. ROSENBROCK FUNCTION:
f(x) = sum(100*(xi+1 - xi²)² + (xi - 1)²)
Narrow valley, hard to optimize
Tests convergence

4. GRIEWANK FUNCTION:
f(x) = 1 + sum(xi²/4000) - prod(cos(xi/sqrt(i)))
Many local minima, tests diversity
```

### Problem-Specific Examples

```
1. TRAVELING SALESMAN (TSP):
Fitness = 1 / total_distance
(Shorter route = higher fitness)

Chromosome: [3, 1, 4, 2, 5] (city order)
Distance: d(3,1) + d(1,4) + d(4,2) + d(2,5) + d(5,3)

2. KNAPSACK PROBLEM:
Fitness = total_value - penalty*(excess_weight)
Maximize value within weight limit

Chromosome: [1, 0, 1, 1, 0] (item selection)
Value: v1 + v3 + v4
Weight: w1 + w3 + w4

3. SCHEDULING:
Fitness = -makespan - tardiness_penalty
Minimize completion time and lateness

4. NEURAL NETWORK TRAINING:
Fitness = 1 / (1 + MSE)
Minimize prediction error
```

## Fitness Scaling

### Why Scaling?

```
Problems without scaling:

Early generations:
Fitness: [100, 105, 110, 500]
Super-fit individual dominates selection

Late generations:
Fitness: [498, 499, 500, 501]
All individuals nearly equal selection probability

Scaling adjusts selection pressure throughout evolution
```

### Scaling Methods

```
1. LINEAR SCALING:
F' = a*F + b

Choose a, b such that:
- F'_avg = F_avg
- F'_max = C * F'_avg  (C typically 1.2-2.0)

2. SIGMA SCALING:
F'(i) = max(F(i) - (F_avg - c*sigma), 0)

Where:
- sigma = standard deviation of fitness
- c = typically 2

3. POWER LAW SCALING:
F' = F^k

k > 1: Increases selection pressure
k < 1: Decreases selection pressure

4. RANK SCALING:
Assign fitness based on rank, not value

Rank-based fitness:
F'(i) = max_rank - rank(i) + 1

Example:
Original: [100, 500, 200, 300]
Ranks:    [4, 1, 3, 2]
Scaled:   [1, 4, 2, 3]
```

## Summary

| Concept | Description |
|---------|-------------|
| **Fitness Function** | Measures solution quality |
| **Fitness Landscape** | Surface showing fitness over solution space |
| **Penalty Method** | Handle constraints by penalizing violations |
| **Fitness Scaling** | Adjust selection pressure |
| **Pareto Dominance** | Multi-objective comparison |

## Key Formulas

```
Minimization to Maximization:
F(x) = 1/(1+f(x)) or F(x) = C - f(x)

Penalty Function:
F(x) = f(x) - sum(penalty_i * violation_i)

Linear Scaling:
F' = a*F + b
where F'_max = C * F'_avg

Sigma Scaling:
F'(i) = max(F(i) - (F_avg - c*sigma), 0)
```

## Exam Tips

1. **Conversion for minimization**: Know at least one method (1/(1+f(x)))

2. **Penalty functions**: Understand how they handle constraints

3. **Fitness landscape**: Smooth vs rugged, local vs global optima

4. **Scaling purpose**: Maintain selection pressure across generations

5. **Multi-objective**: Weighted sum and Pareto concepts

6. **Benchmark functions**: Know Sphere (easy), Rastrigin (hard)

## Practice Questions

1. **Design a fitness function** for the knapsack problem with items having values [10, 20, 15, 25] and weights [2, 3, 2, 4], capacity = 7.

2. **Convert the minimization** problem min f(x) = |x-5| to a maximization problem for GA.

3. **Apply penalty function** to f(x) = x² with constraint x <= 10. Calculate fitness for x = 8 and x = 12.

4. **Explain sigma scaling** and why it's useful.

5. **What makes a fitness landscape deceptive?** How does it affect GA performance?

6. **Design multi-objective fitness** for optimizing both cost and quality of a product.
