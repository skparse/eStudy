---
title: Arrays
lastUpdated: 2024-01-15
---

# Arrays

## Definition

An **array** is a linear data structure that stores a collection of elements of the same data type in contiguous memory locations. Each element can be accessed directly using its index.

```
Memory Layout of Array arr[5]:
+-------+-------+-------+-------+-------+
|  10   |  20   |  30   |  40   |  50   |
+-------+-------+-------+-------+-------+
  [0]     [1]     [2]     [3]     [4]
 1000    1004    1008    1012    1016   (memory addresses for int)
```

## Types of Arrays

### 1. One-Dimensional Array (1D Array)

A linear list of elements accessed by a single index.

```
arr[5] = {10, 20, 30, 40, 50}

Index:    0     1     2     3     4
        +-----+-----+-----+-----+-----+
        | 10  | 20  | 30  | 40  | 50  |
        +-----+-----+-----+-----+-----+
```

### 2. Two-Dimensional Array (2D Array)

A matrix-like structure with rows and columns, accessed by two indices.

```
arr[3][4] - 3 rows, 4 columns

         Col 0   Col 1   Col 2   Col 3
       +-------+-------+-------+-------+
Row 0  |   1   |   2   |   3   |   4   |
       +-------+-------+-------+-------+
Row 1  |   5   |   6   |   7   |   8   |
       +-------+-------+-------+-------+
Row 2  |   9   |  10   |  11   |  12   |
       +-------+-------+-------+-------+
```

### 3. Multi-Dimensional Arrays

Arrays with more than two dimensions (e.g., 3D arrays for representing cubes of data).

## Memory Organization of 2D Arrays

### Row-Major Order

Elements are stored row by row in contiguous memory.

```
Logical View:          Memory Layout (Row-Major):
  0   1   2            +---+---+---+---+---+---+---+---+---+
+---+---+---+          | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| 1 | 2 | 3 | Row 0    +---+---+---+---+---+---+---+---+---+
+---+---+---+           Row 0    |  Row 1    |  Row 2
| 4 | 5 | 6 | Row 1
+---+---+---+
| 7 | 8 | 9 | Row 2
+---+---+---+
```

**Address Calculation (Row-Major):**
```
Address(A[i][j]) = Base_Address + (i * num_cols + j) * element_size
```

**Example:** For A[3][4] with Base = 1000, element_size = 4 bytes
- Address(A[1][2]) = 1000 + (1 * 4 + 2) * 4 = 1000 + 24 = **1024**

### Column-Major Order

Elements are stored column by column in contiguous memory.

```
Logical View:          Memory Layout (Column-Major):
  0   1   2            +---+---+---+---+---+---+---+---+---+
+---+---+---+          | 1 | 4 | 7 | 2 | 5 | 8 | 3 | 6 | 9 |
| 1 | 2 | 3 | Row 0    +---+---+---+---+---+---+---+---+---+
+---+---+---+           Col 0    |  Col 1    |  Col 2
| 4 | 5 | 6 | Row 1
+---+---+---+
| 7 | 8 | 9 | Row 2
+---+---+---+
```

**Address Calculation (Column-Major):**
```
Address(A[i][j]) = Base_Address + (j * num_rows + i) * element_size
```

**Example:** For A[3][4] with Base = 1000, element_size = 4 bytes
- Address(A[1][2]) = 1000 + (2 * 3 + 1) * 4 = 1000 + 28 = **1028**

## Array Operations and Complexity

| Operation | Time Complexity | Description |
|-----------|-----------------|-------------|
| Access | O(1) | Direct access by index |
| Search (unsorted) | O(n) | Linear search required |
| Search (sorted) | O(log n) | Binary search possible |
| Insert at end | O(1) | If space available |
| Insert at position | O(n) | Shift elements required |
| Delete at end | O(1) | Simple removal |
| Delete at position | O(n) | Shift elements required |

## Implementation in C

### 1D Array Operations

