---
title: Algorithm Analysis
lastUpdated: 2024-01-15
---

# Algorithm Analysis

## Introduction

**Algorithm Analysis** is the process of determining the computational resources (time and space) required by an algorithm as a function of input size.

## Why Analyze Algorithms?

1. **Predict Performance**: Estimate running time before implementation
2. **Compare Algorithms**: Choose the best algorithm for a problem
3. **Identify Bottlenecks**: Find and optimize slow parts
4. **Scalability**: Understand how performance changes with input size

## Types of Analysis

### 1. Time Complexity
Amount of time taken as a function of input size.

### 2. Space Complexity
Amount of memory used as a function of input size.

### 3. Case Analysis

| Case | Description |
|------|-------------|
| **Best Case** | Minimum time/space for any input of size n |
| **Worst Case** | Maximum time/space for any input of size n |
| **Average Case** | Expected time/space over all inputs of size n |

```
Example: Linear Search in array of n elements

Best Case: O(1) - Element at first position
Worst Case: O(n) - Element at last or not present
Average Case: O(n/2) = O(n) - Element at middle on average
```

## Asymptotic Notations

### 1. Big O Notation - O(g(n))

**Upper bound** - worst case or "at most"

```
f(n) = O(g(n)) if there exist constants c > 0 and n0 > 0 such that:
f(n) <= c * g(n) for all n >= n0

Example: 3n^2 + 5n + 2 = O(n^2)

Proof: 3n^2 + 5n + 2 <= 3n^2 + 5n^2 + 2n^2 = 10n^2
       For c = 10 and n0 = 1, condition holds
```

```
Visual representation:

        ^
        |          c*g(n)
        |        /
        |      /
        |    / f(n)
        |  /
        |/
        +------------> n
          n0

f(n) grows at most as fast as g(n)
```

### 2. Big Omega Notation - Omega(g(n))

**Lower bound** - best case or "at least"

```
f(n) = Omega(g(n)) if there exist constants c > 0 and n0 > 0 such that:
f(n) >= c * g(n) for all n >= n0

Example: 3n^2 + 5n + 2 = Omega(n^2)

Proof: 3n^2 + 5n + 2 >= 3n^2 for all n >= 0
       For c = 3 and n0 = 0, condition holds
```

### 3. Big Theta Notation - Theta(g(n))

**Tight bound** - both upper and lower

```
f(n) = Theta(g(n)) if there exist constants c1, c2 > 0 and n0 > 0 such that:
c1 * g(n) <= f(n) <= c2 * g(n) for all n >= n0

f(n) = Theta(g(n)) iff f(n) = O(g(n)) AND f(n) = Omega(g(n))

Example: 3n^2 + 5n + 2 = Theta(n^2)
```

### 4. Small o Notation - o(g(n))

**Strict upper bound** (f grows strictly slower than g)

```
f(n) = o(g(n)) if for all constants c > 0, there exists n0 such that:
f(n) < c * g(n) for all n >= n0

Equivalently: lim (n->infinity) f(n)/g(n) = 0

Example: n = o(n^2) because n/n^2 = 1/n -> 0
```

### 5. Small omega Notation - omega(g(n))

**Strict lower bound** (f grows strictly faster than g)

```
f(n) = omega(g(n)) if for all constants c > 0, there exists n0 such that:
f(n) > c * g(n) for all n >= n0

Equivalently: lim (n->infinity) f(n)/g(n) = infinity

Example: n^2 = omega(n) because n^2/n = n -> infinity
```

## Common Complexity Classes

```
Growth Rate (slowest to fastest):

O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)

+--------+------------+------------------+--------------------+
| n      | O(log n)   | O(n)             | O(n^2)             |
+--------+------------+------------------+--------------------+
| 10     | 3          | 10               | 100                |
| 100    | 7          | 100              | 10,000             |
| 1000   | 10         | 1,000            | 1,000,000          |
| 10000  | 13         | 10,000           | 100,000,000        |
+--------+------------+------------------+--------------------+
```

### Visual Growth Comparison

```
      ^
      |                                    O(n!)
      |                               O(2^n)
      |                          O(n^3)
Time  |                     O(n^2)
      |                O(n log n)
      |           O(n)
      |      O(log n)
      |  O(1)
      +--------------------------------> n (input size)
```

## Analyzing Code Complexity

### Rule 1: Simple Statements - O(1)

```c
int x = 5;           // O(1)
x = x + 1;           // O(1)
printf("%d", x);     // O(1)
```

### Rule 2: Sequential Statements - Add

```c
statement1;  // O(f(n))
statement2;  // O(g(n))
// Total: O(f(n) + g(n)) = O(max(f(n), g(n)))
```

### Rule 3: Loops - Multiply

```c
for (int i = 0; i < n; i++) {   // n iterations
    // O(1) work
}
// Total: O(n)

for (int i = 0; i < n; i++) {       // n iterations
    for (int j = 0; j < n; j++) {   // n iterations
        // O(1) work
    }
}
// Total: O(n * n) = O(n^2)
```

### Rule 4: If-Else - Maximum

```c
if (condition) {
    // O(f(n))
} else {
    // O(g(n))
}
// Total: O(max(f(n), g(n)))
```

### Rule 5: Logarithmic Loops

