---
title: Backtracking
lastUpdated: 2024-01-15
---

# Backtracking

## Introduction

**Backtracking** is a systematic method for generating all possible solutions by exploring each branch of the solution space tree, and abandoning branches that cannot lead to a valid solution.

```
Backtracking Approach:
1. Build solution incrementally
2. If current partial solution is valid, continue
3. If invalid or complete, backtrack
4. Explore all possibilities

It's like solving a maze by trying paths and going back when stuck.
```

## General Framework

```c
void backtrack(state) {
    if (isSolution(state)) {
        processSolution(state);
        return;
    }

    for (each choice in choices) {
        if (isValid(choice, state)) {
            makeChoice(choice, state);
            backtrack(newState);
            undoChoice(choice, state);  // Backtrack
        }
    }
}
```

## State Space Tree

```
Problem: Generate all subsets of {1, 2, 3}

State Space Tree:
                    {}
                 /      \
              /            \
           {1}              {}
          /   \            /   \
       {1,2}   {1}      {2}     {}
       /  \    /  \     /  \    /  \
   {1,2,3} {1,2} {1,3} {1} {2,3} {2} {3} {}

Each leaf represents a valid subset
```

## Classic Backtracking Problems

### 1. N-Queens Problem

Place N queens on NxN chessboard so no two attack each other.

```
4-Queens Solution:
+---+---+---+---+
|   | Q |   |   |   Q at (0,1)
+---+---+---+---+
|   |   |   | Q |   Q at (1,3)
+---+---+---+---+
| Q |   |   |   |   Q at (2,0)
+---+---+---+---+
|   |   | Q |   |   Q at (3,2)
+---+---+---+---+

No two queens share:
- Same row
- Same column
- Same diagonal
```

```c
#include <stdio.h>
#include <stdbool.h>

#define N 8
int board[N][N];

bool isSafe(int row, int col) {
    // Check column
    for (int i = 0; i < row; i++)
        if (board[i][col])
            return false;

    // Check upper-left diagonal
    for (int i = row, j = col; i >= 0 && j >= 0; i--, j--)
        if (board[i][j])
            return false;

    // Check upper-right diagonal
    for (int i = row, j = col; i >= 0 && j < N; i--, j++)
        if (board[i][j])
            return false;

    return true;
}

bool solveNQueens(int row) {
    if (row >= N)
        return true;  // All queens placed

    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row][col] = 1;  // Place queen

            if (solveNQueens(row + 1))
                return true;

            board[row][col] = 0;  // Backtrack
        }
    }

    return false;  // No valid position found
}

void printBoard() {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++)
            printf("%c ", board[i][j] ? 'Q' : '.');
        printf("\n");
    }
}
```

**Time Complexity:** O(N!)

### N-Queens Step-by-Step Trace (4-Queens)

```
Row 0: Try col 0
  Place Q at (0,0)
  +---+---+---+---+
  | Q |   |   |   |
  +---+---+---+---+

Row 1: Try col 0 - UNSAFE (same column)
       Try col 1 - UNSAFE (diagonal)
       Try col 2 - SAFE
  Place Q at (1,2)
  +---+---+---+---+
  | Q |   |   |   |
  +---+---+---+---+
  |   |   | Q |   |
  +---+---+---+---+

Row 2: Try col 0 - UNSAFE (diagonal)
       Try col 1 - UNSAFE (diagonal)
       Try col 2 - UNSAFE (same column)
       Try col 3 - UNSAFE (diagonal)
  No valid position! BACKTRACK

Back to Row 1: Remove Q from (1,2)
       Try col 3 - SAFE
  Place Q at (1,3)
  ... continue ...

Final Solution:
  +---+---+---+---+
  |   | Q |   |   |
  +---+---+---+---+
  |   |   |   | Q |
  +---+---+---+---+
  | Q |   |   |   |
  +---+---+---+---+
  |   |   | Q |   |
  +---+---+---+---+
```

### 2. Subset Sum Problem

Find subset with sum equal to target.

```
Set: {3, 34, 4, 12, 5, 2}
Target: 9

Solution: {4, 5} or {3, 4, 2}
```

