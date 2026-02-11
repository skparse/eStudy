---
title: Divide and Conquer
lastUpdated: 2024-01-15
---

# Divide and Conquer

## Introduction

**Divide and Conquer** is an algorithm design paradigm that:
1. **Divide**: Break problem into smaller subproblems
2. **Conquer**: Solve subproblems recursively
3. **Combine**: Merge solutions to get final result

```
Problem P(n)
    |
    +---> Divide into subproblems
    |         |
    |    P(n/2)    P(n/2)
    |         |        |
    |       Solve    Solve
    |         |        |
    +---> Combine solutions
    |
Result
```

## General Recurrence

```
T(n) = aT(n/b) + f(n)

Where:
- a = number of subproblems
- n/b = size of each subproblem
- f(n) = cost of divide + combine
```

## Classic Divide and Conquer Algorithms

### 1. Binary Search

```
Problem: Find element x in sorted array

Divide: Compare x with middle element
Conquer: Search in left or right half
Combine: No combination needed
```

```c
int binarySearch(int arr[], int low, int high, int x) {
    if (low > high)
        return -1;

    int mid = low + (high - low) / 2;

    if (arr[mid] == x)
        return mid;

    if (arr[mid] > x)
        return binarySearch(arr, low, mid - 1, x);
    else
        return binarySearch(arr, mid + 1, high, x);
}
```

**Recurrence:** T(n) = T(n/2) + O(1)
**Solution:** O(log n)

### 2. Merge Sort

```
Problem: Sort array of n elements

Divide: Split array into two halves
Conquer: Recursively sort each half
Combine: Merge two sorted halves
```

```
Example: [38, 27, 43, 3, 9, 82, 10]

         [38, 27, 43, 3, 9, 82, 10]
                    |
        [38, 27, 43, 3] | [9, 82, 10]
              |                |
      [38, 27] | [43, 3]  [9, 82] | [10]
          |        |          |       |
      [38][27] [43][3]    [9][82]   [10]
          |        |          |
       [27,38]  [3,43]    [9,82]
           \      /          \    /
         [3,27,38,43]     [9,10,82]
                \            /
          [3, 9, 10, 27, 38, 43, 82]
```

```c
void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;
    int L[n1], R[n2];

    for (int i = 0; i < n1; i++)
        L[i] = arr[l + i];
    for (int j = 0; j < n2; j++)
        R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j])
            arr[k++] = L[i++];
        else
            arr[k++] = R[j++];
    }

    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}
```

**Recurrence:** T(n) = 2T(n/2) + O(n)
**Solution:** O(n log n)

### 3. Quick Sort

```
Problem: Sort array of n elements

Divide: Partition around pivot
Conquer: Recursively sort partitions
Combine: No combination needed (in-place)
```

```
Example: [10, 80, 30, 90, 40, 50, 70] pivot=70

Partition:
- Elements < 70 go left
- Elements > 70 go right

[10, 30, 40, 50, 70, 90, 80]
        |       |
   Left half   Right half
   (recurse)   (recurse)
```

```c
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}
```

**Recurrence:**
- Average: T(n) = 2T(n/2) + O(n) -> O(n log n)
- Worst: T(n) = T(n-1) + O(n) -> O(n^2)

### 4. Maximum and Minimum

Find max and min in array with fewer comparisons.

```c
struct Pair {
    int min;
    int max;
};

struct Pair findMinMax(int arr[], int low, int high) {
    struct Pair result;

    // Base cases
    if (low == high) {
        result.min = result.max = arr[low];
        return result;
    }

    if (high == low + 1) {
        if (arr[low] < arr[high]) {
            result.min = arr[low];
            result.max = arr[high];
        } else {
            result.min = arr[high];
            result.max = arr[low];
        }
        return result;
    }

    // Divide
    int mid = (low + high) / 2;
    struct Pair left = findMinMax(arr, low, mid);
    struct Pair right = findMinMax(arr, mid + 1, high);

    // Combine
    result.min = (left.min < right.min) ? left.min : right.min;
    result.max = (left.max > right.max) ? left.max : right.max;

    return result;
}
```

**Comparisons:** 3n/2 - 2 (vs 2n-2 for naive approach)

### 5. Strassen's Matrix Multiplication

Standard matrix multiplication: O(n^3)
Strassen's algorithm: O(n^2.81)

```
Standard: C = A * B requires n^3 multiplications

Strassen's Idea:
- Divide matrices into 4 submatrices each
- Use 7 multiplications instead of 8
- T(n) = 7T(n/2) + O(n^2)
- Solution: O(n^log_2(7)) = O(n^2.81)
```

```
A = [A11 A12]    B = [B11 B12]    C = [C11 C12]
    [A21 A22]        [B21 B22]        [C21 C22]

Standard: 8 multiplications
Strassen: 7 multiplications using formulas

M1 = (A11 + A22)(B11 + B22)
M2 = (A21 + A22)B11
M3 = A11(B12 - B22)
M4 = A22(B21 - B11)
M5 = (A11 + A12)B22
M6 = (A21 - A11)(B11 + B12)
M7 = (A12 - A22)(B21 + B22)

C11 = M1 + M4 - M5 + M7
C12 = M3 + M5
C21 = M2 + M4
C22 = M1 - M2 + M3 + M6
```

