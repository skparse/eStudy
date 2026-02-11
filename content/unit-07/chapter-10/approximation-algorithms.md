---
title: Approximation Algorithms
lastUpdated: 2024-01-15
---

# Approximation Algorithms

## Introduction

**Approximation algorithms** provide near-optimal solutions to NP-hard optimization problems in polynomial time. When finding the optimal solution is computationally infeasible, we settle for guaranteed bounds on solution quality.

```
NP-hard Optimization Problem:
- Finding optimal solution is intractable
- Approximation algorithm finds solution close to optimal
- Quality guarantee: Within factor k of optimal

Trade-off:
    Optimal (exponential) <----> Fast (polynomial)
                    |
            Approximation (polynomial + guarantee)
```

## Approximation Ratio

### Definition

```
For minimization problem:
Approximation ratio = ALG(I) / OPT(I) <= k

For maximization problem:
Approximation ratio = OPT(I) / ALG(I) <= k

where:
ALG(I) = solution found by algorithm on instance I
OPT(I) = optimal solution value

k-approximation: Algorithm guarantees ratio <= k
```

### Examples

```
2-approximation: Solution at most 2x optimal (minimization)
                 Solution at least OPT/2 (maximization)

PTAS (Polynomial Time Approximation Scheme):
(1 + epsilon)-approximation for any epsilon > 0
Time: polynomial in n, may be exponential in 1/epsilon

FPTAS (Fully PTAS):
Time: polynomial in both n and 1/epsilon
```

## Vertex Cover Problem

### Problem Definition

```
Given: Graph G = (V, E)
Find: Minimum set S of vertices such that every edge has at least one endpoint in S

NP-hard problem (decision version is NP-complete)

Example:
    1---2
    |\ /|
    | X |
    |/ \|
    3---4

Minimum vertex cover: {1, 4} or {2, 3} (size 2)
```

### 2-Approximation Algorithm

```
ALGORITHM ApproxVertexCover(G)
    C = empty set
    E' = E  // Copy of edges

    WHILE E' is not empty DO
        Pick any edge (u, v) from E'
        Add u and v to C
        Remove all edges incident to u or v from E'
    END WHILE

    RETURN C
END

Analysis:
- Every edge (u, v) picked: Both u, v added to C
- Number of edges picked = |C| / 2
- Each picked edge must be covered by optimal solution
- At least one of u, v must be in OPT for each picked edge
- Therefore: |OPT| >= |C| / 2
- Result: |C| <= 2 * |OPT|

Time: O(V + E)
Approximation ratio: 2
```

### Example

```
Graph:
    1---2---3
    |   |   |
    4---5---6

Run algorithm:
1. Pick edge (1,2): C = {1, 2}, remove edges {(1,2), (1,4), (2,3), (2,5)}
2. Pick edge (4,5): C = {1, 2, 4, 5}, remove edges {(4,5)}
3. Pick edge (3,6): C = {1, 2, 4, 5, 3, 6}

Algorithm: |C| = 6
Optimal: {2, 4, 6} or {1, 5, 3}, |OPT| = 3
Ratio: 6/3 = 2 ✓
```

## Traveling Salesman Problem (Metric TSP)

### Problem Definition

```
Given: Complete graph with edge weights satisfying triangle inequality
       d(u, w) <= d(u, v) + d(v, w) for all u, v, w

Find: Minimum cost Hamiltonian cycle (tour visiting all vertices exactly once)

Triangle inequality ensures: Direct path <= detour
```

### 2-Approximation (MST-based)

```
ALGORITHM ApproxTSP_MST(G)
    // Step 1: Find MST
    T = MinimumSpanningTree(G)

    // Step 2: Double edges of MST
    // This creates an Eulerian graph

    // Step 3: Find Eulerian tour
    tour = EulerianTour(doubled edges of T)

    // Step 4: Shortcut repeated vertices
    hamiltonian = []
    visited = empty set
    FOR each vertex v in tour DO
        IF v not in visited THEN
            ADD v to hamiltonian
            ADD v to visited
        END IF
    END FOR

    RETURN hamiltonian
END

Analysis:
- MST cost <= OPT (removing one edge from optimal tour gives spanning tree)
- Doubled MST = 2 * MST <= 2 * OPT
- Shortcuts only reduce cost (triangle inequality)
- Final tour <= 2 * OPT

Approximation ratio: 2
```

