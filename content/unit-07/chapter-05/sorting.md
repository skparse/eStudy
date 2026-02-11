---
title: Sorting Algorithms
lastUpdated: 2024-01-15
---

# Sorting Algorithms

## Introduction

Sorting is arranging elements in a particular order (ascending/descending). Different algorithms have different trade-offs in time, space, and stability.

## Classification

| Type | Algorithms |
|------|------------|
| Comparison-based | Bubble, Selection, Insertion, Merge, Quick, Heap |
| Non-comparison | Counting, Radix, Bucket |
| In-place | Bubble, Selection, Insertion, Quick, Heap |
| Stable | Bubble, Insertion, Merge, Counting |
| Not Stable | Selection, Quick, Heap |

## 1. Bubble Sort

Repeatedly swaps adjacent elements if they are in wrong order.

```
Pass 1: [5, 3, 8, 4, 2]
        [3, 5, 8, 4, 2]  swap(5,3)
        [3, 5, 8, 4, 2]  no swap
        [3, 5, 4, 8, 2]  swap(8,4)
        [3, 5, 4, 2, 8]  swap(8,2) -> 8 is at correct position

Pass 2: [3, 5, 4, 2, 8]
        [3, 5, 4, 2, 8]  no swap
        [3, 4, 5, 2, 8]  swap(5,4)
        [3, 4, 2, 5, 8]  swap(5,2) -> 5 at correct position

Pass 3: [3, 4, 2, 5, 8]
        [3, 4, 2, 5, 8]  no swap
        [3, 2, 4, 5, 8]  swap(4,2) -> 4 at correct position

Pass 4: [3, 2, 4, 5, 8]
        [2, 3, 4, 5, 8]  swap(3,2)

Sorted: [2, 3, 4, 5, 8]
```

### Implementation

```c
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        // Optimization: if no swaps, array is sorted
        if (!swapped) break;
    }
}
```

**Complexity:** Time: O(n^2), Space: O(1), **Stable**

## 2. Selection Sort

Finds minimum element and places it at beginning.

```
[64, 25, 12, 22, 11]

Pass 1: Find min (11), swap with first
[11, 25, 12, 22, 64]

Pass 2: Find min in rest (12), swap with second
[11, 12, 25, 22, 64]

Pass 3: Find min in rest (22), swap with third
[11, 12, 22, 25, 64]

Pass 4: Find min in rest (25), swap with fourth
[11, 12, 22, 25, 64]

Sorted: [11, 12, 22, 25, 64]
```

### Implementation

```c
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }
        // Swap minimum with first unsorted element
        int temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
    }
}
```

**Complexity:** Time: O(n^2), Space: O(1), **Not Stable**

## 3. Insertion Sort

Builds sorted array one element at a time by inserting each element at its correct position.

```
[5, 3, 8, 4, 2]

Pass 1: Insert 3 in sorted part [5]
        3 < 5, shift 5 right: [_, 5, 8, 4, 2]
        Insert 3: [3, 5, 8, 4, 2]

Pass 2: Insert 8 in sorted part [3, 5]
        8 > 5, no shift: [3, 5, 8, 4, 2]

Pass 3: Insert 4 in sorted part [3, 5, 8]
        4 < 8, shift 8: [3, 5, _, 8, 2]
        4 < 5, shift 5: [3, _, 5, 8, 2]
        4 > 3, insert: [3, 4, 5, 8, 2]

Pass 4: Insert 2 in sorted part [3, 4, 5, 8]
        Shift all, insert at beginning: [2, 3, 4, 5, 8]

Sorted: [2, 3, 4, 5, 8]
```

### Implementation

```c
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        // Shift elements greater than key
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}
```

**Complexity:** Time: O(n^2) worst, O(n) best (already sorted), Space: O(1), **Stable**

## 4. Merge Sort

Divide and conquer: divide array, sort halves, merge.

```
[38, 27, 43, 3, 9, 82, 10]

Divide:
[38, 27, 43, 3] | [9, 82, 10]

Divide further:
[38, 27] | [43, 3] | [9, 82] | [10]

Divide to single elements:
[38] [27] | [43] [3] | [9] [82] | [10]

Merge:
[27, 38] | [3, 43] | [9, 82] | [10]

Merge:
[3, 27, 38, 43] | [9, 10, 82]

Final Merge:
[3, 9, 10, 27, 38, 43, 82]
```

### Implementation

