---
title: Pointers in C
lastUpdated: 2024-02-10
---

# Pointers in C

**Pointers** are variables that store memory addresses. They are one of C's most powerful features, enabling dynamic memory allocation, efficient array handling, and complex data structures.

---

## Understanding Memory and Addresses

```
MEMORY LAYOUT
==============

Memory Address    Content
+---------+      +-------+
| 1000    |  --> |  10   |  int x = 10;
+---------+      +-------+
| 1004    |  --> |  20   |  int y = 20;
+---------+      +-------+
| 1008    |  --> | 1000  |  int *ptr = &x;  (ptr holds address of x)
+---------+      +-------+

ptr -------> x
(1008)       (1000)
[1000]  ---> [10]
```

---

## 1. Pointer Declaration and Initialization

```c
// Declaration syntax: data_type *pointer_name;
int *ptr;       // Pointer to integer
float *fptr;    // Pointer to float
char *cptr;     // Pointer to character
void *vptr;     // Generic pointer (can point to any type)

// Initialization
int x = 10;
int *ptr = &x;  // ptr stores address of x

// Accessing value (dereferencing)
printf("Address: %p\n", ptr);   // Prints address (e.g., 0x7ffd...)
printf("Value: %d\n", *ptr);    // Prints 10 (value at that address)

// Modifying value through pointer
*ptr = 20;      // x is now 20
```

```
POINTER OPERATIONS
===================

int x = 10;
int *p = &x;

Variable x:
+--------+
|   10   |  Address: 1000
+--------+

Pointer p:
+--------+
|  1000  |  Address: 2000
+--------+

&x  -->  1000  (address of x)
*p  -->  10    (value at address stored in p)
&p  -->  2000  (address of pointer p itself)
p   -->  1000  (value of p, which is address of x)
```

---

## 2. Pointer Arithmetic

```
POINTER ARITHMETIC RULES
=========================

ptr + n  -->  ptr + (n * sizeof(*ptr))
ptr - n  -->  ptr - (n * sizeof(*ptr))

For int *ptr (assuming sizeof(int) = 4):
ptr + 1 moves forward by 4 bytes
ptr - 1 moves backward by 4 bytes


    Memory:
    +----+----+----+----+----+
    | 10 | 20 | 30 | 40 | 50 |
    +----+----+----+----+----+
    1000 1004 1008 1012 1016

    int *ptr = &arr[0];  // ptr = 1000

    ptr + 0  --> address 1000, value 10
    ptr + 1  --> address 1004, value 20
    ptr + 2  --> address 1008, value 30
```

```c
#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr;

    // Pointer arithmetic
    printf("ptr = %p, *ptr = %d\n", ptr, *ptr);         // 10
    printf("ptr+1 = %p, *(ptr+1) = %d\n", ptr+1, *(ptr+1));  // 20
    printf("ptr+2 = %p, *(ptr+2) = %d\n", ptr+2, *(ptr+2));  // 30

    // Increment pointer
    ptr++;
    printf("After ptr++: *ptr = %d\n", *ptr);  // 20

    // Pointer subtraction
    int *start = arr;
    int *end = &arr[4];
    printf("Elements between: %ld\n", end - start);  // 4

    return 0;
}
```

### Valid Pointer Operations

| Operation | Valid? | Description |
|-----------|--------|-------------|
| ptr + n | Yes | Move n elements forward |
| ptr - n | Yes | Move n elements backward |
| ptr++ | Yes | Move to next element |
| ptr-- | Yes | Move to previous element |
| ptr1 - ptr2 | Yes | Number of elements between |
| ptr1 + ptr2 | No | Adding pointers is undefined |
| ptr * n | No | Cannot multiply pointer |
| ptr / n | No | Cannot divide pointer |

---

## 3. Pointers and Arrays

```
ARRAY-POINTER RELATIONSHIP
===========================

int arr[5] = {10, 20, 30, 40, 50};

arr is equivalent to &arr[0]
arr[i] is equivalent to *(arr + i)
&arr[i] is equivalent to (arr + i)


    arr       arr+1     arr+2     arr+3     arr+4
     |         |         |         |         |
     v         v         v         v         v
    +----+----+----+----+----+
    | 10 | 20 | 30 | 40 | 50 |
    +----+----+----+----+----+
    [0]  [1]  [2]  [3]  [4]
```

```c
#include <stdio.h>

int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    int *ptr = arr;

    // Different ways to access array elements
    for (int i = 0; i < 5; i++) {
        printf("arr[%d] = %d\n", i, arr[i]);       // Array indexing
        printf("*(arr+%d) = %d\n", i, *(arr+i));   // Pointer arithmetic
        printf("ptr[%d] = %d\n", i, ptr[i]);      // Pointer as array
        printf("*(ptr+%d) = %d\n", i, *(ptr+i));  // Pointer arithmetic
        printf("---\n");
    }

    return 0;
}
```

### Array Name vs Pointer

