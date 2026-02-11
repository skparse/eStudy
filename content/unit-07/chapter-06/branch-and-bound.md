---
title: Branch and Bound
lastUpdated: 2024-01-15
---

# Branch and Bound

## Definition

**Branch and Bound** is an algorithmic paradigm for solving optimization problems (minimization or maximization). It systematically enumerates candidate solutions by exploring a **state space tree** while using **bounding functions** to prune branches that cannot lead to optimal solutions.

```
Key Concepts:
1. Branching: Divide problem into smaller subproblems
2. Bounding: Calculate bounds for partial solutions
3. Pruning: Eliminate branches that cannot improve best solution

State Space Tree:
                    [Root]
                   /  |  \
                 /    |    \
            [A]     [B]     [C]     <- Branch
           / \      / \     / \
         ...  ...  ...  ... ...  ...
         ^
         If bound(A) > best_known, prune A
```

## Branch and Bound vs Backtracking

| Feature | Backtracking | Branch and Bound |
|---------|--------------|------------------|
| Problem Type | Constraint satisfaction | Optimization |
| Goal | Find all/any solution | Find optimal solution |
| Pruning | Feasibility check | Bounding function |
| Traversal | DFS | BFS, DFS, or Best-first |
| Applications | N-Queens, Sudoku | TSP, Knapsack |

## Bounding Functions

A **bounding function** estimates the best possible value achievable from a partial solution.

### For Minimization Problems

```
Lower Bound (LB): Best possible value >= LB
If LB >= current best solution, prune this branch

Example: Traveling Salesman
- Current best tour cost = 50
- If LB of partial tour = 55, prune (can't improve)
```

### For Maximization Problems

```
Upper Bound (UB): Best possible value <= UB
If UB <= current best solution, prune this branch

Example: 0/1 Knapsack
- Current best profit = 100
- If UB of partial selection = 95, prune (can't improve)
```

## Search Strategies

### 1. FIFO (Breadth-First Search)

```
Use Queue to explore nodes level by level

        [1]
       / | \
     [2] [3] [4]
    / \   |
  [5] [6] [7]

Order: 1, 2, 3, 4, 5, 6, 7
Space: O(b^d) where b=branching factor, d=depth
```

### 2. LIFO (Depth-First Search)

```
Use Stack to explore deepest nodes first

        [1]
       / | \
     [2] [3] [4]
    / \   |
  [5] [6] [7]

Order: 1, 2, 5, 6, 3, 7, 4
Space: O(d) - more memory efficient
```

### 3. Least Cost (Best-First Search)

```
Use Priority Queue, always expand node with best bound

        [1] cost=10
       / | \
cost=8 cost=15 cost=12
 [2]    [3]     [4]

Order: 1, 2 (lowest cost), then based on children's costs
Most efficient for finding optimal solution quickly
```

## 0/1 Knapsack using Branch and Bound

### Problem Definition

```
Given: n items with weights w[] and values v[]
       Knapsack capacity W
Find: Maximum value subset with total weight <= W

Items:       1    2    3    4
Weight:      2    3    4    5
Value:       3    4    5    6
Capacity W = 5
```

### Bounding Function (Upper Bound)

```
Upper Bound = Current Value + Fractional Knapsack value of remaining items

For remaining capacity, calculate:
UB = current_profit + sum of (remaining items using fractional knapsack)

Algorithm:
1. Sort items by value/weight ratio
2. Add items greedily (fraction for last item)
```

### Algorithm

