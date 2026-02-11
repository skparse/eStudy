---
title: Searching Algorithms
lastUpdated: 2024-01-15
---

# Searching Algorithms

## Introduction

Searching is the process of finding a particular element in a collection of elements. The efficiency of search depends on the data structure and whether the data is sorted.

## 1. Linear Search (Sequential Search)

Searches element by element from the beginning until found or end reached.

```
Array: [5, 3, 8, 4, 2, 9, 1]
Search for: 4

Step 1: Compare with 5 -> No
Step 2: Compare with 3 -> No
Step 3: Compare with 8 -> No
Step 4: Compare with 4 -> Found at index 3!
```

### Implementation

```c
int linearSearch(int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key)
            return i;  // Found at index i
    }
    return -1;  // Not found
}

// Improved: Sentinel Linear Search
int sentinelSearch(int arr[], int n, int key) {
    int last = arr[n - 1];
    arr[n - 1] = key;  // Place sentinel

    int i = 0;
    while (arr[i] != key)
        i++;

    arr[n - 1] = last;  // Restore original value

    if (i < n - 1 || arr[n - 1] == key)
        return i;
    return -1;
}
```

### Complexity

| Case | Comparisons | Time |
|------|-------------|------|
| Best | 1 | O(1) |
| Average | n/2 | O(n) |
| Worst | n | O(n) |

**Space:** O(1)

## 2. Binary Search

Searches by repeatedly dividing the search interval in half. **Requires sorted array**.

```
Sorted Array: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
Search for: 23

Step 1: mid = (0+9)/2 = 4, arr[4] = 16
        23 > 16, search right half [23, 38, 56, 72, 91]

Step 2: mid = (5+9)/2 = 7, arr[7] = 56
        23 < 56, search left half [23, 38]

Step 3: mid = (5+6)/2 = 5, arr[5] = 23
        23 == 23, Found at index 5!
```

### Iterative Implementation

```c
int binarySearch(int arr[], int n, int key) {
    int low = 0, high = n - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;  // Avoid overflow

        if (arr[mid] == key)
            return mid;

        if (arr[mid] < key)
            low = mid + 1;
        else
            high = mid - 1;
    }
    return -1;  // Not found
}
```

### Recursive Implementation

```c
int binarySearchRecursive(int arr[], int low, int high, int key) {
    if (low > high)
        return -1;

    int mid = low + (high - low) / 2;

    if (arr[mid] == key)
        return mid;

    if (arr[mid] < key)
        return binarySearchRecursive(arr, mid + 1, high, key);
    else
        return binarySearchRecursive(arr, low, mid - 1, key);
}
```

### Step-by-Step Trace

```
Array: [1, 3, 5, 7, 9, 11, 13, 15]
Search for: 7

Iteration 1:
  low = 0, high = 7
  mid = (0 + 7) / 2 = 3
  arr[3] = 7 == key
  Found at index 3!

Search for: 2

Iteration 1:
  low = 0, high = 7
  mid = 3, arr[3] = 7 > 2
  high = 2

Iteration 2:
  low = 0, high = 2
  mid = 1, arr[1] = 3 > 2
  high = 0

Iteration 3:
  low = 0, high = 0
  mid = 0, arr[0] = 1 < 2
  low = 1

Iteration 4:
  low = 1 > high = 0
  Not found, return -1
```

### Complexity

| Case | Comparisons | Time |
|------|-------------|------|
| Best | 1 | O(1) |
| Average | log n | O(log n) |
| Worst | log n | O(log n) |

**Space:** O(1) iterative, O(log n) recursive

## 3. Interpolation Search

Improved binary search for uniformly distributed sorted data. Estimates position based on key value.

```
Position formula:
pos = low + ((key - arr[low]) * (high - low)) / (arr[high] - arr[low])

Like finding a name in phone book - you don't start from middle!
```

### Implementation

```c
int interpolationSearch(int arr[], int n, int key) {
    int low = 0, high = n - 1;

    while (low <= high && key >= arr[low] && key <= arr[high]) {
        if (low == high) {
            if (arr[low] == key) return low;
            return -1;
        }

        // Estimate position
        int pos = low + ((double)(high - low) / (arr[high] - arr[low]))
                       * (key - arr[low]);

        if (arr[pos] == key)
            return pos;

        if (arr[pos] < key)
            low = pos + 1;
        else
            high = pos - 1;
    }
    return -1;
}
```

### Complexity

| Case | Time |
|------|------|
| Best | O(1) |
| Average (uniform) | O(log log n) |
| Worst | O(n) |

## 4. Jump Search

Searches in blocks of size sqrt(n), then linear search within block.

```
Array: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144]
n = 13, block size = sqrt(13) = 3
Search for: 55

Jump: arr[0]=0 < 55, jump
Jump: arr[3]=2 < 55, jump
Jump: arr[6]=8 < 55, jump
Jump: arr[9]=34 < 55, jump
Jump: arr[12]=144 > 55, found block [9, 12]

Linear search in [34, 55, 89]:
arr[10] = 55 -> Found!
```

### Implementation

```c
#include <math.h>

int jumpSearch(int arr[], int n, int key) {
    int step = sqrt(n);
    int prev = 0;

    // Jump to find block
    while (arr[min(step, n) - 1] < key) {
        prev = step;
        step += sqrt(n);
        if (prev >= n)
            return -1;
    }

    // Linear search in block
    while (arr[prev] < key) {
        prev++;
        if (prev == min(step, n))
            return -1;
    }

    if (arr[prev] == key)
        return prev;

    return -1;
}
```

