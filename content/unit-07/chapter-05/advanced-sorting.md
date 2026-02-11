---
title: Advanced Sorting
lastUpdated: 2024-01-15
---

# Advanced Sorting Algorithms

## 1. Heap Sort

Uses max-heap to sort. Extract max repeatedly.

```
Array: [4, 10, 3, 5, 1]

Step 1: Build Max-Heap
        10
       /  \
      5    3
     / \
    4   1
Array: [10, 5, 3, 4, 1]

Step 2: Sort by extracting max
- Swap 10 with 1: [1, 5, 3, 4, | 10]
- Heapify: [5, 4, 3, 1, | 10]

- Swap 5 with 1: [1, 4, 3, | 5, 10]
- Heapify: [4, 1, 3, | 5, 10]

- Swap 4 with 3: [3, 1, | 4, 5, 10]
- Heapify: [3, 1, | 4, 5, 10]

- Swap 3 with 1: [1, | 3, 4, 5, 10]

Sorted: [1, 3, 4, 5, 10]
```

### Implementation

```c
void heapify(int arr[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;

    if (largest != i) {
        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Extract elements one by one
    for (int i = n - 1; i > 0; i--) {
        // Move current root to end
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;

        // Heapify reduced heap
        heapify(arr, i, 0);
    }
}
```

**Complexity:** Time: O(n log n) all cases, Space: O(1), **Not Stable**

## 2. Counting Sort

Non-comparison sort. Count occurrences of each value.

```
Array: [4, 2, 2, 8, 3, 3, 1]
Range: 1 to 8

Step 1: Count occurrences
Count: [0, 1, 2, 2, 1, 0, 0, 0, 1]
Index:  0  1  2  3  4  5  6  7  8

Step 2: Cumulative count
Count: [0, 1, 3, 5, 6, 6, 6, 6, 7]

Step 3: Place elements (right to left for stability)
- arr[6]=1: output[count[1]-1] = output[0] = 1, count[1]--
- arr[5]=3: output[count[3]-1] = output[4] = 3, count[3]--
- arr[4]=3: output[count[3]-1] = output[3] = 3, count[3]--
- ...

Output: [1, 2, 2, 3, 3, 4, 8]
```

### Implementation

```c
void countingSort(int arr[], int n) {
    // Find range
    int max = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > max)
            max = arr[i];

    // Count array
    int count[max + 1];
    for (int i = 0; i <= max; i++)
        count[i] = 0;

    for (int i = 0; i < n; i++)
        count[arr[i]]++;

    // Cumulative count
    for (int i = 1; i <= max; i++)
        count[i] += count[i - 1];

    // Build output array (right to left for stability)
    int output[n];
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    // Copy to original array
    for (int i = 0; i < n; i++)
        arr[i] = output[i];
}
```

**Complexity:** Time: O(n + k) where k = range, Space: O(n + k), **Stable**

## 3. Radix Sort

Sort by individual digits, starting from least significant.

```
Array: [170, 45, 75, 90, 802, 24, 2, 66]

Pass 1: Sort by units digit
Buckets:
0: [170, 90]
2: [802, 2]
4: [24]
5: [45, 75]
6: [66]

After pass 1: [170, 90, 802, 2, 24, 45, 75, 66]

Pass 2: Sort by tens digit
0: [802, 2]
2: [24]
4: [45]
6: [66]
7: [170, 75]
9: [90]

After pass 2: [802, 2, 24, 45, 66, 170, 75, 90]

Pass 3: Sort by hundreds digit
0: [002, 024, 045, 066, 075, 090]
1: [170]
8: [802]

After pass 3: [2, 24, 45, 66, 75, 90, 170, 802]
```

### Implementation