```
ALGORITHM KnapsackBranchBound(items, W)
    // Sort items by value/weight ratio (descending)
    Sort items by v[i]/w[i]

    root = CreateNode(level=0, profit=0, weight=0)
    root.bound = CalculateBound(root)

    maxProfit = 0
    PriorityQueue PQ (max-heap by bound)
    PQ.insert(root)

    WHILE PQ is not empty DO
        node = PQ.extractMax()

        IF node.bound > maxProfit THEN
            // Try including next item
            left = CreateNode(
                level = node.level + 1,
                profit = node.profit + v[level],
                weight = node.weight + w[level]
            )

            IF left.weight <= W AND left.profit > maxProfit THEN
                maxProfit = left.profit

            left.bound = CalculateBound(left)
            IF left.bound > maxProfit THEN
                PQ.insert(left)

            // Try excluding next item
            right = CreateNode(
                level = node.level + 1,
                profit = node.profit,
                weight = node.weight
            )
            right.bound = CalculateBound(right)
            IF right.bound > maxProfit THEN
                PQ.insert(right)

    RETURN maxProfit
END

FUNCTION CalculateBound(node)
    IF node.weight >= W THEN
        RETURN 0  // Infeasible

    bound = node.profit
    totalWeight = node.weight
    j = node.level

    // Greedy fill with remaining items
    WHILE j < n AND totalWeight + w[j] <= W DO
        totalWeight = totalWeight + w[j]
        bound = bound + v[j]
        j = j + 1

    // Fractional part of next item
    IF j < n THEN
        bound = bound + (W - totalWeight) * v[j] / w[j]

    RETURN bound
END
```

### Step-by-Step Example

```
Items (sorted by v/w ratio):
Item:   1    2    3    4
Weight: 2    3    4    5
Value:  3    4    5    6
v/w:   1.5  1.33 1.25 1.2
Capacity W = 5

State Space Tree:

Level 0:                [root]
                    P=0, W=0, UB=8.75
                       /          \
                    Include 1   Exclude 1
Level 1:          [1]              [2]
              P=3, W=2           P=0, W=0
              UB=7.67            UB=6.67
               /    \             /    \
Level 2:    [3]    [4]         [5]    [6]
          P=7,W=5  P=3,W=2    P=4,W=3  P=0,W=0
          UB=7     UB=6       UB=6     UB=5
          (exact)

Node [3]: P=7, W=5 -> Update maxProfit = 7
Prune [4]: UB=6 < 7
Prune [5]: UB=6 < 7
Prune [6]: UB=5 < 7

Maximum Profit = 7 (Items 1 and 2)
```

## Traveling Salesman Problem (TSP)

### Problem Definition

```
Given: n cities with distance matrix d[i][j]
Find: Minimum cost tour visiting all cities exactly once

Example Distance Matrix:
        1    2    3    4
    1 [ 0   10   15   20]
    2 [10    0   35   25]
    3 [15   35    0   30]
    4 [20   25   30    0]
```

### Bounding Function (Lower Bound)

```
Method 1: Row Minimum
LB = sum of minimum values in each row

    Row 1: min = 10
    Row 2: min = 10
    Row 3: min = 15
    Row 4: min = 20
    LB = 10 + 10 + 15 + 20 = 55

Method 2: Reduced Cost Matrix
1. Subtract row minimums
2. Subtract column minimums
3. LB = sum of all reductions
```

### Reduced Cost Matrix Example

```
Original Matrix:
    1    2    3    4
1 [ 0   10   15   20]  Row min = 0
2 [10    0   35   25]  Row min = 0
3 [15   35    0   30]  Row min = 0
4 [20   25   30    0]  Row min = 0

After row reduction (already reduced):
    1    2    3    4
1 [ 0   10   15   20]
2 [10    0   35   25]
3 [15   35    0   30]
4 [20   25   30    0]
Col min: 0   0    0    0

LB = 0 (this matrix is already reduced)

For partial tour 1->2:
- Set row 1 to infinity
- Set column 2 to infinity
- Set d[2][1] to infinity (prevent return)
- Reduce new matrix

New matrix for path 1->2:
     1    2    3    4
1 [inf  inf  inf  inf]
2 [inf  inf   35   25]  Row min = 25
3 [15  inf    0   30]   Row min = 0
4 [20  inf   30    0]   Row min = 0

After reduction:
     1    2    3    4
1 [inf  inf  inf  inf]
2 [inf  inf   10    0]
3 [15  inf    0   30]
4 [20  inf   30    0]

Col min: 15   -    0    0

LB = 10 (edge 1->2) + 25 + 0 + 0 + 15 = 50
```

### Algorithm