```c
#include <stdio.h>
#define MAX 100

int arr[MAX];
int n = 0;  // Current number of elements

// Insert at end
void insertEnd(int x) {
    if (n >= MAX) {
        printf("Array is full\n");
        return;
    }
    arr[n++] = x;
}

// Insert at specific position
void insertAt(int pos, int x) {
    if (n >= MAX || pos < 0 || pos > n) {
        printf("Invalid operation\n");
        return;
    }
    // Shift elements to the right
    for (int i = n; i > pos; i--) {
        arr[i] = arr[i - 1];
    }
    arr[pos] = x;
    n++;
}

// Delete at specific position
void deleteAt(int pos) {
    if (pos < 0 || pos >= n) {
        printf("Invalid position\n");
        return;
    }
    // Shift elements to the left
    for (int i = pos; i < n - 1; i++) {
        arr[i] = arr[i + 1];
    }
    n--;
}

// Linear search
int linearSearch(int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key)
            return i;
    }
    return -1;
}

// Display array
void display() {
    printf("Array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}
```

### 2D Array Operations

```c
#include <stdio.h>

#define ROWS 3
#define COLS 4

// Initialize 2D array
void init2DArray(int arr[ROWS][COLS]) {
    int value = 1;
    for (int i = 0; i < ROWS; i++) {
        for (int j = 0; j < COLS; j++) {
            arr[i][j] = value++;
        }
    }
}

// Display 2D array
void display2D(int arr[ROWS][COLS]) {
    for (int i = 0; i < ROWS; i++) {
        for (int j = 0; j < COLS; j++) {
            printf("%4d", arr[i][j]);
        }
        printf("\n");
    }
}

// Matrix addition
void addMatrices(int A[ROWS][COLS], int B[ROWS][COLS], int C[ROWS][COLS]) {
    for (int i = 0; i < ROWS; i++) {
        for (int j = 0; j < COLS; j++) {
            C[i][j] = A[i][j] + B[i][j];
        }
    }
}

// Matrix multiplication (A: m x n, B: n x p, C: m x p)
void multiplyMatrices(int A[][3], int B[][2], int C[][2], int m, int n, int p) {
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < p; j++) {
            C[i][j] = 0;
            for (int k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
}
```

## Python Implementation

```python
# 1D Array operations using list
class Array:
    def __init__(self, capacity=100):
        self.arr = []
        self.capacity = capacity

    def insert_end(self, x):
        if len(self.arr) >= self.capacity:
            print("Array is full")
            return
        self.arr.append(x)

    def insert_at(self, pos, x):
        if len(self.arr) >= self.capacity or pos < 0 or pos > len(self.arr):
            print("Invalid operation")
            return
        self.arr.insert(pos, x)

    def delete_at(self, pos):
        if pos < 0 or pos >= len(self.arr):
            print("Invalid position")
            return
        self.arr.pop(pos)

    def linear_search(self, key):
        for i, val in enumerate(self.arr):
            if val == key:
                return i
        return -1

    def display(self):
        print("Array:", self.arr)

# 2D Array using NumPy
import numpy as np

# Create 2D array
arr_2d = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])

# Matrix operations
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

# Addition
C = A + B

# Multiplication
D = np.dot(A, B)  # or A @ B

# Transpose
T = A.T
```

## Sparse Matrix

A **sparse matrix** is a matrix in which most elements are zero. Storing all elements wastes memory, so we use special representations.

```
Sparse Matrix (5x6):
+---+---+---+---+---+---+
| 0 | 0 | 3 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 7 | 0 |
| 0 | 5 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 9 | 0 | 0 |
+---+---+---+---+---+---+

Only 4 non-zero elements out of 30!
```

### Triplet Representation (Array of Triples)

Store only non-zero elements as (row, column, value) triples.

```
Triplet Representation:
+-----+--------+-------+
| Row | Column | Value |
+-----+--------+-------+
|  5  |    6   |   4   |  <- (rows, cols, non-zero count)
+-----+--------+-------+
|  0  |    2   |   3   |
|  2  |    4   |   7   |
|  3  |    1   |   5   |
|  4  |    3   |   9   |
+-----+--------+-------+
```

### Implementation of Sparse Matrix