```c
#include <stdio.h>
#include <stdbool.h>

bool subsetSum(int set[], int n, int sum, int subset[], int subsetSize) {
    if (sum == 0) {
        // Found a solution
        printf("Subset: ");
        for (int i = 0; i < subsetSize; i++)
            printf("%d ", subset[i]);
        printf("\n");
        return true;
    }

    if (n == 0 || sum < 0)
        return false;

    // Include current element
    subset[subsetSize] = set[n - 1];
    if (subsetSum(set, n - 1, sum - set[n - 1], subset, subsetSize + 1))
        return true;

    // Exclude current element (backtrack)
    if (subsetSum(set, n - 1, sum, subset, subsetSize))
        return true;

    return false;
}
```

### 3. Graph Coloring

Color graph vertices using m colors so no adjacent vertices have same color.

```
Graph:
    0 --- 1
    |  \  |
    |   \ |
    3 --- 2

3-Coloring:
Vertex 0: Color 1
Vertex 1: Color 2
Vertex 2: Color 1
Vertex 3: Color 2

(1 and 2 are different colors)
```

```c
#include <stdio.h>
#include <stdbool.h>

#define V 4
int graph[V][V];
int color[V];

bool isSafe(int v, int c) {
    for (int i = 0; i < V; i++)
        if (graph[v][i] && color[i] == c)
            return false;
    return true;
}

bool graphColoring(int v, int m) {
    if (v == V)
        return true;  // All vertices colored

    for (int c = 1; c <= m; c++) {
        if (isSafe(v, c)) {
            color[v] = c;  // Assign color

            if (graphColoring(v + 1, m))
                return true;

            color[v] = 0;  // Backtrack
        }
    }

    return false;
}
```

**Time Complexity:** O(m^V)

### 4. Sudoku Solver

Fill 9x9 grid with digits 1-9, each row/column/3x3 box contains all digits.

```c
#include <stdio.h>
#include <stdbool.h>

#define N 9

bool isSafe(int grid[N][N], int row, int col, int num) {
    // Check row
    for (int x = 0; x < N; x++)
        if (grid[row][x] == num)
            return false;

    // Check column
    for (int x = 0; x < N; x++)
        if (grid[x][col] == num)
            return false;

    // Check 3x3 box
    int startRow = row - row % 3;
    int startCol = col - col % 3;
    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            if (grid[i + startRow][j + startCol] == num)
                return false;

    return true;
}

bool solveSudoku(int grid[N][N]) {
    int row, col;
    bool empty = false;

    // Find empty cell
    for (row = 0; row < N; row++) {
        for (col = 0; col < N; col++) {
            if (grid[row][col] == 0) {
                empty = true;
                break;
            }
        }
        if (empty) break;
    }

    if (!empty)
        return true;  // Solved

    for (int num = 1; num <= 9; num++) {
        if (isSafe(grid, row, col, num)) {
            grid[row][col] = num;

            if (solveSudoku(grid))
                return true;

            grid[row][col] = 0;  // Backtrack
        }
    }

    return false;
}
```

### 5. Hamiltonian Path/Cycle

Find path/cycle visiting each vertex exactly once.

```c
#include <stdio.h>
#include <stdbool.h>

#define V 5
int graph[V][V];
int path[V];

bool isSafe(int v, int pos) {
    // Check if edge exists
    if (!graph[path[pos - 1]][v])
        return false;

    // Check if already in path
    for (int i = 0; i < pos; i++)
        if (path[i] == v)
            return false;

    return true;
}

bool hamiltonianUtil(int pos) {
    if (pos == V) {
        // Check if cycle (edge back to start)
        return graph[path[pos - 1]][path[0]];
    }

    for (int v = 1; v < V; v++) {
        if (isSafe(v, pos)) {
            path[pos] = v;

            if (hamiltonianUtil(pos + 1))
                return true;

            path[pos] = -1;  // Backtrack
        }
    }

    return false;
}

bool hamiltonianCycle() {
    for (int i = 0; i < V; i++)
        path[i] = -1;

    path[0] = 0;  // Start from vertex 0

    return hamiltonianUtil(1);
}
```

### 6. Permutations

Generate all permutations of a set.