```
ALGORITHM TSP_BranchBound(dist, n)
    root = CreateNode(path=[1], cost=0)
    root.bound = CalculateLB(root)

    minCost = infinity
    bestTour = null
    PriorityQueue PQ (min-heap by bound)
    PQ.insert(root)

    WHILE PQ is not empty DO
        node = PQ.extractMin()

        IF node.bound < minCost THEN
            IF Length(node.path) == n THEN
                // Complete tour
                totalCost = node.cost + dist[node.path[n-1]][1]
                IF totalCost < minCost THEN
                    minCost = totalCost
                    bestTour = node.path + [1]
            ELSE
                // Expand: try adding each unvisited city
                FOR each unvisited city j DO
                    child = CreateNode(
                        path = node.path + [j],
                        cost = node.cost + dist[lastCity][j]
                    )
                    child.bound = CalculateLB(child)
                    IF child.bound < minCost THEN
                        PQ.insert(child)

    RETURN (minCost, bestTour)
END
```

## Python Implementation: 0/1 Knapsack

```python
import heapq

class Node:
    def __init__(self, level, profit, weight, bound):
        self.level = level
        self.profit = profit
        self.weight = weight
        self.bound = bound

    def __lt__(self, other):
        # Max-heap (negate for heapq min-heap)
        return self.bound > other.bound

def calculate_bound(node, n, W, items):
    if node.weight >= W:
        return 0

    profit_bound = node.profit
    j = node.level
    total_weight = node.weight

    # Greedy fill
    while j < n and total_weight + items[j][0] <= W:
        total_weight += items[j][0]
        profit_bound += items[j][1]
        j += 1

    # Fractional fill
    if j < n:
        profit_bound += (W - total_weight) * items[j][1] / items[j][0]

    return profit_bound

def knapsack_branch_bound(weights, values, W):
    n = len(weights)

    # Create items as (weight, value) and sort by value/weight ratio
    items = list(zip(weights, values))
    items.sort(key=lambda x: x[1]/x[0], reverse=True)

    # Initialize
    root = Node(-1, 0, 0, 0)
    root.bound = calculate_bound(root, n, W, items)

    max_profit = 0
    pq = [root]

    while pq:
        node = heapq.heappop(pq)

        if node.bound <= max_profit:
            continue

        if node.level >= n - 1:
            continue

        level = node.level + 1

        # Include item
        include = Node(
            level,
            node.profit + items[level][1],
            node.weight + items[level][0],
            0
        )

        if include.weight <= W and include.profit > max_profit:
            max_profit = include.profit

        include.bound = calculate_bound(include, n, W, items)
        if include.bound > max_profit:
            heapq.heappush(pq, include)

        # Exclude item
        exclude = Node(level, node.profit, node.weight, 0)
        exclude.bound = calculate_bound(exclude, n, W, items)
        if exclude.bound > max_profit:
            heapq.heappush(pq, exclude)

    return max_profit

# Example usage
weights = [2, 3, 4, 5]
values = [3, 4, 5, 6]
capacity = 5

result = knapsack_branch_bound(weights, values, capacity)
print(f"Maximum profit: {result}")  # Output: 7
```

## Python Implementation: TSP