```c
int arr[5];
int *ptr;

// Differences:
sizeof(arr);    // Total array size (20 bytes if int is 4 bytes)
sizeof(ptr);    // Size of pointer (4 or 8 bytes)

arr++;          // ERROR: array name is not modifiable
ptr++;          // OK: pointer can be modified

arr = ptr;      // ERROR: cannot reassign array
ptr = arr;      // OK: pointer can point to array
```

---

## 4. Pointer to Pointer (Double Pointer)

```
DOUBLE POINTER
===============

int x = 10;
int *ptr = &x;
int **pptr = &ptr;

    pptr          ptr           x
+--------+   +--------+   +--------+
|  2000  |-->|  1000  |-->|   10   |
+--------+   +--------+   +--------+
 (3000)       (2000)       (1000)

*pptr   = ptr    = 1000  (address of x)
**pptr  = *ptr   = 10    (value of x)
```

```c
#include <stdio.h>

int main() {
    int x = 10;
    int *ptr = &x;
    int **pptr = &ptr;

    printf("x = %d\n", x);           // 10
    printf("*ptr = %d\n", *ptr);     // 10
    printf("**pptr = %d\n", **pptr); // 10

    printf("\n&x = %p\n", &x);        // Address of x
    printf("ptr = %p\n", ptr);        // Same as &x
    printf("*pptr = %p\n", *pptr);    // Same as ptr

    printf("\n&ptr = %p\n", &ptr);    // Address of ptr
    printf("pptr = %p\n", pptr);      // Same as &ptr

    // Modify x through double pointer
    **pptr = 100;
    printf("\nAfter **pptr = 100: x = %d\n", x);  // 100

    return 0;
}
```

---

## 5. Pointers and Functions

### Pass by Reference

```c
#include <stdio.h>

// Pass by value (doesn't modify original)
void swapByValue(int a, int b) {
    int temp = a;
    a = b;
    b = temp;
}

// Pass by reference (modifies original)
void swapByReference(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 20;

    printf("Before: x=%d, y=%d\n", x, y);

    swapByValue(x, y);
    printf("After swapByValue: x=%d, y=%d\n", x, y);  // No change

    swapByReference(&x, &y);
    printf("After swapByReference: x=%d, y=%d\n", x, y);  // Swapped

    return 0;
}
```

### Function Returning Pointer

```c
#include <stdio.h>

// Return pointer to static variable (OK)
int* getStaticPointer() {
    static int x = 100;
    return &x;
}

// Return pointer to local variable (DANGEROUS - undefined behavior)
int* getDanglingPointer() {
    int x = 100;
    return &x;  // WARNING: returning address of local variable
}

int main() {
    int *p1 = getStaticPointer();
    printf("*p1 = %d\n", *p1);  // 100 (safe)

    // int *p2 = getDanglingPointer();
    // printf("*p2 = %d\n", *p2);  // Undefined behavior!

    return 0;
}
```

### Function Pointers

```c
#include <stdio.h>

// Function pointer declaration
int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }
int multiply(int a, int b) { return a * b; }

int main() {
    // Declare function pointer
    int (*operation)(int, int);

    // Assign and call
    operation = add;
    printf("add(5, 3) = %d\n", operation(5, 3));      // 8

    operation = subtract;
    printf("subtract(5, 3) = %d\n", operation(5, 3)); // 2

    operation = multiply;
    printf("multiply(5, 3) = %d\n", operation(5, 3)); // 15

    // Array of function pointers
    int (*ops[])(int, int) = {add, subtract, multiply};
    printf("ops[0](10, 5) = %d\n", ops[0](10, 5));    // 15

    return 0;
}
```

---

## 6. Dynamic Memory Allocation

```
MEMORY LAYOUT OF A PROGRAM
===========================

High Address
+------------------+
|      Stack       |  Local variables, function calls
+------------------+  (grows downward)
|        |         |
|        v         |
|                  |
|        ^         |
|        |         |
+------------------+  (grows upward)
|       Heap       |  Dynamic memory (malloc, calloc)
+------------------+
|       BSS        |  Uninitialized global/static variables
+------------------+
|       Data       |  Initialized global/static variables
+------------------+
|       Text       |  Program code
+------------------+
Low Address
```

### Memory Allocation Functions

