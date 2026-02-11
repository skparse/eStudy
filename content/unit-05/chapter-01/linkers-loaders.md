---
title: "Linkers and Loaders"
lastUpdated: "2026-02-10"
---

# Linkers and Loaders

## Introduction

After assembly or compilation, programs often consist of multiple object modules that need to be combined and loaded into memory for execution. **Linkers** and **Loaders** are system software components that perform these tasks.

```
+------------+     +------------+     +--------+     +----------+
|  Source    | --> | Assembler/ | --> | LINKER | --> |  LOADER  | --> Execution
|  Program   |     | Compiler   |     |        |     |          |
+------------+     +------------+     +--------+     +----------+
                        |                  |              |
                   Object Code      Executable      Memory Image
                    (.obj)          (.exe/.out)
```

## The Linker

### What is a Linker?

A **linker** (or link editor) is a program that combines multiple object modules into a single executable program. It resolves external references between modules and performs relocation.

```
+-------------+
| Module A    |
| (obj)       |--+
+-------------+  |
                 |     +--------+     +------------+
+-------------+  +---->|        |---->|            |
| Module B    |------->| LINKER |     | Executable |
| (obj)       |--+---->|        |---->|            |
+-------------+  |     +--------+     +------------+
                 |
+-------------+  |
| Library     |--+
| (lib)       |
+-------------+
```

### Functions of a Linker

1. **Combines Object Modules**: Merges multiple object files
2. **Resolves External References**: Links function calls across modules
3. **Performs Relocation**: Adjusts addresses for final memory locations
4. **Creates Executable**: Produces the final runnable program

### Types of Linking

#### 1. Static Linking

All library code is copied into the executable at link time.

```
Before Linking:
+-------------+  +-------------+  +-------------+
| main.obj    |  | math.obj    |  | libc.lib    |
| call printf |  | sqrt()      |  | printf()    |
| call sqrt   |  |             |  | scanf()     |
+-------------+  +-------------+  +-------------+
       |               |               |
       +-------+-------+-------+-------+
               |
               v
        +--------------+
        | program.exe  |
        | main code    |
        | sqrt code    |
        | printf code  |
        +--------------+

```

**Advantages:**
- Self-contained executable
- No runtime dependency on libraries
- Faster execution (no runtime linking)

**Disadvantages:**
- Larger executable size
- Code duplication across programs
- Updates require relinking

#### 2. Dynamic Linking

Library code is linked at runtime (load time or execution time).

```
At Load Time:
+-------------+
| program.exe |
| main code   |
| call printf |---->+  Runtime    +-------------+
| call sqrt   |---->|  Linking    | libc.dll    |
+-------------+     +------------>| printf()    |
                    |             | scanf()     |
                    |             +-------------+
                    |
                    +------------>+-------------+
                                  | math.dll    |
                                  | sqrt()      |
                                  +-------------+
```

**Advantages:**
- Smaller executables
- Shared library code (memory efficient)
- Easy updates (just replace DLL)
- Runtime flexibility

**Disadvantages:**
- Runtime overhead
- DLL dependency ("DLL Hell")
- Version compatibility issues

### Relocation

**Relocation** is the process of adjusting addresses in object code when the actual load address differs from the assumed address.

#### The Problem

```
Module A assumes start at 0000:     Module B assumes start at 0000:
+------------------------+          +------------------------+
| 0000: MOV AX, [0050]   |          | 0000: ADD BX, [0030]   |
| 0003: CALL 0020        |          | 0003: JMP 0010         |
| ...                    |          | ...                    |
| 0020: PROCEDURE        |          | 0010: LOOP_START       |
| 0050: DATA             |          | 0030: DATA             |
+------------------------+          +------------------------+
```

When combined, Module B cannot start at 0000!

#### The Solution

```
After Relocation (Module B starts at 0100):
+------------------------+
| Module A (0000-00FF)   |
| 0000: MOV AX, [0050]   | (unchanged)
| 0003: CALL 0020        | (unchanged)
| ...                    |
| 0020: PROCEDURE        |
| 0050: DATA             |
+------------------------+
| Module B (0100-01FF)   |
| 0100: ADD BX, [0130]   | (0030 + 0100 = 0130)
| 0103: JMP 0110         | (0010 + 0100 = 0110)
| ...                    |
| 0110: LOOP_START       |
| 0130: DATA             |
+------------------------+
```

### Relocation Records