```c
int getMax(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > max)
            max = arr[i];
    return max;
}

void countingSortByDigit(int arr[], int n, int exp) {
    int output[n];
    int count[10] = {0};

    // Count occurrences of digit
    for (int i = 0; i < n; i++)
        count[(arr[i] / exp) % 10]++;

    // Cumulative count
    for (int i = 1; i < 10; i++)
        count[i] += count[i - 1];

    // Build output array
    for (int i = n - 1; i >= 0; i--) {
        output[count[(arr[i] / exp) % 10] - 1] = arr[i];
        count[(arr[i] / exp) % 10]--;
    }

    for (int i = 0; i < n; i++)
        arr[i] = output[i];
}

void radixSort(int arr[], int n) {
    int max = getMax(arr, n);

    // Do counting sort for every digit
    for (int exp = 1; max / exp > 0; exp *= 10)
        countingSortByDigit(arr, n, exp);
}
```

**Complexity:** Time: O(d * (n + k)) where d = digits, k = base, Space: O(n + k), **Stable**

## 4. Bucket Sort

Distribute elements into buckets, sort each bucket.

```
Array: [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68]
(Values in range [0, 1))

Create 10 buckets (one for each 0.1 range):

Bucket 0 [0.0-0.1): []
Bucket 1 [0.1-0.2): [0.17, 0.12]
Bucket 2 [0.2-0.3): [0.26, 0.21, 0.23]
Bucket 3 [0.3-0.4): [0.39]
Bucket 4 [0.4-0.5): []
Bucket 5 [0.5-0.6): []
Bucket 6 [0.6-0.7): [0.68]
Bucket 7 [0.7-0.8): [0.78, 0.72]
Bucket 8 [0.8-0.9): []
Bucket 9 [0.9-1.0): [0.94]

Sort each bucket and concatenate:
[0.12, 0.17, 0.21, 0.23, 0.26, 0.39, 0.68, 0.72, 0.78, 0.94]
```

### Implementation

```c
#include <stdlib.h>

struct Node {
    float data;
    struct Node* next;
};

void bucketSort(float arr[], int n) {
    // Create n empty buckets
    struct Node** buckets = (struct Node**)malloc(n * sizeof(struct Node*));
    for (int i = 0; i < n; i++)
        buckets[i] = NULL;

    // Put elements in buckets
    for (int i = 0; i < n; i++) {
        int bi = n * arr[i];  // Bucket index

        struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
        newNode->data = arr[i];

        // Insert in sorted order
        if (buckets[bi] == NULL || buckets[bi]->data > arr[i]) {
            newNode->next = buckets[bi];
            buckets[bi] = newNode;
        } else {
            struct Node* curr = buckets[bi];
            while (curr->next != NULL && curr->next->data < arr[i])
                curr = curr->next;
            newNode->next = curr->next;
            curr->next = newNode;
        }
    }

    // Concatenate buckets
    int index = 0;
    for (int i = 0; i < n; i++) {
        struct Node* curr = buckets[i];
        while (curr) {
            arr[index++] = curr->data;
            curr = curr->next;
        }
    }

    free(buckets);
}
```

**Complexity:** Time: O(n + k) average, O(n^2) worst, Space: O(n + k), **Stable**

## Python Implementation

```python
def heap_sort(arr):
    def heapify(arr, n, i):
        largest = i
        left = 2 * i + 1
        right = 2 * i + 2

        if left < n and arr[left] > arr[largest]:
            largest = left
        if right < n and arr[right] > arr[largest]:
            largest = right

        if largest != i:
            arr[i], arr[largest] = arr[largest], arr[i]
            heapify(arr, n, largest)

    n = len(arr)

    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)

    # Extract elements
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

    return arr

def counting_sort(arr):
    max_val = max(arr)
    min_val = min(arr)
    range_val = max_val - min_val + 1

    count = [0] * range_val
    output = [0] * len(arr)

    for num in arr:
        count[num - min_val] += 1

    for i in range(1, len(count)):
        count[i] += count[i - 1]

    for num in reversed(arr):
        output[count[num - min_val] - 1] = num
        count[num - min_val] -= 1

    return output

def radix_sort(arr):
    def counting_sort_by_digit(arr, exp):
        n = len(arr)
        output = [0] * n
        count = [0] * 10

        for num in arr:
            count[(num // exp) % 10] += 1

        for i in range(1, 10):
            count[i] += count[i - 1]

        for i in range(n - 1, -1, -1):
            digit = (arr[i] // exp) % 10
            output[count[digit] - 1] = arr[i]
            count[digit] -= 1

        return output

    if not arr:
        return arr

    max_val = max(arr)
    exp = 1

    while max_val // exp > 0:
        arr = counting_sort_by_digit(arr, exp)
        exp *= 10

    return arr

def bucket_sort(arr):
    if not arr:
        return arr

    # Create buckets
    bucket_count = len(arr)
    max_val = max(arr)
    min_val = min(arr)

    buckets = [[] for _ in range(bucket_count)]

    # Distribute elements
    for num in arr:
        index = int((num - min_val) / (max_val - min_val + 1) * bucket_count)
        index = min(index, bucket_count - 1)
        buckets[index].append(num)

    # Sort each bucket and concatenate
    result = []
    for bucket in buckets:
        result.extend(sorted(bucket))

    return result

# Example usage
arr = [170, 45, 75, 90, 802, 24, 2, 66]
print("Radix Sort:", radix_sort(arr.copy()))
print("Heap Sort:", heap_sort(arr.copy()))
```