### 1.5-Approximation (Christofides Algorithm)

```
ALGORITHM Christofides(G)
    // Step 1: Find MST
    T = MinimumSpanningTree(G)

    // Step 2: Find odd-degree vertices in T
    O = {v in T : degree(v) is odd}
    // Note: |O| is even

    // Step 3: Find minimum weight perfect matching on O
    M = MinWeightPerfectMatching(G[O])

    // Step 4: Combine MST and matching (multigraph)
    H = T union M  // Eulerian (all degrees even)

    // Step 5: Find Eulerian tour and shortcut
    tour = EulerianTour(H)
    hamiltonian = Shortcut(tour)

    RETURN hamiltonian
END

Analysis:
- MST cost <= OPT
- Matching cost <= OPT/2 (optimal tour on O has cost <= OPT)
- Total: MST + M <= 1.5 * OPT

Approximation ratio: 1.5 (best known for metric TSP)
```

## Set Cover Problem

### Problem Definition

```
Given: Universe U = {1, 2, ..., n}
       Collection S = {S_1, S_2, ..., S_m} of subsets of U
       Cost c(S_i) for each set

Find: Minimum cost subcollection covering all elements

Example:
U = {1, 2, 3, 4, 5}
S_1 = {1, 2, 3}, cost = 5
S_2 = {2, 4}, cost = 3
S_3 = {3, 4, 5}, cost = 4
S_4 = {1, 5}, cost = 2

Solution: S_2 + S_4 + ... (cover all elements)
```

### Greedy Approximation

```
ALGORITHM GreedySetCover(U, S)
    C = empty collection
    covered = empty set

    WHILE covered != U DO
        // Pick set with best cost-effectiveness
        best = argmin_{S_i} c(S_i) / |S_i - covered|

        ADD best to C
        covered = covered union best
    END WHILE

    RETURN C
END

Approximation ratio: H_n = 1 + 1/2 + 1/3 + ... + 1/n = O(log n)

This is the best possible unless P = NP!
```

### Analysis

```
Let OPT = optimal cost
Let k = max size of any set

Greedy picks set covering new elements at cost <= OPT/remaining
After covering i elements, remaining = n - i
Cost to cover next element <= OPT/(n - i)

Total cost <= sum_{i=0}^{n-1} OPT/(n-i)
            = OPT * (1/n + 1/(n-1) + ... + 1)
            = OPT * H_n
```

## Knapsack Problem

### Problem Definition

```
Given: n items with weights w_i and values v_i
       Knapsack capacity W
Find: Subset maximizing total value with total weight <= W

NP-hard (even weak sense)
```

### Greedy Approximation (2-approximation)

```
ALGORITHM GreedyKnapsack(items, W)
    // Sort by value density
    Sort items by v_i/w_i descending

    selected = empty
    weight = 0
    value1 = 0

    // Greedy fill
    FOR each item i in sorted order DO
        IF weight + w_i <= W THEN
            ADD i to selected
            weight = weight + w_i
            value1 = value1 + v_i
        END IF
    END FOR

    // Consider single most valuable item
    max_item = argmax_i v_i where w_i <= W
    value2 = v_{max_item}

    // Return better solution
    IF value1 >= value2 THEN
        RETURN selected
    ELSE
        RETURN {max_item}
    END IF
END

Approximation ratio: 2 for maximization
```

### FPTAS for Knapsack