Object files contain relocation information:

```
+---------------------------+
| Relocation Record         |
+---------------------------+
| Address: 0001             | <- Location to modify
| Type: ABSOLUTE            | <- Relocation type
| Symbol: DATA              | <- Reference symbol
+---------------------------+
```

### External References and Symbol Resolution

```
Module A:                           Module B:
+---------------------------+       +---------------------------+
| EXTERN sqrt               |       | PUBLIC sqrt               |
| ...                       |       | ...                       |
| CALL sqrt  ; external ref |       | sqrt: PROC                |
| ...                       |       |   ...                     |
+---------------------------+       | sqrt: ENDP                |
                                    +---------------------------+

Symbol Table (Linker):
+---------+--------+-----------+
| Symbol  | Module | Address   |
+---------+--------+-----------+
| sqrt    | B      | 0200      |
| main    | A      | 0000      |
+---------+--------+-----------+
```

### Linking Process Steps

```
Step 1: Read all object modules
        +-------+  +-------+  +-------+
        | Obj 1 |  | Obj 2 |  | Obj 3 |
        +-------+  +-------+  +-------+
             \         |         /
              \        |        /
               v       v       v
Step 2: Build Global Symbol Table
        +-----------------------+
        | Global Symbol Table   |
        | (all PUBLIC symbols)  |
        +-----------------------+

Step 3: Determine memory layout
        +-------------------+
        | Module 1: 0000    |
        | Module 2: 0500    |
        | Module 3: 0A00    |
        +-------------------+

Step 4: Perform relocation
        - Adjust internal addresses
        - Resolve external references

Step 5: Write executable
        +-------------------+
        | executable.exe    |
        +-------------------+
```

## The Loader

### What is a Loader?

A **loader** is a system program that loads an executable into memory and prepares it for execution.

```
+------------+     +--------+     +-------------+
| Executable | --> | LOADER | --> | Memory      |
| File       |     |        |     | (Ready to   |
| (disk)     |     |        |     |  execute)   |
+------------+     +--------+     +-------------+
```

### Functions of a Loader

1. **Allocation**: Allocates memory space for the program
2. **Loading**: Copies program from disk to memory
3. **Relocation**: Adjusts addresses if necessary
4. **Linking**: Performs dynamic linking if required

### Types of Loaders

#### 1. Absolute Loader

Loads program at fixed, predetermined addresses.

```
Object Code specifies:        Memory:
Address 1000: Code A          +----------------+
Address 2000: Code B          | 1000: Code A   |
Address 3000: Data            | 2000: Code B   |
                              | 3000: Data     |
                              +----------------+

No address modification needed!
```

**Characteristics:**
- Simple implementation
- Fast loading
- No flexibility (fixed addresses)
- Used in embedded systems

**Algorithm:**
```
1. Read Header record (get program length)
2. Read Text records
3. Move object code to specified addresses
4. Transfer control to entry point
```

#### 2. Relocating Loader

Loads program at any available memory location.

```
Object Code:                  If loaded at 5000:
+-------------------+         +-------------------+
| Base: 0000        |         | 5000: MOV AX,...  |
| Code with         |   -->   | 5003: ADD ...     |
| relocation info   |         | (all addresses    |
+-------------------+         |  adjusted by 5000)|
                              +-------------------+
```

**Types of Relocating Loaders:**

**a) Relocation Loader (Relocate at Load Time)**
```
1. Determine available memory location
2. Add relocation factor to all relocatable addresses
3. Load modified code into memory
```

**b) Bootstrap Loader**
```
Initial loader in ROM that:
1. Loads the operating system
2. Transfers control to OS
```

#### 3. Dynamic Loader (Linking Loader)

Performs linking at load time.

```
+-------------+                    +-------------+
| Program     |                    | Memory      |
| - main.obj  |   Dynamic Loader   | - main      |
| - calls to  |  --------------->  | - libc      |
|   libraries |    (links at       | - math      |
+-------------+    load time)      +-------------+
                                        ^
                                        |
                              +-------------------+
                              | Shared Libraries  |
                              | libc.dll, math.dll|
                              +-------------------+
```

### Loader Schemes Comparison

| Scheme | Relocation | Linking | Description |
|--------|------------|---------|-------------|
| Compile-and-Go | None | None | Direct execution after assembly |
| Absolute Loader | None | None | Load at fixed address |
| Relocating Loader | Load Time | Link Time | Adjust addresses when loading |
| Linking Loader | Load Time | Load Time | Link and relocate together |
| Dynamic Linking | Load/Run | Run Time | Link during execution |