| Function | Purpose | Initialization |
|----------|---------|----------------|
| malloc(size) | Allocate size bytes | Not initialized (garbage) |
| calloc(n, size) | Allocate n*size bytes | Initialized to zero |
| realloc(ptr, size) | Resize allocated memory | Preserves existing data |
| free(ptr) | Deallocate memory | - |

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    // malloc - memory allocation
    int *arr1 = (int*)malloc(5 * sizeof(int));
    if (arr1 == NULL) {
        printf("Memory allocation failed!\n");
        return 1;
    }

    // Initialize manually (malloc doesn't initialize)
    for (int i = 0; i < 5; i++) {
        arr1[i] = i * 10;
    }

    // calloc - contiguous allocation (initialized to 0)
    int *arr2 = (int*)calloc(5, sizeof(int));

    // realloc - resize
    arr1 = (int*)realloc(arr1, 10 * sizeof(int));

    // Always free when done
    free(arr1);
    free(arr2);
    arr1 = NULL;  // Good practice: set to NULL after free
    arr2 = NULL;

    return 0;
}
```

### Dynamic 2D Array

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int rows = 3, cols = 4;

    // Method 1: Array of pointers
    int **matrix = (int**)malloc(rows * sizeof(int*));
    for (int i = 0; i < rows; i++) {
        matrix[i] = (int*)malloc(cols * sizeof(int));
    }

    // Initialize
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            matrix[i][j] = i * cols + j;
        }
    }

    // Print
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            printf("%3d ", matrix[i][j]);
        }
        printf("\n");
    }

    // Free (reverse order of allocation)
    for (int i = 0; i < rows; i++) {
        free(matrix[i]);
    }
    free(matrix);

    return 0;
}
```

---

## 7. Common Pointer Pitfalls

```
POINTER PITFALLS
=================

1. UNINITIALIZED POINTER (Wild Pointer)
   int *ptr;
   *ptr = 10;  // ERROR: ptr points to random address

2. NULL POINTER DEREFERENCE
   int *ptr = NULL;
   *ptr = 10;  // ERROR: segmentation fault

3. DANGLING POINTER
   int *ptr = malloc(sizeof(int));
   free(ptr);
   *ptr = 10;  // ERROR: memory already freed

4. MEMORY LEAK
   int *ptr = malloc(sizeof(int));
   ptr = malloc(sizeof(int));  // First allocation is lost!

5. BUFFER OVERFLOW
   int arr[5];
   int *ptr = arr;
   *(ptr + 10) = 100;  // Writing beyond array bounds
```

---

## 8. Const and Pointers

```c
int x = 10, y = 20;

// 1. Pointer to constant (data is constant)
const int *ptr1 = &x;
// *ptr1 = 30;    // ERROR: cannot modify value
ptr1 = &y;       // OK: can change where pointer points

// 2. Constant pointer (pointer is constant)
int * const ptr2 = &x;
*ptr2 = 30;      // OK: can modify value
// ptr2 = &y;    // ERROR: cannot change where pointer points

// 3. Constant pointer to constant (both constant)
const int * const ptr3 = &x;
// *ptr3 = 30;   // ERROR
// ptr3 = &y;    // ERROR

// Read right to left:
// const int *ptr     = "ptr is a pointer to int that is const"
// int * const ptr    = "ptr is a const pointer to int"
// const int * const  = "ptr is a const pointer to int that is const"
```

---

## 9. Void Pointers

```c
#include <stdio.h>

int main() {
    int i = 10;
    float f = 3.14;
    char c = 'A';

    void *ptr;  // Generic pointer

    // Can point to any type
    ptr = &i;
    printf("Integer: %d\n", *(int*)ptr);

    ptr = &f;
    printf("Float: %f\n", *(float*)ptr);

    ptr = &c;
    printf("Char: %c\n", *(char*)ptr);

    // Cannot dereference without casting
    // *ptr = 100;  // ERROR
    *(int*)ptr = 100;  // OK (but careful with types)

    // Cannot do pointer arithmetic
    // ptr++;  // ERROR

    return 0;
}
```

---

## Quick Reference Table

| Expression | Meaning |
|------------|---------|
| int *ptr | Declare pointer to int |
| &x | Address of x |
| *ptr | Value at address in ptr |
| ptr + n | Address n elements forward |
| ptr - n | Address n elements backward |
| ptr++ | Move to next element |
| ptr1 - ptr2 | Number of elements between |
| int **pptr | Pointer to pointer |
| int (*fp)(int) | Function pointer |
| malloc(n) | Allocate n bytes |
| free(ptr) | Deallocate memory |

---

## Exam Tips

1. **Pointer Declaration**: Read right-to-left. `int *p` means "p is a pointer to int".

2. **& vs * Operators**:
   - & (address-of): Gets address of a variable
   - * (dereference): Gets value at an address

3. **Array-Pointer Equivalence**:
   - `arr[i]` is equivalent to `*(arr + i)`
   - `&arr[i]` is equivalent to `arr + i`

4. **Pointer Arithmetic**: Adding n to pointer moves by `n * sizeof(type)` bytes.

5. **Dynamic Memory**:
   - Always check if malloc/calloc returns NULL
   - Always free allocated memory
   - Set pointer to NULL after free

6. **Function Pointers**: Syntax is `return_type (*name)(param_types)`.

7. **Common Errors**:
   - Using uninitialized pointers (wild pointers)
   - Dereferencing NULL pointers
   - Memory leaks (forgetting to free)
   - Dangling pointers (using freed memory)

8. **sizeof with Pointers**:
   - `sizeof(arr)` gives total array size
   - `sizeof(ptr)` gives pointer size (4 or 8 bytes)

9. **Double Pointer Use Cases**:
   - Modifying pointer in a function
   - 2D dynamic arrays
   - Array of strings