## Shell Sort

Generalized insertion sort with decreasing gap.

```c
void shellSort(int arr[], int n) {
    // Start with large gap, reduce
    for (int gap = n/2; gap > 0; gap /= 2) {
        // Insertion sort for this gap
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j;
            for (j = i; j >= gap && arr[j - gap] > temp; j -= gap)
                arr[j] = arr[j - gap];
            arr[j] = temp;
        }
    }
}
```

**Complexity:** Time: O(n^2) worst, O(n log n) with good gaps, Space: O(1), **Not Stable**

## Comparison of Advanced Sorting

| Algorithm | Best | Average | Worst | Space | Stable | Use Case |
|-----------|------|---------|-------|-------|--------|----------|
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No | In-place needed |
| Counting Sort | O(n + k) | O(n + k) | O(n + k) | O(n + k) | Yes | Small range integers |
| Radix Sort | O(d(n + k)) | O(d(n + k)) | O(d(n + k)) | O(n + k) | Yes | Integers, fixed length strings |
| Bucket Sort | O(n + k) | O(n + k) | O(n^2) | O(n + k) | Yes | Uniformly distributed |
| Shell Sort | O(n log n) | O(n^1.25) | O(n^2) | O(1) | No | Medium-sized arrays |

## When to Use Non-Comparison Sorts?

```
Counting Sort:
- Small range of integers (k = O(n))
- Example: Sorting grades (0-100)

Radix Sort:
- Fixed length integers/strings
- Example: Sorting phone numbers, dates

Bucket Sort:
- Uniformly distributed floats
- Example: Sorting values in [0, 1)
```

## Lower Bound for Comparison-Based Sorting

```
Any comparison-based sorting algorithm requires
at least O(n log n) comparisons in the worst case.

Proof: Decision tree has n! leaves (permutations)
Height >= log2(n!) = O(n log n)

Non-comparison sorts (Counting, Radix, Bucket) can
achieve O(n) because they use additional information
about the elements.
```

## Important Points

> **Heap Sort is in-place but not stable**

> **Counting Sort needs O(k) extra space where k is the range**

> **Radix Sort is good for fixed-length integers**

> **Bucket Sort assumes uniform distribution**

> **Non-comparison sorts can beat O(n log n)**

## Previous Year Questions

> **UGC-NET June 2023**: Which sorting has O(n log n) complexity in all cases?
>
> **Solution**: **Heap Sort** and **Merge Sort**

> **UGC-NET Dec 2022**: Radix sort time complexity for n d-digit numbers is:
>
> **Solution**: **O(d * n)** or O(d * (n + k)) where k is the base

> **UGC-NET June 2022**: Which sort is best for sorting 1 million 8-digit numbers?
>
> **Solution**: **Radix Sort** - O(8 * n) = O(n)

> **UGC-NET Dec 2021**: Counting sort is suitable when:
>
> **Solution**: **Range of elements is small** compared to number of elements

---

*Add your own notes below:*
