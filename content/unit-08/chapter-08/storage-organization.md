---
title: Storage Organization
lastUpdated: 2024-02-10
---

# Storage Organization

## Introduction

**Storage organization** refers to how a compiler manages memory during program execution. Understanding memory layout is essential for implementing variables, procedures, and dynamic data structures efficiently.

## Runtime Memory Layout

A typical program's memory is divided into distinct regions:

```
+---------------------------+  High Address
|                           |
|         Stack             |  <- Function calls, local variables
|            |              |
|            v              |
|                           |
|         (Free)            |
|                           |
|            ^              |
|            |              |
|         Heap              |  <- Dynamic allocation (malloc, new)
|                           |
+---------------------------+
|                           |
|    Static/Global Data     |  <- Global variables, constants
|                           |
+---------------------------+
|                           |
|         Code              |  <- Program instructions
|                           |
+---------------------------+  Low Address
```

## Memory Regions

### 1. Code Area (Text Segment)

Contains the compiled **machine instructions**.

```
Properties:
- Fixed size (determined at compile time)
- Read-only (prevents accidental modification)
- Shared among multiple processes (same program)
- Loaded once at program start

Contents:
- Machine code instructions
- Jump targets
- Inline constants in some architectures
```

### 2. Static/Global Data Area

Contains **global variables** and **static variables**.

```
Properties:
- Fixed size (determined at compile time)
- Exists for entire program lifetime
- Read-write (for variables)
- Read-only subsection for constants

Contents:
- Global variables
- Static variables (retain value between function calls)
- String literals
- Numeric constants
```

### 3. Stack

Contains **activation records** for function calls.

```
Properties:
- LIFO (Last In, First Out) structure
- Grows downward (toward lower addresses)
- Automatically managed by compiler
- Fixed maximum size (stack overflow if exceeded)

Contents:
- Local variables
- Function parameters
- Return addresses
- Saved registers
- Temporary values
```

### 4. Heap

Contains **dynamically allocated** memory.

```
Properties:
- Grows upward (toward higher addresses)
- Manually managed (malloc/free, new/delete)
- Variable size
- Fragmentation possible

Contents:
- Objects created with new/malloc
- Dynamic arrays
- Data structures (linked lists, trees)
```

## Detailed Memory Map

```
+----------------------------------+  0xFFFFFFFF (High)
|     Kernel Space                 |
+----------------------------------+
|                                  |
|     Stack                        |
|     +------------------------+   |
|     | main's activation      |   |
|     +------------------------+   |
|     | func1's activation     |   |
|     +------------------------+   |
|     | func2's activation     |   | <- Stack Pointer (SP)
|     +------------------------+   |
|            |                     |
|            v (grows down)        |
|                                  |
|        Unused Space              |
|                                  |
|            ^ (grows up)          |
|            |                     |
|     +------------------------+   |
|     |  dynamically allocated |   |
|     +------------------------+   |
|     Heap                         |
|                                  |
+----------------------------------+
|     BSS (uninitialized data)     |
+----------------------------------+
|     Data (initialized globals)   |
+----------------------------------+
|     Text (Code)                  |
+----------------------------------+  0x00000000 (Low)
```

## Static vs Dynamic Storage

### Static Storage Allocation

Memory allocated at **compile time**.

```
Characteristics:
- Size known before execution
- Location fixed throughout program
- Efficient access (direct addressing)
- Limited flexibility

Used for:
- Global variables
- Static local variables
- Constants
- Fixed-size arrays

Example:
    int globalArray[100];     // Static allocation
    static int counter = 0;   // Static local variable
```

### Stack-Based Storage Allocation

Memory allocated/deallocated with **function calls**.

```
Characteristics:
- LIFO allocation/deallocation
- Automatic management
- Efficient (just adjust stack pointer)
- Size must be known at function entry

Used for:
- Local variables
- Function parameters
- Return addresses
- Temporary computations

Example:
    void foo() {
        int localVar;         // Stack allocation
        int localArray[10];   // Stack array
    }  // localVar and localArray deallocated on return
```

### Heap-Based Storage Allocation

Memory allocated/deallocated **on demand**.

```
Characteristics:
- Dynamic size and lifetime
- Manual management (or garbage collection)
- More overhead (allocation/deallocation)
- Fragmentation possible

Used for:
- Objects with unknown lifetime
- Data structures that grow/shrink
- Large allocations
- Objects shared across functions

Example:
    int* ptr = (int*)malloc(100 * sizeof(int));  // Heap allocation
    // ... use ptr ...
    free(ptr);  // Manual deallocation
```

## Stack Organization

### Stack Frame (Activation Record)

Each function call creates a **stack frame**:

```
Stack growth direction: HIGH -> LOW

+---------------------------+ <- Previous Frame Pointer
|    Return Address         |
+---------------------------+
|    Previous Frame Pointer |
+---------------------------+
|    Saved Registers        |
+---------------------------+
|    Local Variables        |
+---------------------------+
|    Temporary Values       |
+---------------------------+ <- Current Stack Pointer
```

### Stack Operations

```
Function Call (push frame):
1. Push arguments
2. Push return address
3. Jump to function
4. Push old frame pointer
5. Set new frame pointer = stack pointer
6. Allocate space for locals (decrement SP)

Function Return (pop frame):
1. Copy return value to designated location
2. Restore stack pointer = frame pointer
3. Pop old frame pointer
4. Pop return address and jump to it
```

### Example Stack Growth

