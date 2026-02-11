---
title: Informed Search
lastUpdated: 2024-01-15
---

# Informed (Heuristic) Search

## Overview

**Informed search** algorithms use problem-specific knowledge (heuristics) to find solutions more efficiently than uninformed search.

**Heuristic function h(n)**: Estimated cost from node n to the goal.

---

## Best-First Search

Expands the node with the **lowest evaluation function** f(n).

Types based on f(n):
- **Greedy Best-First**: f(n) = h(n)
- **A* Search**: f(n) = g(n) + h(n)

---

## Greedy Best-First Search

### Algorithm
- Uses f(n) = h(n)
- Always expands node **closest to goal** (estimated)
- Does NOT consider path cost

### Properties
| Property | Value |
|----------|-------|
| Complete | No (can get stuck in loops) |
| Optimal | No |
| Time | O(b^m) worst case |
| Space | O(b^m) |

### Example
Finding path from Arad to Bucharest using straight-line distance heuristic.

---

## A* Search

### Algorithm
- Uses f(n) = g(n) + h(n)
- g(n) = actual cost from start to n
- h(n) = estimated cost from n to goal
- Combines actual path cost with heuristic

### Properties
| Property | Value |
|----------|-------|
| Complete | Yes (if b is finite) |
| Optimal | Yes (if h is admissible) |
| Time | O(b^d) |
| Space | O(b^d) |

### Admissible Heuristic
A heuristic h(n) is **admissible** if:
- h(n) ≤ h*(n) for all n
- h*(n) = actual cost to goal
- Never overestimates

### Consistent (Monotonic) Heuristic
A heuristic is **consistent** if:
- h(n) ≤ c(n, a, n') + h(n')
- Where c(n, a, n') = cost of action a from n to n'

> Consistency ⟹ Admissibility (but not vice versa)

---

## Example: A* Search

```
Graph:
S ---5--- A ---3--- G
|         |
4         2
|         |
B ---6----+

h(S)=7, h(A)=2, h(B)=6, h(G)=0
```

**Solution:**

| Step | Node | g(n) | h(n) | f(n) |
|------|------|------|------|------|
| 1 | S | 0 | 7 | 7 |
| 2 | A | 5 | 2 | 7 |
| 3 | B | 4 | 6 | 10 |
| 4 | G | 8 | 0 | 8 |

**Path**: S → A → G (Cost: 8)

---

## Hill Climbing

### Algorithm
A local search algorithm that:
1. Start with initial state
2. Generate successors
3. Move to best successor
4. Repeat until no better successor

### Types
- **Simple Hill Climbing**: Move to first better successor
- **Steepest Ascent**: Move to best successor
- **Stochastic**: Random selection among uphill moves

### Problems
| Problem | Description | Solution |
|---------|-------------|----------|
| Local Maximum | Peak lower than global | Random restart |
| Plateau | Flat area | Sideways moves |
| Ridge | Series of local maxima | Multiple paths |

---

## Simulated Annealing

- Allows **bad moves** with decreasing probability
- Temperature T decreases over time
- Probability of bad move: e^(ΔE/T)
- Avoids local maxima

---

## Comparison

| Algorithm | Complete | Optimal | Uses Heuristic |
|-----------|----------|---------|----------------|
| BFS | Yes | Yes (unit cost) | No |
| DFS | No | No | No |
| Greedy | No | No | Yes |
| A* | Yes | Yes | Yes |
| Hill Climb | No | No | Yes |

---

## Heuristic Quality

**Effective Branching Factor (b*)**:
- N + 1 = 1 + b* + (b*)² + ... + (b*)^d
- Lower b* = better heuristic

**Dominance**:
- h₂ dominates h₁ if h₂(n) ≥ h₁(n) for all n
- Use dominating heuristic for better efficiency

---

## Common Heuristics

### 8-Puzzle
1. **h₁ = Misplaced tiles**: Count tiles not in goal position
2. **h₂ = Manhattan distance**: Sum of distances of tiles from goal

**h₂ dominates h₁** (h₂ is more informed)

### Traveling Salesman
- **MST heuristic**: Minimum Spanning Tree of unvisited cities

---

## Previous Year Questions

> **UGC-NET 2023**: A* search is optimal if the heuristic function is:
>
> **Answer**: **Admissible**

> **UGC-NET 2022**: In hill climbing, the problem of getting stuck at a state from which no better state can be reached is called:
>
> **Answer**: **Local Maximum**

> **UGC-NET 2021**: Which search algorithm combines the path cost and heuristic estimate?
>
> **Answer**: **A* Search** (f(n) = g(n) + h(n))

---

*Add your own notes below:*
