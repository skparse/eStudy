---
title: Heaps
lastUpdated: 2024-01-15
---

# Heaps

## Definition

A **heap** is a complete binary tree that satisfies the **heap property**:
- **Max-Heap**: Parent >= Children (root is maximum)
- **Min-Heap**: Parent <= Children (root is minimum)

```
Max-Heap:                    Min-Heap:
       90                         10
      /  \                       /  \
    80    70                   20    30
   / \    /                   / \    /
  50 60  40                  50 40  60

Parent >= Children           Parent <= Children
```

## Heap Properties

1. **Complete Binary Tree**: All levels filled except possibly last, which is filled left-to-right
2. **Height**: O(log n) for n elements
3. **Array Representation**: No pointers needed!

```
Array representation of Max-Heap:
       90
      /  \
    80    70
   / \    /
  50 60  40

Index: 0   1   2   3   4   5
Array: 90  80  70  50  60  40

For node at index i:
- Parent: (i-1)/2
- Left child: 2*i + 1
- Right child: 2*i + 2
```

## Array Index Formulas

| Relationship | Formula (0-indexed) | Formula (1-indexed) |
|--------------|---------------------|---------------------|
| Parent | (i-1)/2 | i/2 |
| Left Child | 2*i + 1 | 2*i |
| Right Child | 2*i + 2 | 2*i + 1 |
| Last non-leaf | n/2 - 1 | n/2 |

## Heap Operations

### 1. Heapify (Sink Down)

Restore heap property by moving element down.

```
Heapify at index 0 (Max-Heap):

Before:         After Heapify:
    30              90
   /  \            /  \
  90   70   =>   30    70   =>   continue...
 / \             / \
50 60           50 60

    90
   /  \
  60   70
 / \
50 30
```

```c
void heapify(int arr[], int n, int i) {
    int largest = i;        // Initialize largest as root
    int left = 2 * i + 1;   // Left child
    int right = 2 * i + 2;  // Right child

    // If left child is larger than root
    if (left < n && arr[left] > arr[largest])
        largest = left;

    // If right child is larger than largest so far
    if (right < n && arr[right] > arr[largest])
        largest = right;

    // If largest is not root
    if (largest != i) {
        swap(&arr[i], &arr[largest]);
        heapify(arr, n, largest);  // Recursively heapify affected subtree
    }
}
```

**Time Complexity:** O(log n)

### 2. Build Heap

Convert an array into a heap.

```c
void buildHeap(int arr[], int n) {
    // Start from last non-leaf node and heapify all nodes
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
}
```

**Time Complexity:** O(n) - Not O(n log n)!

### Step-by-Step Build Heap Example

```
Build Max-Heap from: [4, 10, 3, 5, 1]

Initial Array:
       4
      / \
    10   3
   / \
  5   1

Start heapify from last non-leaf (index 1):

Step 1: Heapify index 1 (value 10)
        10 > 5 and 10 > 1, no change needed

       4
      / \
    10   3
   / \
  5   1

Step 2: Heapify index 0 (value 4)
        10 > 4, swap 4 and 10

      10
      / \
     4   3
    / \
   5   1

        Continue: 5 > 4, swap 4 and 5

      10
      / \
     5   3
    / \
   4   1

Final Max-Heap: [10, 5, 3, 4, 1]
```

### 3. Insert (Bubble Up)

```c
void insert(int arr[], int* n, int key) {
    // Insert at end
    (*n)++;
    int i = *n - 1;
    arr[i] = key;

    // Fix heap property (bubble up)
    while (i != 0 && arr[(i - 1) / 2] < arr[i]) {
        swap(&arr[i], &arr[(i - 1) / 2]);
        i = (i - 1) / 2;
    }
}
```

**Time Complexity:** O(log n)

### Insert Trace Example

```
Insert 85 into Max-Heap: [90, 80, 70, 50, 60, 40]

Step 1: Add at end
       90
      /  \
    80    70
   / \    / \
  50 60  40 [85]

Step 2: Bubble up (85 > 70)
       90
      /  \
    80    85
   / \    / \
  50 60  40 70

85 < 90, stop

Final: [90, 80, 85, 50, 60, 40, 70]
```