```c
#include <stdio.h>

#define MAX_TERMS 100

typedef struct {
    int row;
    int col;
    int value;
} Term;

typedef struct {
    int rows;
    int cols;
    int numTerms;
    Term terms[MAX_TERMS];
} SparseMatrix;

// Create sparse matrix from 2D array
void createSparse(int A[][6], int rows, int cols, SparseMatrix *S) {
    S->rows = rows;
    S->cols = cols;
    S->numTerms = 0;

    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (A[i][j] != 0) {
                S->terms[S->numTerms].row = i;
                S->terms[S->numTerms].col = j;
                S->terms[S->numTerms].value = A[i][j];
                S->numTerms++;
            }
        }
    }
}

// Transpose sparse matrix (Fast transpose)
void transposeSparse(SparseMatrix *A, SparseMatrix *B) {
    B->rows = A->cols;
    B->cols = A->rows;
    B->numTerms = A->numTerms;

    if (A->numTerms == 0) return;

    // Count elements in each column
    int rowTerms[A->cols];
    int startingPos[A->cols];

    for (int i = 0; i < A->cols; i++)
        rowTerms[i] = 0;

    for (int i = 0; i < A->numTerms; i++)
        rowTerms[A->terms[i].col]++;

    // Calculate starting positions
    startingPos[0] = 0;
    for (int i = 1; i < A->cols; i++)
        startingPos[i] = startingPos[i-1] + rowTerms[i-1];

    // Place elements in transposed matrix
    for (int i = 0; i < A->numTerms; i++) {
        int j = startingPos[A->terms[i].col]++;
        B->terms[j].row = A->terms[i].col;
        B->terms[j].col = A->terms[i].row;
        B->terms[j].value = A->terms[i].value;
    }
}

// Display sparse matrix
void displaySparse(SparseMatrix *S) {
    printf("Rows: %d, Cols: %d, Non-zero: %d\n",
           S->rows, S->cols, S->numTerms);
    printf("Row\tCol\tValue\n");
    for (int i = 0; i < S->numTerms; i++) {
        printf("%d\t%d\t%d\n",
               S->terms[i].row,
               S->terms[i].col,
               S->terms[i].value);
    }
}
```

## Complexity Analysis

| Operation | Dense Matrix | Sparse Matrix (Triplet) |
|-----------|--------------|-------------------------|
| Space | O(m x n) | O(k) where k = non-zero elements |
| Access | O(1) | O(k) |
| Transpose | O(m x n) | O(k + n) with fast transpose |
| Addition | O(m x n) | O(k1 + k2) |

## Advantages of Arrays

1. **Random Access**: O(1) time to access any element
2. **Memory Efficiency**: No extra memory for pointers
3. **Cache Friendly**: Contiguous memory improves cache performance
4. **Simple Implementation**: Easy to understand and implement

## Disadvantages of Arrays

1. **Fixed Size**: Size must be known at compile time (static arrays)
2. **Insertion/Deletion**: O(n) time due to shifting
3. **Memory Wastage**: If array is not fully utilized
4. **Contiguous Memory**: Large arrays may fail to allocate

## Important Formulas

### 1D Array
```
Address(A[i]) = Base + i * size
```

### 2D Array (Row-Major)
```
Address(A[i][j]) = Base + (i * cols + j) * size
```

### 2D Array (Column-Major)
```
Address(A[i][j]) = Base + (j * rows + i) * size
```

### Lower Bound Not Zero
If array starts at index `lb` instead of 0:
```
Address(A[i]) = Base + (i - lb) * size
Address(A[i][j]) = Base + ((i - lb_row) * cols + (j - lb_col)) * size
```

## Previous Year Questions

> **UGC-NET June 2023**: An array A[1..5][1..4] is stored in row-major order. If the base address is 100 and each element takes 4 bytes, find the address of A[3][2].
>
> **Solution**:
> Address = 100 + ((3-1) * 4 + (2-1)) * 4
> = 100 + (8 + 1) * 4
> = 100 + 36 = **136**

> **UGC-NET Dec 2022**: In a sparse matrix representation using triplet, what is the space complexity if the matrix has m rows, n columns, and k non-zero elements?
>
> **Solution**: **O(k)** or specifically 3k + 3 storage locations (k triplets + 3 for metadata)

> **UGC-NET June 2022**: Which of the following is the correct time complexity for inserting an element at the beginning of an array of size n?
>
> **Solution**: **O(n)** - All n elements need to be shifted to the right

---

*Add your own notes below:*