```c
// Loop variable multiplied
for (int i = 1; i < n; i *= 2) {
    // O(1)
}
// Iterations: log2(n), Total: O(log n)

// Loop variable divided
for (int i = n; i >= 1; i /= 2) {
    // O(1)
}
// Iterations: log2(n), Total: O(log n)
```

## Examples of Analysis

### Example 1: Simple Loop

```c
int sum = 0;
for (int i = 0; i < n; i++) {
    sum += arr[i];
}
// Time: O(n), Space: O(1)
```

### Example 2: Nested Loops

```c
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        matrix[i][j] = i + j;
    }
}
// Time: O(n^2), Space: O(1) (matrix is input)
```

### Example 3: Dependent Nested Loops

```c
for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
        // O(1)
    }
}
// Iterations: 0 + 1 + 2 + ... + (n-1) = n(n-1)/2
// Time: O(n^2)
```

### Example 4: Logarithmic

```c
int i = n;
while (i > 0) {
    // O(1)
    i = i / 2;
}
// Time: O(log n)
```

### Example 5: Log-Linear

```c
for (int i = 0; i < n; i++) {
    int j = n;
    while (j > 0) {
        // O(1)
        j = j / 2;
    }
}
// Time: O(n * log n) = O(n log n)
```

## Recurrence Relations

### Method 1: Substitution Method

Guess the form of solution and prove by induction.

```
T(n) = T(n-1) + 1, T(1) = 1

Guess: T(n) = O(n)

Prove: T(n) = T(n-1) + 1
           <= c(n-1) + 1    (by induction hypothesis)
           = cn - c + 1
           <= cn            (for c >= 1)

Therefore T(n) = O(n)
```

### Method 2: Iteration Method

Expand the recurrence repeatedly.

```
T(n) = T(n-1) + n

T(n) = T(n-1) + n
     = T(n-2) + (n-1) + n
     = T(n-3) + (n-2) + (n-1) + n
     ...
     = T(1) + 2 + 3 + ... + n
     = 1 + n(n+1)/2 - 1
     = n(n+1)/2
     = O(n^2)
```

### Method 3: Master Theorem

For recurrences of form: **T(n) = aT(n/b) + f(n)**

```
Where: a >= 1, b > 1, f(n) asymptotically positive

Let c = log_b(a)

Case 1: If f(n) = O(n^(c-epsilon)) for some epsilon > 0
        Then T(n) = Theta(n^c)

Case 2: If f(n) = Theta(n^c)
        Then T(n) = Theta(n^c * log n)

Case 3: If f(n) = Omega(n^(c+epsilon)) for some epsilon > 0
        AND af(n/b) <= kf(n) for some k < 1
        Then T(n) = Theta(f(n))
```

### Master Theorem Examples

```
1. T(n) = 2T(n/2) + n
   a=2, b=2, f(n)=n, c=log_2(2)=1
   f(n) = n = Theta(n^1) -> Case 2
   T(n) = Theta(n log n)  [Merge Sort]

2. T(n) = T(n/2) + 1
   a=1, b=2, f(n)=1, c=log_2(1)=0
   f(n) = 1 = Theta(n^0) -> Case 2
   T(n) = Theta(log n)    [Binary Search]

3. T(n) = 2T(n/2) + n^2
   a=2, b=2, f(n)=n^2, c=1
   f(n) = n^2 = Omega(n^(1+epsilon)) -> Case 3
   T(n) = Theta(n^2)

4. T(n) = 4T(n/2) + n
   a=4, b=2, f(n)=n, c=log_2(4)=2
   f(n) = n = O(n^(2-epsilon)) -> Case 1
   T(n) = Theta(n^2)
```

## Space Complexity

```c
// O(1) space - constant
void func1(int n) {
    int x = 5;
    int y = 10;
}

// O(n) space - linear
void func2(int n) {
    int arr[n];  // Array of size n
}

// O(n) space - recursive call stack
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n-1);  // n recursive calls
}

// O(n^2) space
void func3(int n) {
    int matrix[n][n];  // 2D array
}
```

## Important Complexity Classes Summary

| Notation | Name | Example Algorithm |
|----------|------|-------------------|
| O(1) | Constant | Array access |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Linear search |
| O(n log n) | Log-linear | Merge sort |
| O(n^2) | Quadratic | Bubble sort |
| O(n^3) | Cubic | Matrix multiplication |
| O(2^n) | Exponential | Subset enumeration |
| O(n!) | Factorial | Permutation generation |

## Important Points

> **Big O gives upper bound (worst case)**

> **Big Omega gives lower bound (best case)**

> **Big Theta gives tight bound (exact)**

> **Drop constants and lower-order terms in Big O**

> **Master Theorem applies to divide-and-conquer recurrences**

## Previous Year Questions

> **UGC-NET June 2023**: What is the time complexity of T(n) = 2T(n/2) + n?
>
> **Solution**: **O(n log n)** (Master Theorem Case 2)

> **UGC-NET Dec 2022**: If f(n) = 3n^2 + 2n + 1, then f(n) = ?
>
> **Solution**: **O(n^2)** or **Theta(n^2)**

> **UGC-NET June 2022**: Big O notation represents:
>
> **Solution**: **Upper bound** on the growth rate

> **UGC-NET Dec 2021**: The recurrence T(n) = T(n/2) + 1 has solution:
>
> **Solution**: **O(log n)**

---

*Add your own notes below:*