```c
void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    int L[n1], R[n2];

    // Copy data to temp arrays
    for (int i = 0; i < n1; i++)
        L[i] = arr[left + i];
    for (int j = 0; j < n2; j++)
        R[j] = arr[mid + 1 + j];

    // Merge temp arrays back
    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j])
            arr[k++] = L[i++];
        else
            arr[k++] = R[j++];
    }

    // Copy remaining elements
    while (i < n1)
        arr[k++] = L[i++];
    while (j < n2)
        arr[k++] = R[j++];
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;

        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}
```

**Complexity:** Time: O(n log n) all cases, Space: O(n), **Stable**

## 5. Quick Sort

Divide and conquer: pick pivot, partition around pivot.

```
[10, 80, 30, 90, 40, 50, 70] (pivot = 70)

Partition: elements < 70 | 70 | elements > 70
[10, 30, 40, 50] | 70 | [80, 90]

Recursively sort left and right partitions
[10, 30, 40, 50, 70, 80, 90]
```

### Partition Step Trace

```
Array: [10, 80, 30, 90, 40, 50, 70], pivot = 70

i = -1, j starts at 0

j=0: arr[0]=10 < 70, i=0, swap arr[0] with arr[0]
     [10, 80, 30, 90, 40, 50, 70]

j=1: arr[1]=80 > 70, no swap

j=2: arr[2]=30 < 70, i=1, swap arr[1] with arr[2]
     [10, 30, 80, 90, 40, 50, 70]

j=3: arr[3]=90 > 70, no swap

j=4: arr[4]=40 < 70, i=2, swap arr[2] with arr[4]
     [10, 30, 40, 90, 80, 50, 70]

j=5: arr[5]=50 < 70, i=3, swap arr[3] with arr[5]
     [10, 30, 40, 50, 80, 90, 70]

Finally, swap arr[i+1] with pivot
     [10, 30, 40, 50, 70, 90, 80]

Pivot 70 is at index 4 (correct position)
```

### Implementation

```c
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            // Swap arr[i] and arr[j]
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    // Place pivot at correct position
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

**Complexity:** Time: O(n log n) average, O(n^2) worst, Space: O(log n), **Not Stable**

## Python Implementation

```python
def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr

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

def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1

    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

# Built-in sorting
arr = [64, 34, 25, 12, 22, 11, 90]
arr.sort()  # In-place, Timsort - O(n log n)
sorted_arr = sorted(arr)  # Returns new list
```

## Comparison of Basic Sorting Algorithms

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble Sort | O(n) | O(n^2) | O(n^2) | O(1) | Yes |
| Selection Sort | O(n^2) | O(n^2) | O(n^2) | O(1) | No |
| Insertion Sort | O(n) | O(n^2) | O(n^2) | O(1) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n^2) | O(log n) | No |

## Stability in Sorting

```
Stable Sort: Equal elements maintain original order

Original: [(A,1), (B,2), (C,1), (D,2)]
Sort by second element:

Stable result:   [(A,1), (C,1), (B,2), (D,2)]
Unstable result: [(C,1), (A,1), (D,2), (B,2)] - possible
```

## When to Use Which?

| Scenario | Best Choice |
|----------|-------------|
| Small arrays (n < 50) | Insertion Sort |
| Nearly sorted | Insertion Sort |
| Memory constrained | Quick Sort / Heap Sort |
| Stability required | Merge Sort |
| Average performance | Quick Sort |
| Guaranteed O(n log n) | Merge Sort / Heap Sort |
| Linked lists | Merge Sort |

## Important Points

> **Quick sort is fastest on average but has O(n^2) worst case**

> **Merge sort guarantees O(n log n) but needs O(n) extra space**

> **Insertion sort is best for nearly sorted or small arrays**

> **Lower bound for comparison-based sorting is O(n log n)**

## Previous Year Questions

> **UGC-NET June 2023**: Which sorting algorithm has best case O(n)?
>
> **Solution**: **Bubble Sort** (with optimization) and **Insertion Sort**

> **UGC-NET Dec 2022**: Worst case time complexity of Quick Sort is:
>
> **Solution**: **O(n^2)** (when already sorted and pivot is first/last)

> **UGC-NET June 2022**: Which sorting algorithm is stable?
>
> **Solution**: **Merge Sort, Insertion Sort, Bubble Sort**

> **UGC-NET Dec 2021**: In merge sort, the recurrence relation is:
>
> **Solution**: **T(n) = 2T(n/2) + O(n)**, which gives O(n log n)

---

*Add your own notes below:*