```
ALGORITHM FPTAS_Knapsack(items, W, epsilon)
    // Scale down values
    v_max = max_i v_i
    K = epsilon * v_max / n

    FOR each item i DO
        v'_i = floor(v_i / K)
    END FOR

    // Run DP with scaled values
    // DP state: dp[i][v] = min weight to achieve value v using items 1..i
    // Values range from 0 to n^2/epsilon

    solution = DP_Knapsack(scaled items, W)

    RETURN solution with original items
END

Analysis:
- Scaled values in range [0, n/epsilon]
- DP table size: O(n^2/epsilon)
- Time: O(n^3/epsilon) - polynomial in n and 1/epsilon

Approximation: (1 - epsilon) factor of optimal
```

## Maximum Cut (MAX-CUT)

### Problem Definition

```
Given: Graph G = (V, E) with edge weights w(u, v)
Find: Partition V into S and V-S maximizing cut weight

Cut weight = sum of weights of edges crossing the partition

NP-hard
```

### 0.5-Approximation (Randomized)

```
ALGORITHM RandomMaxCut(G)
    S = empty set

    FOR each vertex v DO
        With probability 0.5:
            ADD v to S
    END FOR

    RETURN S
END

Analysis:
Each edge (u, v) is cut with probability 0.5
(u in S, v not in S) OR (u not in S, v in S)

Expected cut = sum_{(u,v)} w(u,v) * 0.5 = W/2

where W = total edge weight

Since OPT <= W:
Expected cut >= OPT/2

Approximation ratio: 2 (for maximization, we get at least OPT/2)
```

### Deterministic 0.5-Approximation

```
ALGORITHM GreedyMaxCut(G)
    S = empty set
    T = V  // All vertices initially in T

    FOR each vertex v DO
        cut_S = sum of edges from v to S
        cut_T = sum of edges from v to T - {v}

        IF cut_S >= cut_T THEN
            MOVE v from T to S
        END IF
    END FOR

    RETURN S
END

Achieves at least half of total edge weight
```

## Summary of Approximation Ratios

| Problem | Best Known Ratio | Algorithm |
|---------|-----------------|-----------|
| Vertex Cover | 2 | Maximal Matching |
| Metric TSP | 1.5 | Christofides |
| Set Cover | O(log n) | Greedy |
| Knapsack | FPTAS (1-epsilon) | DP scaling |
| MAX-CUT | 0.878 | SDP relaxation |
| Bin Packing | 1.5 | First Fit Decreasing |

## Important Points

> **Approximation ratio measures solution quality guarantee**

> **Vertex Cover has simple 2-approximation**

> **Metric TSP has 1.5-approximation (Christofides)**

> **Set Cover has O(log n) approximation (best possible)**

> **FPTAS provides (1-epsilon) approximation in polynomial time**

> **Some problems have no constant approximation unless P = NP**

## Inapproximability

```
Some problems cannot be approximated well unless P = NP:

- Set Cover: Cannot do better than (1-epsilon)ln(n)
- General TSP: No constant approximation
- MAX-CLIQUE: No n^(1-epsilon) approximation
- Graph Coloring: No n^(1-epsilon) approximation

These results from PCP theorem and gap amplification.
```

## Previous Year Questions

> **UGC-NET June 2023**: What is the approximation ratio of the greedy algorithm for vertex cover?
>
> **Solution**: **2**. The algorithm picks both endpoints of each edge in a maximal matching, guaranteeing at most twice the optimal.

> **UGC-NET Dec 2022**: What is the Christofides algorithm for TSP?
>
> **Solution**: Christofides combines **MST + minimum weight perfect matching on odd-degree vertices**. It achieves **1.5-approximation** for metric TSP.

> **UGC-NET June 2022**: What is a PTAS?
>
> **Solution**: **Polynomial Time Approximation Scheme**: For any epsilon > 0, gives (1+epsilon)-approximation in polynomial time. Time may depend exponentially on 1/epsilon.

> **UGC-NET Dec 2021**: Why can't we approximate general TSP with a constant factor?
>
> **Solution**: If we could, we could solve Hamiltonian Cycle in polynomial time (set weights to 1 for edges, infinity for non-edges). Since Hamiltonian Cycle is NP-complete, no constant approximation exists unless P = NP.

---

*Add your own notes below:*