```python
import heapq
from copy import deepcopy

class TSPNode:
    def __init__(self, path, reduced_matrix, cost, bound):
        self.path = path
        self.matrix = reduced_matrix
        self.cost = cost
        self.bound = bound

    def __lt__(self, other):
        return self.bound < other.bound

def reduce_matrix(matrix, n):
    """Reduce matrix and return reduction cost"""
    cost = 0

    # Row reduction
    for i in range(n):
        row_min = min(matrix[i])
        if row_min != float('inf') and row_min > 0:
            cost += row_min
            matrix[i] = [x - row_min if x != float('inf') else float('inf')
                        for x in matrix[i]]

    # Column reduction
    for j in range(n):
        col_min = min(matrix[i][j] for i in range(n))
        if col_min != float('inf') and col_min > 0:
            cost += col_min
            for i in range(n):
                if matrix[i][j] != float('inf'):
                    matrix[i][j] -= col_min

    return cost

def tsp_branch_bound(dist):
    n = len(dist)
    inf = float('inf')

    # Initial matrix reduction
    matrix = [row[:] for row in dist]
    initial_cost = reduce_matrix(matrix, n)

    # Root node: start from city 0
    root = TSPNode([0], matrix, 0, initial_cost)

    min_cost = inf
    best_tour = None

    pq = [root]

    while pq:
        node = heapq.heappop(pq)

        if node.bound >= min_cost:
            continue

        # Complete tour check
        if len(node.path) == n:
            last = node.path[-1]
            first = node.path[0]
            if dist[last][first] != inf:
                total = node.cost + dist[last][first]
                if total < min_cost:
                    min_cost = total
                    best_tour = node.path + [first]
            continue

        # Expand: try each unvisited city
        last_city = node.path[-1]
        for next_city in range(n):
            if next_city in node.path:
                continue

            # Create new matrix
            new_matrix = deepcopy(node.matrix)

            # Cost of edge
            edge_cost = node.matrix[last_city][next_city]
            if edge_cost == inf:
                continue

            # Set row and column to infinity
            for k in range(n):
                new_matrix[last_city][k] = inf
                new_matrix[k][next_city] = inf

            # Prevent premature return
            new_matrix[next_city][0] = inf

            # Reduce new matrix
            reduction_cost = reduce_matrix(new_matrix, n)

            new_bound = node.bound + edge_cost + reduction_cost

            if new_bound < min_cost:
                child = TSPNode(
                    node.path + [next_city],
                    new_matrix,
                    node.cost + edge_cost,
                    new_bound
                )
                heapq.heappush(pq, child)

    return min_cost, best_tour

# Example
dist = [
    [0, 10, 15, 20],
    [10, 0, 35, 25],
    [15, 35, 0, 30],
    [20, 25, 30, 0]
]

cost, tour = tsp_branch_bound(dist)
print(f"Minimum cost: {cost}")  # Output: 80
print(f"Best tour: {tour}")     # Output: [0, 1, 3, 2, 0]
```

## Complexity Analysis

| Problem | Time Complexity | Space Complexity |
|---------|-----------------|------------------|
| 0/1 Knapsack | O(2^n) worst | O(n) - O(2^n) |
| TSP | O(n!) worst | O(n^2 * n!) |
| General B&B | Exponential | Depends on strategy |

**Note:** Branch and Bound is still exponential but typically much faster than brute force due to pruning.

## Advantages

1. **Guaranteed Optimal**: Always finds the best solution
2. **Efficient Pruning**: Avoids exploring unpromising branches
3. **Flexible**: Works with any bounding function
4. **Memory Efficient**: LIFO strategy uses O(d) space

## Disadvantages

1. **Exponential Worst Case**: No polynomial guarantee
2. **Bounding Function Design**: Quality affects efficiency
3. **Complex Implementation**: More complex than greedy/DP

## Applications

1. **Operations Research**: Vehicle routing, scheduling
2. **Integer Programming**: Optimization with integer constraints
3. **Combinatorial Optimization**: TSP, assignment problems
4. **AI**: Game playing, puzzle solving

## Important Points

> **Branch and Bound is for optimization problems**

> **Bounding function determines efficiency**

> **Lower bound for minimization, upper bound for maximization**

> **Prune when bound is worse than current best**

> **Best-first search typically finds optimal solution fastest**

> **Still exponential but much faster than brute force in practice**

## Previous Year Questions

> **UGC-NET June 2023**: What is the main difference between backtracking and branch and bound?
>
> **Solution**: **Backtracking** is for constraint satisfaction (finding any valid solution), while **Branch and Bound** is for optimization (finding the best solution using bounding functions).

> **UGC-NET Dec 2022**: In branch and bound for minimization, a node is pruned when?
>
> **Solution**: When the **lower bound** of the node is **greater than or equal to** the current best solution.

> **UGC-NET June 2022**: Which search strategy is most efficient for branch and bound?
>
> **Solution**: **Least Cost (Best-First) Search** using a priority queue, as it expands the most promising nodes first.

> **UGC-NET Dec 2021**: In 0/1 knapsack using branch and bound, what bounding function is typically used?
>
> **Solution**: **Upper bound using fractional knapsack** - calculate maximum possible profit by allowing fractional items for remaining capacity.

---

*Add your own notes below:*