```c
void permute(int arr[], int l, int r) {
    if (l == r) {
        for (int i = 0; i <= r; i++)
            printf("%d ", arr[i]);
        printf("\n");
        return;
    }

    for (int i = l; i <= r; i++) {
        // Swap
        int temp = arr[l];
        arr[l] = arr[i];
        arr[i] = temp;

        permute(arr, l + 1, r);

        // Backtrack (swap back)
        temp = arr[l];
        arr[l] = arr[i];
        arr[i] = temp;
    }
}
```

## Python Implementation

```python
def n_queens(n):
    def is_safe(board, row, col):
        # Check column
        for i in range(row):
            if board[i] == col:
                return False
            # Check diagonals
            if abs(board[i] - col) == abs(i - row):
                return False
        return True

    def solve(row, board):
        if row == n:
            solutions.append(board[:])
            return

        for col in range(n):
            if is_safe(board, row, col):
                board[row] = col
                solve(row + 1, board)
                board[row] = -1  # Backtrack

    solutions = []
    solve(0, [-1] * n)
    return solutions


def subset_sum(nums, target):
    def backtrack(start, current, current_sum):
        if current_sum == target:
            result.append(current[:])
            return
        if current_sum > target:
            return

        for i in range(start, len(nums)):
            current.append(nums[i])
            backtrack(i + 1, current, current_sum + nums[i])
            current.pop()  # Backtrack

    result = []
    backtrack(0, [], 0)
    return result


def permutations(nums):
    def backtrack(path, remaining):
        if not remaining:
            result.append(path[:])
            return

        for i in range(len(remaining)):
            path.append(remaining[i])
            backtrack(path, remaining[:i] + remaining[i+1:])
            path.pop()  # Backtrack

    result = []
    backtrack([], nums)
    return result


def solve_sudoku(board):
    def is_valid(row, col, num):
        # Check row
        if num in board[row]:
            return False
        # Check column
        if num in [board[i][col] for i in range(9)]:
            return False
        # Check 3x3 box
        box_row, box_col = 3 * (row // 3), 3 * (col // 3)
        for i in range(box_row, box_row + 3):
            for j in range(box_col, box_col + 3):
                if board[i][j] == num:
                    return False
        return True

    def solve():
        for i in range(9):
            for j in range(9):
                if board[i][j] == 0:
                    for num in range(1, 10):
                        if is_valid(i, j, num):
                            board[i][j] = num
                            if solve():
                                return True
                            board[i][j] = 0  # Backtrack
                    return False
        return True

    solve()
    return board


# Example usage
print("4-Queens solutions:", len(n_queens(4)))
print("Subset Sum:", subset_sum([3, 34, 4, 12, 5, 2], 9))
print("Permutations:", permutations([1, 2, 3]))
```

## Backtracking vs Other Techniques

| Technique | Approach | Use Case |
|-----------|----------|----------|
| Backtracking | Try all, prune invalid | Constraint satisfaction |
| Brute Force | Try all possibilities | When no pruning possible |
| Greedy | Make local optimal choice | Optimization (may not be optimal) |
| Dynamic Programming | Store subproblem solutions | Overlapping subproblems |

## Complexity Analysis

| Problem | Time Complexity |
|---------|-----------------|
| N-Queens | O(N!) |
| Subset Sum | O(2^n) |
| Graph Coloring | O(m^V) |
| Sudoku | O(9^(empty cells)) |
| Hamiltonian | O(N!) |
| Permutations | O(N!) |

## Pruning Techniques

1. **Constraint Propagation**: Eliminate invalid choices early
2. **Forward Checking**: Check constraints before making choice
3. **Conflict-Directed Backjumping**: Skip irrelevant choices
4. **Ordering Heuristics**: Try most constrained variable first

## Important Points

> **Backtracking = Systematic enumeration with pruning**

> **State Space Tree represents all possible solutions**

> **Pruning reduces search space significantly**

> **Time complexity often exponential but practical with good pruning**

## Previous Year Questions

> **UGC-NET June 2023**: N-Queens problem is solved using:
>
> **Solution**: **Backtracking**

> **UGC-NET Dec 2022**: In backtracking, when do we abandon a branch?
>
> **Solution**: When the partial solution **cannot lead to a valid solution**

> **UGC-NET June 2022**: Graph coloring problem uses which technique?
>
> **Solution**: **Backtracking**

> **UGC-NET Dec 2021**: Time complexity of N-Queens using backtracking:
>
> **Solution**: **O(N!)** in worst case

---

*Add your own notes below:*
