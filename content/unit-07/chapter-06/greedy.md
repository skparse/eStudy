---
title: Greedy Algorithms
lastUpdated: 2024-01-15
---

# Greedy Algorithms

## Introduction

**Greedy algorithms** make locally optimal choices at each step, hoping to find a global optimum. They don't reconsider past choices.

```
Greedy Approach:
1. Make the best choice at current moment
2. Reduce problem to a smaller subproblem
3. Repeat until solved

Note: Greedy doesn't always give optimal solution!
```

## Characteristics

1. **Greedy Choice Property**: Local optimal leads to global optimal
2. **Optimal Substructure**: Optimal solution contains optimal solutions to subproblems
3. **No Backtracking**: Once a choice is made, it's final

## Classic Greedy Problems

### 1. Activity Selection Problem

Select maximum number of non-overlapping activities.

```
Activities (sorted by finish time):
Activity:  A1   A2   A3   A4   A5   A6
Start:      1    3    0    5    8    5
Finish:     4    5    6    7    9   12

Timeline:
A1: |-------|
A2:    |-----|
A3: |--------|
A4:       |---|
A5:           |---|
A6:       |---------|

Greedy: Select activity with earliest finish time
        that doesn't conflict with already selected

Selected: A1 (finish=4), A4 (start=5), A5 (start=8)
Maximum: 3 activities
```

```c
struct Activity {
    int start;
    int finish;
};

// Activities must be sorted by finish time
void activitySelection(struct Activity activities[], int n) {
    printf("Selected activities: ");

    // First activity is always selected
    int lastFinish = activities[0].finish;
    printf("0 ");

    for (int i = 1; i < n; i++) {
        // If start time >= last finish time, select it
        if (activities[i].start >= lastFinish) {
            printf("%d ", i);
            lastFinish = activities[i].finish;
        }
    }
}
```

**Time Complexity:** O(n log n) for sorting, O(n) for selection

### 2. Fractional Knapsack Problem

Fill knapsack to maximize value (can take fractions).

```
Items:
Item:    A    B    C
Weight: 10   20   30
Value:  60  100  120
Value/Weight: 6    5    4

Knapsack capacity: 50

Greedy: Sort by value/weight ratio, take highest first

Take A completely: Weight=10, Value=60, Remaining=40
Take B completely: Weight=20, Value=100, Remaining=20
Take 2/3 of C: Weight=20, Value=80, Remaining=0

Total Value = 60 + 100 + 80 = 240
```

```c
struct Item {
    int weight;
    int value;
    double ratio;
};

int compare(const void* a, const void* b) {
    struct Item* i1 = (struct Item*)a;
    struct Item* i2 = (struct Item*)b;
    return (i2->ratio > i1->ratio) - (i2->ratio < i1->ratio);
}

double fractionalKnapsack(struct Item items[], int n, int capacity) {
    // Calculate ratios
    for (int i = 0; i < n; i++)
        items[i].ratio = (double)items[i].value / items[i].weight;

    // Sort by ratio (descending)
    qsort(items, n, sizeof(struct Item), compare);

    double totalValue = 0;
    int currentWeight = 0;

    for (int i = 0; i < n; i++) {
        if (currentWeight + items[i].weight <= capacity) {
            // Take whole item
            currentWeight += items[i].weight;
            totalValue += items[i].value;
        } else {
            // Take fraction
            int remaining = capacity - currentWeight;
            totalValue += items[i].ratio * remaining;
            break;
        }
    }

    return totalValue;
}
```

**Time Complexity:** O(n log n)

### 3. Huffman Coding

Optimal prefix-free encoding for data compression.

```
Characters: a(45), b(13), c(12), d(16), e(9), f(5)
(frequencies in parentheses)

Building Huffman Tree:
Step 1: Combine f(5) and e(9) -> 14
Step 2: Combine c(12) and b(13) -> 25
Step 3: Combine 14 and d(16) -> 30
Step 4: Combine 25 and 30 -> 55
Step 5: Combine a(45) and 55 -> 100

Huffman Tree:
           100
          /    \
        a(45)  55
              /  \
            25   30
           / \   / \
         c  b  14  d
               / \
              f   e

Codes:
a: 0
c: 100
b: 101
f: 1100
e: 1101
d: 111
```

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    char ch;
    int freq;
    struct Node *left, *right;
};