### 6. Closest Pair of Points

```
Problem: Find two points with minimum distance

Naive: O(n^2)
Divide and Conquer: O(n log n)
```

```c
// Simplified algorithm structure
double closestPair(Point points[], int n) {
    if (n <= 3)
        return bruteForce(points, n);

    int mid = n / 2;
    Point midPoint = points[mid];

    // Divide
    double dl = closestPair(points, mid);
    double dr = closestPair(points + mid, n - mid);

    double d = min(dl, dr);

    // Build strip of points within distance d from middle line
    Point strip[n];
    int j = 0;
    for (int i = 0; i < n; i++)
        if (abs(points[i].x - midPoint.x) < d)
            strip[j++] = points[i];

    // Check strip (at most 7 comparisons per point)
    return min(d, stripClosest(strip, j, d));
}
```

**Recurrence:** T(n) = 2T(n/2) + O(n)
**Solution:** O(n log n)

### 7. Power Function

Compute x^n efficiently.

```c
// Naive: O(n)
double power(double x, int n) {
    double result = 1;
    for (int i = 0; i < n; i++)
        result *= x;
    return result;
}

// Divide and Conquer: O(log n)
double fastPower(double x, int n) {
    if (n == 0) return 1;
    if (n < 0) return 1.0 / fastPower(x, -n);

    double half = fastPower(x, n / 2);

    if (n % 2 == 0)
        return half * half;
    else
        return x * half * half;
}
```

**Recurrence:** T(n) = T(n/2) + O(1)
**Solution:** O(log n)

## Python Implementation

```python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result

def quick_sort(arr):
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]

    return quick_sort(left) + middle + quick_sort(right)

def binary_search(arr, target, low=0, high=None):
    if high is None:
        high = len(arr) - 1

    if low > high:
        return -1

    mid = (low + high) // 2

    if arr[mid] == target:
        return mid
    elif arr[mid] > target:
        return binary_search(arr, target, low, mid - 1)
    else:
        return binary_search(arr, target, mid + 1, high)

def fast_power(x, n):
    if n == 0:
        return 1
    if n < 0:
        return 1.0 / fast_power(x, -n)

    half = fast_power(x, n // 2)

    if n % 2 == 0:
        return half * half
    else:
        return x * half * half

def find_max_min(arr, low, high):
    if low == high:
        return arr[low], arr[low]

    if high == low + 1:
        return (min(arr[low], arr[high]), max(arr[low], arr[high]))

    mid = (low + high) // 2
    min1, max1 = find_max_min(arr, low, mid)
    min2, max2 = find_max_min(arr, mid + 1, high)

    return min(min1, min2), max(max1, max2)
```

## Complexity Summary

| Algorithm | Time | Space | Recurrence |
|-----------|------|-------|------------|
| Binary Search | O(log n) | O(log n) | T(n) = T(n/2) + O(1) |
| Merge Sort | O(n log n) | O(n) | T(n) = 2T(n/2) + O(n) |
| Quick Sort (avg) | O(n log n) | O(log n) | T(n) = 2T(n/2) + O(n) |
| Quick Sort (worst) | O(n^2) | O(n) | T(n) = T(n-1) + O(n) |
| Max-Min | O(n) | O(log n) | T(n) = 2T(n/2) + O(1) |
| Strassen's | O(n^2.81) | O(n^2) | T(n) = 7T(n/2) + O(n^2) |
| Closest Pair | O(n log n) | O(n) | T(n) = 2T(n/2) + O(n) |
| Power | O(log n) | O(log n) | T(n) = T(n/2) + O(1) |

## Advantages of Divide and Conquer

1. Breaks complex problems into simpler ones
2. Often leads to efficient algorithms (O(n log n))
3. Naturally parallel (subproblems independent)
4. Cache-efficient (good locality)

## Disadvantages

1. Recursion overhead
2. May require extra space (stack, temporary arrays)
3. Not suitable for overlapping subproblems (use DP instead)

## Important Points

> **Divide and Conquer = Divide + Conquer + Combine**

> **Master Theorem helps analyze D&C recurrences**

> **D&C is best when subproblems are independent**

> **If subproblems overlap, consider Dynamic Programming**

## Previous Year Questions

> **UGC-NET June 2023**: Merge sort has time complexity:
>
> **Solution**: **O(n log n)** in all cases

> **UGC-NET Dec 2022**: Which technique is used in Binary Search?
>
> **Solution**: **Divide and Conquer**

> **UGC-NET June 2022**: Strassen's algorithm improves matrix multiplication to:
>
> **Solution**: **O(n^2.81)** from O(n^3)

> **UGC-NET Dec 2021**: The recurrence T(n) = 2T(n/2) + n represents:
>
> **Solution**: **Merge Sort** complexity

---

*Add your own notes below:*