```
For code:
    main() {
        int a = 1;
        foo(a);
    }
    foo(int x) {
        int b = 2;
        bar(x, b);
    }
    bar(int p, int q) {
        int c = 3;
    }

Stack during bar execution:

High Address
+---------------------------+
| main's frame              |
| - a = 1                   |
+---------------------------+
| return addr to main       |
| saved FP                  |
| foo's frame               |
| - x = 1                   |
| - b = 2                   |
+---------------------------+
| return addr to foo        |
| saved FP                  |
| bar's frame               |
| - p = 1                   |
| - q = 2                   |
| - c = 3                   |
+---------------------------+ <- Current SP
Low Address
```

## Heap Organization

### Heap Management

```
Free List Approach:
- Maintain list of free memory blocks
- Allocate from free list
- Return freed blocks to list

+--------+    +--------+    +--------+
| Free   |--->| Free   |--->| Free   |---> NULL
| 100B   |    | 500B   |    | 200B   |
+--------+    +--------+    +--------+
```

### Allocation Strategies

```
1. First Fit:
   - Use first block that's large enough
   - Fast but may cause fragmentation

2. Best Fit:
   - Use smallest block that fits
   - Minimizes waste, but slower

3. Worst Fit:
   - Use largest block
   - Leaves larger remaining fragment

4. Buddy System:
   - Allocate power-of-2 sized blocks
   - Fast coalescing
```

### Fragmentation

```
External Fragmentation:
- Total free space sufficient
- But no single block large enough

| Used | Free | Used | Free | Used | Free |
   50     30     50     40     50     30
Total free = 100, but can't allocate 50 contiguously

Internal Fragmentation:
- Allocated block larger than requested
- Wasted space within block

Request: 30 bytes, Allocated block: 32 bytes
Internal fragmentation: 2 bytes
```

## Garbage Collection

Automatic memory management for heap:

### Reference Counting

```
Each object has a count of references to it.

Object Creation: count = 1
Assignment (p = q): p's old target count--; q's target count++
When count = 0: deallocate object

Problem: Circular references
    A -> B -> A  (both have count = 1, never freed)
```

### Mark and Sweep

```
Phase 1 (Mark):
- Start from roots (stack, globals)
- Mark all reachable objects

Phase 2 (Sweep):
- Scan entire heap
- Free unmarked objects
- Unmark marked objects

Advantage: Handles circular references
Disadvantage: Pauses program during collection
```

### Generational Collection

```
Observation: Most objects die young

Divide heap into generations:
- Young generation: frequently collected
- Old generation: rarely collected

Objects that survive collections are promoted to older generation.
```

## Data Layout

### Alignment

```
Data must be aligned to memory boundaries for efficient access.

Type        Size    Alignment
char        1       1
short       2       2
int         4       4
double      8       8
pointer     4/8     4/8

Example struct:
struct Example {
    char a;     // offset 0
    // 3 bytes padding
    int b;      // offset 4 (aligned to 4)
    char c;     // offset 8
    // 7 bytes padding
    double d;   // offset 16 (aligned to 8)
};
Total size: 24 bytes (not 14!)
```

### Array Layout

```
1D Array:
int A[5]: A[i] is at address base + i * sizeof(int)

A[0]  A[1]  A[2]  A[3]  A[4]
+----+----+----+----+----+
|    |    |    |    |    |
+----+----+----+----+----+
base  +4   +8   +12  +16

2D Array (Row Major - C style):
int B[3][4]:
B[i][j] is at base + (i * 4 + j) * sizeof(int)

Row 0: B[0][0] B[0][1] B[0][2] B[0][3]
Row 1: B[1][0] B[1][1] B[1][2] B[1][3]
Row 2: B[2][0] B[2][1] B[2][2] B[2][3]

2D Array (Column Major - Fortran style):
int C[3][4]:
C[i][j] is at base + (j * 3 + i) * sizeof(int)

Col 0: C[0][0] C[1][0] C[2][0]
Col 1: C[0][1] C[1][1] C[2][1]
...
```

### Record/Struct Layout

```
struct Point {
    int x;      // offset 0
    int y;      // offset 4
};

struct Rectangle {
    Point topLeft;     // offset 0 (8 bytes)
    Point bottomRight; // offset 8 (8 bytes)
};

Memory layout:
+------+------+------+------+
| x    | y    | x    | y    |
| (TL) | (TL) | (BR) | (BR) |
+------+------+------+------+
0      4      8      12
```

## Summary: Storage Types

| Storage | Lifetime | Allocation | Management |
|---------|----------|------------|------------|
| Static | Program | Compile time | Compiler |
| Stack | Function | Function call | Automatic |
| Heap | Variable | Runtime | Manual/GC |

## Exam Tips

1. **Know memory layout:** Code -> Data -> Heap (grows up) -> Stack (grows down).

2. **Stack is LIFO:** Most recent function call on top, popped on return.

3. **Heap fragmentation:** External (total free but not contiguous), Internal (waste within block).

4. **Alignment matters:** Structures may have padding for alignment.

5. **Array addressing:**
   - 1D: base + i * size
   - 2D row-major: base + (i * cols + j) * size
   - 2D col-major: base + (j * rows + i) * size

6. **Garbage collection:** Reference counting fails on cycles; mark-and-sweep handles them.

## Previous Year Questions

> **UGC-NET June 2023:** Stack memory grows in which direction?
> a) Toward higher addresses
> b) Toward lower addresses
> c) Both directions
> d) Does not grow
>
> **Solution:** **(b) Toward lower addresses** in most systems.

> **UGC-NET Dec 2022:** Which memory region is used for dynamic allocation?
> a) Stack
> b) Heap
> c) Code
> d) Static data
>
> **Solution:** **(b) Heap** - malloc/new allocate from heap.

> **GATE 2021:** If int occupies 4 bytes and array A[10][20] uses row-major order, what is the address of A[5][10] if base address is 1000?
>
> **Solution:** Address = 1000 + (5 * 20 + 10) * 4 = 1000 + 110 * 4 = **1440**

---

*Add your own notes below:*