struct MinHeap {
    int size;
    int capacity;
    struct Node** arr;
};

// Heap operations (createNode, createHeap, insert, extractMin...)

struct Node* buildHuffmanTree(char chars[], int freq[], int n) {
    struct MinHeap* heap = createMinHeap(n);

    for (int i = 0; i < n; i++)
        insert(heap, createNode(chars[i], freq[i]));

    while (heap->size > 1) {
        struct Node* left = extractMin(heap);
        struct Node* right = extractMin(heap);

        struct Node* internal = createNode('$', left->freq + right->freq);
        internal->left = left;
        internal->right = right;

        insert(heap, internal);
    }

    return extractMin(heap);
}

void printCodes(struct Node* root, int arr[], int top) {
    if (root->left) {
        arr[top] = 0;
        printCodes(root->left, arr, top + 1);
    }

    if (root->right) {
        arr[top] = 1;
        printCodes(root->right, arr, top + 1);
    }

    if (!root->left && !root->right) {
        printf("%c: ", root->ch);
        for (int i = 0; i < top; i++)
            printf("%d", arr[i]);
        printf("\n");
    }
}
```

**Time Complexity:** O(n log n)

### 4. Job Sequencing with Deadlines

Maximize profit by scheduling jobs within deadlines.

```
Jobs:
Job:     J1   J2   J3   J4   J5
Profit:  20   15   10   5    1
Deadline: 2    2    1   3    3

Greedy: Sort by profit (descending), schedule if possible

J1 (profit=20, deadline=2): Slot 2 = J1
J2 (profit=15, deadline=2): Slot 1 = J2
J3 (profit=10, deadline=1): Slot 1 taken, skip
J4 (profit=5, deadline=3): Slot 3 = J4
J5 (profit=1, deadline=3): Slot 3 taken, skip

Schedule: J2, J1, J4 (slots 1, 2, 3)
Total Profit: 15 + 20 + 5 = 40
```

```c
struct Job {
    char id;
    int deadline;
    int profit;
};

int compare(const void* a, const void* b) {
    struct Job* j1 = (struct Job*)a;
    struct Job* j2 = (struct Job*)b;
    return j2->profit - j1->profit;  // Descending
}

void jobSequencing(struct Job jobs[], int n) {
    qsort(jobs, n, sizeof(struct Job), compare);

    int maxDeadline = 0;
    for (int i = 0; i < n; i++)
        if (jobs[i].deadline > maxDeadline)
            maxDeadline = jobs[i].deadline;

    int slot[maxDeadline + 1];
    for (int i = 0; i <= maxDeadline; i++)
        slot[i] = -1;

    int profit = 0;
    printf("Selected jobs: ");

    for (int i = 0; i < n; i++) {
        // Find latest available slot
        for (int j = jobs[i].deadline; j >= 1; j--) {
            if (slot[j] == -1) {
                slot[j] = i;
                profit += jobs[i].profit;
                printf("%c ", jobs[i].id);
                break;
            }
        }
    }

    printf("\nTotal profit: %d\n", profit);
}
```

**Time Complexity:** O(n^2) or O(n log n) with disjoint set

### 5. Minimum Spanning Tree

Prim's and Kruskal's algorithms are greedy.

See the MST chapter for detailed implementation.

### 6. Dijkstra's Shortest Path

Greedy algorithm for single-source shortest path.

See the Shortest Path chapter for detailed implementation.

## Python Implementation

```python
def activity_selection(activities):
    """Activities as list of (start, finish) tuples"""
    # Sort by finish time
    activities.sort(key=lambda x: x[1])

    selected = [activities[0]]
    last_finish = activities[0][1]

    for start, finish in activities[1:]:
        if start >= last_finish:
            selected.append((start, finish))
            last_finish = finish

    return selected