### 4. Extract Max/Min (Delete Root)

```c
int extractMax(int arr[], int* n) {
    if (*n <= 0) return -1;
    if (*n == 1) {
        (*n)--;
        return arr[0];
    }

    // Store max value and remove it
    int root = arr[0];
    arr[0] = arr[*n - 1];  // Move last to root
    (*n)--;
    heapify(arr, *n, 0);   // Heapify from root

    return root;
}
```

**Time Complexity:** O(log n)

### Extract Max Trace Example

```
Extract Max from: [90, 80, 70, 50, 60, 40]

Step 1: Store max = 90, replace root with last element
       40
      /  \
    80    70
   / \
  50 60

Step 2: Heapify (40 < 80)
       80
      /  \
    40    70
   / \
  50 60

Step 3: Continue (40 < 60)
       80
      /  \
    60    70
   / \
  50 40

Final: [80, 60, 70, 50, 40], extracted: 90
```

## Complete Heap Implementation

```c
#include <stdio.h>
#include <stdlib.h>

#define MAX_SIZE 100

typedef struct {
    int arr[MAX_SIZE];
    int size;
} MaxHeap;

void swap(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

void heapify(MaxHeap* heap, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < heap->size && heap->arr[left] > heap->arr[largest])
        largest = left;

    if (right < heap->size && heap->arr[right] > heap->arr[largest])
        largest = right;

    if (largest != i) {
        swap(&heap->arr[i], &heap->arr[largest]);
        heapify(heap, largest);
    }
}

void insert(MaxHeap* heap, int key) {
    if (heap->size >= MAX_SIZE) {
        printf("Heap overflow\n");
        return;
    }

    // Insert at end
    heap->size++;
    int i = heap->size - 1;
    heap->arr[i] = key;

    // Bubble up
    while (i != 0 && heap->arr[(i - 1) / 2] < heap->arr[i]) {
        swap(&heap->arr[i], &heap->arr[(i - 1) / 2]);
        i = (i - 1) / 2;
    }
}

int extractMax(MaxHeap* heap) {
    if (heap->size <= 0) return -1;

    int max = heap->arr[0];
    heap->arr[0] = heap->arr[heap->size - 1];
    heap->size--;
    heapify(heap, 0);

    return max;
}

int getMax(MaxHeap* heap) {
    if (heap->size <= 0) return -1;
    return heap->arr[0];
}

void buildHeap(MaxHeap* heap) {
    for (int i = heap->size / 2 - 1; i >= 0; i--) {
        heapify(heap, i);
    }
}

void printHeap(MaxHeap* heap) {
    printf("Heap: ");
    for (int i = 0; i < heap->size; i++) {
        printf("%d ", heap->arr[i]);
    }
    printf("\n");
}
```

## Python Implementation

```python
class MaxHeap:
    def __init__(self):
        self.heap = []

    def parent(self, i):
        return (i - 1) // 2

    def left_child(self, i):
        return 2 * i + 1

    def right_child(self, i):
        return 2 * i + 2

    def swap(self, i, j):
        self.heap[i], self.heap[j] = self.heap[j], self.heap[i]

    def heapify(self, i):
        largest = i
        left = self.left_child(i)
        right = self.right_child(i)

        if left < len(self.heap) and self.heap[left] > self.heap[largest]:
            largest = left

        if right < len(self.heap) and self.heap[right] > self.heap[largest]:
            largest = right

        if largest != i:
            self.swap(i, largest)
            self.heapify(largest)

    def insert(self, key):
        self.heap.append(key)
        i = len(self.heap) - 1

        # Bubble up
        while i != 0 and self.heap[self.parent(i)] < self.heap[i]:
            self.swap(i, self.parent(i))
            i = self.parent(i)

    def extract_max(self):
        if not self.heap:
            return None

        max_val = self.heap[0]
        self.heap[0] = self.heap[-1]
        self.heap.pop()

        if self.heap:
            self.heapify(0)

        return max_val

    def get_max(self):
        return self.heap[0] if self.heap else None

    def build_heap(self, arr):
        self.heap = arr[:]
        for i in range(len(self.heap) // 2 - 1, -1, -1):
            self.heapify(i)

# Using Python's heapq (Min-Heap by default)
import heapq

min_heap = []
heapq.heappush(min_heap, 10)
heapq.heappush(min_heap, 5)
heapq.heappush(min_heap, 20)

print(heapq.heappop(min_heap))  # 5 (smallest)

# For Max-Heap with heapq, use negative values
max_heap = []
heapq.heappush(max_heap, -10)
heapq.heappush(max_heap, -5)
heapq.heappush(max_heap, -20)

print(-heapq.heappop(max_heap))  # 20 (largest)
```

