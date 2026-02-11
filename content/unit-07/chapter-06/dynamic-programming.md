---
title: Dynamic Programming
lastUpdated: 2024-01-15
---

# Dynamic Programming

## Introduction

**Dynamic Programming (DP)** is an algorithm design technique that:
1. Breaks problem into overlapping subproblems
2. Stores solutions to avoid recomputation
3. Builds solution bottom-up or top-down

```
Key Properties:
1. Optimal Substructure: Optimal solution contains optimal solutions to subproblems
2. Overlapping Subproblems: Same subproblems solved multiple times
```

## DP vs Divide and Conquer

| Divide and Conquer | Dynamic Programming |
|--------------------|---------------------|
| Subproblems are independent | Subproblems overlap |
| No storage of results | Store results (memoization) |
| Example: Merge Sort | Example: Fibonacci |

## Two Approaches

### 1. Memoization (Top-Down)
Start from original problem, store results as computed.

```c
int memo[100];

int fibMemo(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];

    memo[n] = fibMemo(n-1) + fibMemo(n-2);
    return memo[n];
}
```

### 2. Tabulation (Bottom-Up)
Start from smallest subproblems, build up to original.

```c
int fibTabulation(int n) {
    int dp[n + 1];
    dp[0] = 0;
    dp[1] = 1;

    for (int i = 2; i <= n; i++)
        dp[i] = dp[i-1] + dp[i-2];

    return dp[n];
}
```

## Classic DP Problems

### 1. Fibonacci Numbers

```
Without DP: O(2^n) - exponential
With DP: O(n) - linear

Call tree without memoization:
            fib(5)
           /      \
       fib(4)    fib(3)
       /    \     /    \
    fib(3) fib(2) fib(2) fib(1)
      ...

Same subproblems computed multiple times!
```

### 2. 0/1 Knapsack Problem

Select items to maximize value without exceeding capacity.

```
Items:
Item:    1   2   3   4
Weight:  2   3   4   5
Value:  10  20  30  50

Capacity: 8

DP Table (dp[i][w] = max value using items 1..i with capacity w):

        0   1   2   3   4   5   6   7   8  <- capacity
Item 0: 0   0   0   0   0   0   0   0   0
Item 1: 0   0  10  10  10  10  10  10  10
Item 2: 0   0  10  20  20  30  30  30  30
Item 3: 0   0  10  20  30  30  40  50  50
Item 4: 0   0  10  20  30  50  50  60  70

Answer: dp[4][8] = 70 (select items 2, 4)
```

```c
int knapsack01(int weights[], int values[], int n, int capacity) {
    int dp[n + 1][capacity + 1];

    // Initialize
    for (int i = 0; i <= n; i++)
        dp[i][0] = 0;
    for (int w = 0; w <= capacity; w++)
        dp[0][w] = 0;

    // Fill table
    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= capacity; w++) {
            if (weights[i-1] <= w) {
                // Max of (not taking item i, taking item i)
                dp[i][w] = max(dp[i-1][w],
                               dp[i-1][w - weights[i-1]] + values[i-1]);
            } else {
                dp[i][w] = dp[i-1][w];  // Can't take item i
            }
        }
    }

    return dp[n][capacity];
}
```

**Time:** O(n * capacity), **Space:** O(n * capacity)

### 3. Longest Common Subsequence (LCS)

Find longest subsequence common to two sequences.

```
X = "ABCBDAB"
Y = "BDCABA"

LCS = "BCBA" or "BDAB" (length 4)

DP Table (dp[i][j] = LCS of X[0..i-1] and Y[0..j-1]):

      ""  B  D  C  A  B  A
   ""  0  0  0  0  0  0  0
   A   0  0  0  0  1  1  1
   B   0  1  1  1  1  2  2
   C   0  1  1  2  2  2  2
   B   0  1  1  2  2  3  3
   D   0  1  2  2  2  3  3
   A   0  1  2  2  3  3  4
   B   0  1  2  2  3  4  4

Answer: dp[7][6] = 4
```

```c
int LCS(char* X, char* Y, int m, int n) {
    int dp[m + 1][n + 1];

    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 || j == 0)
                dp[i][j] = 0;
            else if (X[i-1] == Y[j-1])
                dp[i][j] = dp[i-1][j-1] + 1;
            else
                dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
        }
    }

    return dp[m][n];
}
```

**Time:** O(m * n), **Space:** O(m * n)

### 4. Longest Increasing Subsequence (LIS)

Find longest subsequence where elements are in increasing order.

```
Array: [10, 22, 9, 33, 21, 50, 41, 60]

LIS: [10, 22, 33, 50, 60] - length 5

DP: dp[i] = length of LIS ending at index i

Index:  0   1   2   3   4   5   6   7
Array: 10  22   9  33  21  50  41  60
dp:     1   2   1   3   2   4   4   5

Answer: max(dp) = 5
```

```c
int LIS(int arr[], int n) {
    int dp[n];

    // Initialize all LIS values to 1
    for (int i = 0; i < n; i++)
        dp[i] = 1;

    // Compute LIS values
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (arr[i] > arr[j] && dp[i] < dp[j] + 1)
                dp[i] = dp[j] + 1;
        }
    }

    // Find maximum
    int max = dp[0];
    for (int i = 1; i < n; i++)
        if (dp[i] > max)
            max = dp[i];

    return max;
}
```

**Time:** O(n^2), **Space:** O(n)
(Can be optimized to O(n log n) using binary search)