def fractional_knapsack(items, capacity):
    """Items as list of (weight, value) tuples"""
    # Calculate ratio and sort
    items_with_ratio = [(w, v, v/w) for w, v in items]
    items_with_ratio.sort(key=lambda x: x[2], reverse=True)

    total_value = 0
    remaining = capacity

    for weight, value, ratio in items_with_ratio:
        if remaining >= weight:
            total_value += value
            remaining -= weight
        else:
            total_value += ratio * remaining
            break

    return total_value


import heapq

def huffman_coding(freq):
    """freq is dict: {char: frequency}"""
    # Create min heap
    heap = [[f, [ch, ""]] for ch, f in freq.items()]
    heapq.heapify(heap)

    while len(heap) > 1:
        lo = heapq.heappop(heap)
        hi = heapq.heappop(heap)

        for pair in lo[1:]:
            pair[1] = '0' + pair[1]
        for pair in hi[1:]:
            pair[1] = '1' + pair[1]

        heapq.heappush(heap, [lo[0] + hi[0]] + lo[1:] + hi[1:])

    return sorted(heapq.heappop(heap)[1:], key=lambda p: (len(p[-1]), p))


def job_sequencing(jobs):
    """Jobs as list of (id, deadline, profit) tuples"""
    # Sort by profit descending
    jobs.sort(key=lambda x: x[2], reverse=True)

    max_deadline = max(j[1] for j in jobs)
    slots = [None] * (max_deadline + 1)

    total_profit = 0
    selected = []

    for job_id, deadline, profit in jobs:
        # Find latest available slot
        for slot in range(deadline, 0, -1):
            if slots[slot] is None:
                slots[slot] = job_id
                total_profit += profit
                selected.append(job_id)
                break

    return selected, total_profit


# Example usage
activities = [(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 12)]
print("Selected activities:", activity_selection(activities))

items = [(10, 60), (20, 100), (30, 120)]  # (weight, value)
print("Max value:", fractional_knapsack(items, 50))

freq = {'a': 45, 'b': 13, 'c': 12, 'd': 16, 'e': 9, 'f': 5}
print("Huffman codes:", huffman_coding(freq))
```

## Greedy vs Dynamic Programming

| Greedy | Dynamic Programming |
|--------|---------------------|
| Makes local optimal choice | Considers all possibilities |
| No backtracking | Uses previously computed results |
| Faster (usually O(n log n)) | May be slower (O(n^2), O(n^3)) |
| Doesn't always give optimal | Always gives optimal (if applicable) |
| Works for: Activity Selection, Fractional Knapsack | Works for: 0/1 Knapsack, LCS |

## When Greedy Works

1. **Greedy Choice Property**: Can make locally optimal choice
2. **Optimal Substructure**: Problem has optimal substructure
3. **Matroid Theory**: Problem has matroid structure (scheduling, MST)

## When Greedy Fails

```
0/1 Knapsack: Greedy by value/weight ratio doesn't work

Items: (weight, value)
A: (10, 60)  ratio = 6
B: (20, 100) ratio = 5
C: (30, 120) ratio = 4

Capacity: 50

Greedy: Take A (10), then can't take B fully
        Take A + part of B? NO! 0/1 knapsack!
        Greedy gives: A + B = 160 (but weight = 30)

Optimal: B + C = 220 (weight = 50)
```

## Important Points

> **Greedy = Make locally optimal choice at each step**

> **Works when problem has greedy choice property**

> **Faster than DP but doesn't always give optimal**

> **Classic problems: Activity Selection, Huffman, MST, Dijkstra**

## Previous Year Questions

> **UGC-NET June 2023**: Fractional Knapsack uses which technique?
>
> **Solution**: **Greedy** (sort by value/weight ratio)

> **UGC-NET Dec 2022**: Huffman coding is an example of:
>
> **Solution**: **Greedy Algorithm**

> **UGC-NET June 2022**: Which algorithm doesn't use greedy approach?
>
> **Solution**: **0/1 Knapsack** (uses Dynamic Programming)

> **UGC-NET Dec 2021**: In job sequencing, jobs are sorted by:
>
> **Solution**: **Profit (descending order)**

---

*Add your own notes below:*