## Heap Sort

Use heap property to sort an array.

```c
void heapSort(int arr[], int n) {
    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Extract elements one by one
    for (int i = n - 1; i > 0; i--) {
        swap(&arr[0], &arr[i]);  // Move max to end
        heapify(arr, i, 0);       // Heapify reduced heap
    }
}
```

**Time Complexity:** O(n log n)
**Space Complexity:** O(1) - In-place sorting

### Heap Sort Trace

```
Sort: [4, 10, 3, 5, 1]

Step 1: Build Max-Heap
[10, 5, 3, 4, 1]

Step 2: Sort
- Swap 10 and 1: [1, 5, 3, 4, | 10]
- Heapify: [5, 4, 3, 1, | 10]

- Swap 5 and 1: [1, 4, 3, | 5, 10]
- Heapify: [4, 1, 3, | 5, 10]

- Swap 4 and 3: [3, 1, | 4, 5, 10]
- Heapify: [3, 1, | 4, 5, 10]

- Swap 3 and 1: [1, | 3, 4, 5, 10]

Final: [1, 3, 4, 5, 10]
```

## Priority Queue using Heap

```c
// Priority Queue Operations
typedef struct {
    int value;
    int priority;
} Element;

// In Max-Heap based priority queue:
// - Higher priority = higher value in heap
// - Extract Max gives highest priority element
```

## Applications of Heaps

1. **Priority Queue** - Task scheduling, event-driven simulation
2. **Heap Sort** - O(n log n) in-place sorting
3. **Dijkstra's Algorithm** - Shortest path
4. **Prim's Algorithm** - Minimum spanning tree
5. **Median Finding** - Using two heaps
6. **K Largest/Smallest Elements**
7. **Merge K Sorted Arrays**

## Complexity Summary

| Operation | Time Complexity |
|-----------|-----------------|
| Insert | O(log n) |
| Extract Max/Min | O(log n) |
| Get Max/Min | O(1) |
| Build Heap | O(n) |
| Heap Sort | O(n log n) |
| Heapify | O(log n) |

**Space Complexity:** O(1) for all operations (in-place)

## Types of Heaps

| Type | Description |
|------|-------------|
| Binary Heap | Standard heap (2 children) |
| Binomial Heap | Collection of binomial trees |
| Fibonacci Heap | Lazy merging, better amortized bounds |
| d-ary Heap | Each node has d children |

## Important Points

> **Heap is a complete binary tree stored in array**

> **Build Heap is O(n), not O(n log n)**

> **Heap Sort is in-place but not stable**

> **Priority Queue is commonly implemented using heap**

> **For 0-indexed array: Left = 2i+1, Right = 2i+2, Parent = (i-1)/2**

## Previous Year Questions

> **UGC-NET June 2023**: The time complexity of building a heap from n elements is:
>
> **Solution**: **O(n)** - Not O(n log n)

> **UGC-NET Dec 2022**: In a max-heap with n elements, the maximum element can be found in:
>
> **Solution**: **O(1)** - It's always at the root

> **UGC-NET June 2022**: Heap sort has time complexity:
>
> **Solution**: **O(n log n)** in all cases (best, average, worst)

> **UGC-NET Dec 2021**: In array representation of heap, if parent is at index i, left child is at:
>
> **Solution**: **2i + 1** (for 0-indexed array)

> **UGC-NET June 2021**: Which of the following is true about a binary heap?
>
> **Solution**: **It is a complete binary tree**

---

*Add your own notes below:*