## Dynamic Link Libraries (DLLs)

### Structure of Dynamic Linking

```
+----------------+
|   Executable   |
+----------------+
| Code           |
| Import Table   |---+
| - printf       |   |      +-------------+
| - sqrt         |   +----->| DLL         |
+----------------+          | Export Table|
                            | - printf    |
At Runtime:                 | - sqrt      |
                            | Code        |
Import Table                +-------------+
gets filled with
actual addresses
```

### Advantages of DLLs

1. **Memory Efficiency**
```
Without DLLs:              With DLLs:
+----------+               +----------+
| Prog A   |               | Prog A   |---+
| printf   |               +----------+   |
| scanf    |               | Prog B   |---+--->  +----------+
+----------+               +----------+   |      | libc.dll |
| Prog B   |               | Prog C   |---+      | printf   |
| printf   |               +----------+          | scanf    |
| scanf    |                                     +----------+
+----------+               (Shared single copy)
(Code duplicated)
```

2. **Easy Updates**
```
Update library:
Old version: libc.dll v1.0  -->  New version: libc.dll v2.0
All programs automatically use new version!
```

### DLL Loading Methods

#### 1. Load-Time Dynamic Linking
```c
// Program specifies DLL at compile time
// DLL loaded when program starts
#pragma comment(lib, "mylib.dll")
```

#### 2. Run-Time Dynamic Linking
```c
// Program explicitly loads DLL during execution
HMODULE lib = LoadLibrary("mylib.dll");
FARPROC func = GetProcAddress(lib, "myFunction");
func();  // Call the function
FreeLibrary(lib);
```

## Overlay Structure

When program is too large for available memory:

```
+------------------+
| Overlay Manager  |
| (Always in memory)|
+------------------+
| Root Segment     |
| (Always in memory)|
+------------------+
| Overlay Area     | <-- One overlay at a time
+------------------+

Overlay Tree:
        +------+
        | Root |
        +------+
       /   |    \
      /    |     \
   +--+ +----+ +--+
   |A | | B  | |C |  <- Level 1 (mutually exclusive)
   +--+ +----+ +--+
          |
       +-----+
       | B1  |       <- Level 2 (loaded when B is active)
       +-----+
```

## Numerical Example: Relocation

### Problem

Two modules need to be linked:

**Module A (size: 200 bytes)**
```
Address 0000: MOV AX, [0100]
Address 0003: CALL EXTERN_FUNC
Address 0100: DATA
```

**Module B (size: 150 bytes)**
```
Address 0000: EXTERN_FUNC: PROC
Address 0050: MOV BX, [0080]
Address 0080: DATA
```

**Calculate addresses after linking (Module A at 1000):**

### Solution

**Module A: Start at 1000**
- MOV instruction at 1000
- Data reference: 1000 + 0100 = 1100
- CALL EXTERN_FUNC: needs Module B address

**Module B: Start at 1000 + 200 = 1200**
- EXTERN_FUNC at 1200
- MOV instruction at 1200 + 0050 = 1250
- Data reference: 1200 + 0080 = 1280

**Final Layout:**
```
+----------------------------------+
| 1000: MOV AX, [1100]             | Module A
| 1003: CALL 1200                  |
| ...                              |
| 1100: DATA                       |
+----------------------------------+
| 1200: EXTERN_FUNC: PROC          | Module B
| ...                              |
| 1250: MOV BX, [1280]             |
| 1280: DATA                       |
+----------------------------------+
```

## Summary Diagram

```
Source Files
    |
    v
+-------------+
| Compiler/   |
| Assembler   |
+-------------+
    |
    v
Object Files (.obj)
    |
    v
+-------------+     +-------------+
|   LINKER    |<----|  Libraries  |
+-------------+     +-------------+
    |
    v
Executable File
    |
    v
+-------------+
|   LOADER    |
+-------------+
    |
    v
Memory (Execution)
```

## Key Takeaways

1. **Linker** combines object modules into executable
2. **Loader** loads executable into memory for execution
3. **Static linking** includes all code in executable
4. **Dynamic linking** links libraries at runtime
5. **Relocation** adjusts addresses for actual memory location
6. **DLLs** enable code sharing and easy updates
7. **Overlays** allow large programs in limited memory