### 5. Matrix Chain Multiplication

Find optimal way to multiply matrices to minimize operations.

```
Matrices: A1(10x30), A2(30x5), A3(5x60)

Possible orderings:
(A1*A2)*A3 = 10*30*5 + 10*5*60 = 1500 + 3000 = 4500
A1*(A2*A3) = 30*5*60 + 10*30*60 = 9000 + 18000 = 27000

Optimal: (A1*A2)*A3 with 4500 multiplications
```

```c
int matrixChainMult(int dims[], int n) {
    // dims[i-1] x dims[i] is dimension of matrix i
    int dp[n][n];

    // dp[i][j] = min cost to multiply matrices i to j

    // Length 1: single matrix, cost 0
    for (int i = 1; i < n; i++)
        dp[i][i] = 0;

    // Lengths 2 to n-1
    for (int len = 2; len < n; len++) {
        for (int i = 1; i < n - len + 1; i++) {
            int j = i + len - 1;
            dp[i][j] = INT_MAX;

            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k+1][j] +
                          dims[i-1] * dims[k] * dims[j];
                if (cost < dp[i][j])
                    dp[i][j] = cost;
            }
        }
    }

    return dp[1][n-1];
}
```

**Time:** O(n^3), **Space:** O(n^2)

### 6. Edit Distance (Levenshtein Distance)

Minimum operations to convert one string to another.

```
str1 = "sunday"
str2 = "saturday"

Operations: Insert, Delete, Replace

DP Table:
        ""  s  a  t  u  r  d  a  y
    ""   0  1  2  3  4  5  6  7  8
    s    1  0  1  2  3  4  5  6  7
    u    2  1  1  2  2  3  4  5  6
    n    3  2  2  2  3  3  4  5  6
    d    4  3  3  3  3  4  3  4  5
    a    5  4  3  4  4  4  4  3  4
    y    6  5  4  4  5  5  5  4  3

Edit Distance = 3
```

```c
int editDistance(char* str1, char* str2, int m, int n) {
    int dp[m + 1][n + 1];

    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0)
                dp[i][j] = j;  // Insert all of str2
            else if (j == 0)
                dp[i][j] = i;  // Delete all of str1
            else if (str1[i-1] == str2[j-1])
                dp[i][j] = dp[i-1][j-1];  // No operation
            else
                dp[i][j] = 1 + min3(dp[i][j-1],    // Insert
                                   dp[i-1][j],    // Delete
                                   dp[i-1][j-1]); // Replace
        }
    }

    return dp[m][n];
}
```

**Time:** O(m * n), **Space:** O(m * n)

## Python Implementation

```python
def fibonacci_dp(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i-1] + dp[i-2]
    return dp[n]

def knapsack_01(weights, values, capacity):
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(1, capacity + 1):
            if weights[i-1] <= w:
                dp[i][w] = max(dp[i-1][w],
                              dp[i-1][w - weights[i-1]] + values[i-1])
            else:
                dp[i][w] = dp[i-1][w]

    return dp[n][capacity]

def lcs(X, Y):
    m, n = len(X), len(Y)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if X[i-1] == Y[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])

    return dp[m][n]

def lis(arr):
    n = len(arr)
    dp = [1] * n

    for i in range(1, n):
        for j in range(i):
            if arr[i] > arr[j]:
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)

def edit_distance(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i][j-1],    # Insert
                                  dp[i-1][j],    # Delete
                                  dp[i-1][j-1])  # Replace

    return dp[m][n]

# Example usage
print("Fibonacci:", fibonacci_dp(10))
print("Knapsack:", knapsack_01([2, 3, 4, 5], [10, 20, 30, 50], 8))
print("LCS:", lcs("ABCBDAB", "BDCABA"))
print("LIS:", lis([10, 22, 9, 33, 21, 50, 41, 60]))
print("Edit Distance:", edit_distance("sunday", "saturday"))
```

## Complexity Summary

| Problem | Time | Space |
|---------|------|-------|
| Fibonacci | O(n) | O(n) or O(1) |
| 0/1 Knapsack | O(n * W) | O(n * W) |
| LCS | O(m * n) | O(m * n) |
| LIS | O(n^2) | O(n) |
| Matrix Chain | O(n^3) | O(n^2) |
| Edit Distance | O(m * n) | O(m * n) |

## Steps to Solve DP Problems

1. **Identify** if problem has optimal substructure
2. **Define** state and recurrence relation
3. **Determine** base cases
4. **Decide** top-down or bottom-up
5. **Implement** and optimize space if needed

## Important Points

> **DP = Optimal Substructure + Overlapping Subproblems**

> **Memoization (top-down) vs Tabulation (bottom-up)**

> **Most DP problems have polynomial time complexity**

> **Space can often be optimized by keeping only needed states**

## Previous Year Questions

> **UGC-NET June 2023**: 0/1 Knapsack is solved using:
>
> **Solution**: **Dynamic Programming**

> **UGC-NET Dec 2022**: Time complexity of LCS for strings of length m and n:
>
> **Solution**: **O(m * n)**

> **UGC-NET June 2022**: Which property is required for Dynamic Programming?
>
> **Solution**: **Overlapping Subproblems** and **Optimal Substructure**

> **UGC-NET Dec 2021**: LIS has time complexity:
>
> **Solution**: **O(n^2)** (naive DP) or **O(n log n)** (optimized)

---

*Add your own notes below:*