### Complexity

**Time:** O(sqrt(n))
**Space:** O(1)

## 5. Exponential Search

Useful for unbounded/infinite arrays. Find range using exponential steps, then binary search.

```
Array: [2, 3, 4, 10, 40, 50, 70, 100, 200, ...]
Search for: 10

Step 1: Check arr[1] = 3 < 10, double index
Step 2: Check arr[2] = 4 < 10, double index
Step 3: Check arr[4] = 40 > 10, found range [2, 4]
Step 4: Binary search in [2, 4]
        Found at index 3
```

### Implementation

```c
int exponentialSearch(int arr[], int n, int key) {
    if (arr[0] == key)
        return 0;

    // Find range
    int i = 1;
    while (i < n && arr[i] <= key)
        i *= 2;

    // Binary search in range [i/2, min(i, n-1)]
    return binarySearch(arr, i/2, min(i, n-1), key);
}
```

### Complexity

**Time:** O(log n)
**Space:** O(1)

## 6. Ternary Search

Divides array into three parts instead of two.

```c
int ternarySearch(int arr[], int low, int high, int key) {
    if (high >= low) {
        int mid1 = low + (high - low) / 3;
        int mid2 = high - (high - low) / 3;

        if (arr[mid1] == key) return mid1;
        if (arr[mid2] == key) return mid2;

        if (key < arr[mid1])
            return ternarySearch(arr, low, mid1 - 1, key);
        else if (key > arr[mid2])
            return ternarySearch(arr, mid2 + 1, high, key);
        else
            return ternarySearch(arr, mid1 + 1, mid2 - 1, key);
    }
    return -1;
}
```

**Note:** Binary search is more efficient than ternary search for most cases.

## Python Implementation

```python
def linear_search(arr, key):
    for i, val in enumerate(arr):
        if val == key:
            return i
    return -1

def binary_search(arr, key):
    low, high = 0, len(arr) - 1

    while low <= high:
        mid = (low + high) // 2

        if arr[mid] == key:
            return mid
        elif arr[mid] < key:
            low = mid + 1
        else:
            high = mid - 1

    return -1

def binary_search_recursive(arr, key, low=0, high=None):
    if high is None:
        high = len(arr) - 1

    if low > high:
        return -1

    mid = (low + high) // 2

    if arr[mid] == key:
        return mid
    elif arr[mid] < key:
        return binary_search_recursive(arr, key, mid + 1, high)
    else:
        return binary_search_recursive(arr, key, low, mid - 1)

def interpolation_search(arr, key):
    low, high = 0, len(arr) - 1

    while low <= high and key >= arr[low] and key <= arr[high]:
        if low == high:
            return low if arr[low] == key else -1

        pos = low + int(((key - arr[low]) * (high - low)) /
                        (arr[high] - arr[low]))

        if arr[pos] == key:
            return pos
        elif arr[pos] < key:
            low = pos + 1
        else:
            high = pos - 1

    return -1

import math

def jump_search(arr, key):
    n = len(arr)
    step = int(math.sqrt(n))
    prev = 0

    while arr[min(step, n) - 1] < key:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1

    while arr[prev] < key:
        prev += 1
        if prev == min(step, n):
            return -1

    return prev if arr[prev] == key else -1

# Using built-in
import bisect

arr = [1, 3, 5, 7, 9, 11]
idx = bisect.bisect_left(arr, 5)  # Returns 2
```

## Comparison of Search Algorithms

| Algorithm | Time (Best) | Time (Avg) | Time (Worst) | Space | Requires Sorted |
|-----------|-------------|------------|--------------|-------|-----------------|
| Linear | O(1) | O(n) | O(n) | O(1) | No |
| Binary | O(1) | O(log n) | O(log n) | O(1) | Yes |
| Interpolation | O(1) | O(log log n) | O(n) | O(1) | Yes |
| Jump | O(1) | O(sqrt(n)) | O(sqrt(n)) | O(1) | Yes |
| Exponential | O(1) | O(log n) | O(log n) | O(1) | Yes |

## When to Use Which?

| Scenario | Best Algorithm |
|----------|----------------|
| Small unsorted array | Linear Search |
| Sorted array | Binary Search |
| Uniformly distributed sorted | Interpolation Search |
| Unbounded/Infinite array | Exponential Search |
| Large sorted array | Binary/Jump Search |

## Important Points

> **Binary search requires sorted array**

> **Binary search: mid = low + (high - low) / 2 avoids integer overflow**

> **Interpolation search best for uniformly distributed data**

> **Jump search optimal block size is sqrt(n)**

> **Exponential search good for unbounded arrays**

## Previous Year Questions

> **UGC-NET June 2023**: Time complexity of binary search is:
>
> **Solution**: **O(log n)**

> **UGC-NET Dec 2022**: Binary search can be applied to:
>
> **Solution**: **Sorted arrays** only

> **UGC-NET June 2022**: In interpolation search, the expected time complexity for uniformly distributed data is:
>
> **Solution**: **O(log log n)**

> **UGC-NET Dec 2021**: The minimum number of comparisons required to search an element in a sorted array of size 1024 using binary search is:
>
> **Solution**: **1** (best case - element at middle)
> Maximum comparisons = log2(1024) + 1 = 11

---

*Add your own notes below:*
