---
title: Activation Records
lastUpdated: 2024-02-10
---

# Activation Records

## Introduction

An **Activation Record** (also called **Stack Frame**) is a block of memory allocated on the runtime stack for each invocation of a procedure/function. It contains all the information needed to execute a function and return to the caller.

## Activation Record Structure

```
Standard Activation Record Layout:

+----------------------------------+ <- Previous Frame
|  Actual Parameters               |    (Higher Address)
|  (Arguments passed to function)  |
+----------------------------------+
|  Return Address                  |
|  (Where to continue after return)|
+----------------------------------+
|  Control Link (Dynamic Link)     |
|  (Pointer to caller's frame)     |
+----------------------------------+
|  Access Link (Static Link)       |
|  (For nested functions)          |
+----------------------------------+
|  Saved Machine Status            |
|  (Registers, flags)              |
+----------------------------------+
|  Local Variables                 |
+----------------------------------+
|  Temporaries                     |
+----------------------------------+ <- Stack Pointer (SP)
                                        (Lower Address)
```

## Components of Activation Record

### 1. Actual Parameters (Arguments)

```
Values passed by the caller to the callee.

Example:
    foo(10, 20, 30);

Activation Record:
    +--------+
    |   30   |  <- Parameter 3
    +--------+
    |   20   |  <- Parameter 2
    +--------+
    |   10   |  <- Parameter 1
    +--------+

Note: Push order depends on calling convention.
C uses right-to-left (so parameter 1 is at known offset from FP).
```

### 2. Return Address

```
Address of instruction to execute after function returns.

Before call:
    0x1000: call foo
    0x1004: next instruction  <- Return address

Stored so the function knows where to jump after completion.
```

### 3. Control Link (Dynamic Link)

```
Pointer to the activation record of the CALLER.

Purpose:
- Restore caller's frame pointer on return
- Follow the call chain

main() calls foo() calls bar():

+--------+              +--------+              +--------+
| main's |<-------------| foo's  |<-------------| bar's  |
| frame  |   ctrl link  | frame  |   ctrl link  | frame  |
+--------+              +--------+              +--------+
```

### 4. Access Link (Static Link)

```
Pointer to activation record of LEXICALLY ENCLOSING function.

Used in languages with nested functions (Pascal, ML, Python).

procedure outer()
    var x: integer;
    procedure inner()  // inner is nested in outer
        begin
            x := 10;   // accesses outer's x via access link
        end;
    begin
        inner();
    end;

outer's frame:
+--------+
|   x    |
+--------+

inner's frame:
+--------+
|  ...   |
+--------+
| access |----> outer's frame (to find x)
| link   |
+--------+
```

### 5. Saved Machine Status

```
Registers and flags that must be preserved across call.

Typically includes:
- Callee-saved registers (rbx, rbp, r12-r15 in x86-64)
- Condition flags (if needed)
- Frame pointer

Caller-save vs Callee-save:
- Caller-save: Caller saves before call if needed
- Callee-save: Callee saves at entry, restores at exit
```

### 6. Local Variables

```
Variables declared within the function.

void foo() {
    int a;        // Local variable
    float b[10];  // Local array
    char c;
}

Activation Record:
+--------+
|   c    |  offset -44 from FP
+--------+
| b[0-9] |  offset -40 from FP (40 bytes)
+--------+
|   a    |  offset -4 from FP
+--------+
|  FP    |<- Frame Pointer
+--------+
```

### 7. Temporaries

```
Compiler-generated temporary values.

For expression: a = b + c * d

Temporaries needed:
    t1 = c * d
    t2 = b + t1
    a = t2

These t1, t2 are stored in the activation record (or registers).
```

## Frame Pointer and Stack Pointer

```
Frame Pointer (FP) / Base Pointer (BP):
- Points to fixed location in current frame
- Used to access local variables and parameters
- Stable reference during function execution

Stack Pointer (SP):
- Points to top of stack
- Changes as values are pushed/popped
- Used to allocate new frames

Typical arrangement:

Parameters:     FP + positive offset
Local vars:     FP - negative offset
Temporaries:    Below local vars (toward SP)

+------------------+
| Parameter 2      | FP + 12
+------------------+
| Parameter 1      | FP + 8
+------------------+
| Return Address   | FP + 4
+------------------+
| Old FP           | FP (Frame Pointer points here)
+------------------+
| Local var 1      | FP - 4
+------------------+
| Local var 2      | FP - 8
+------------------+
| Temporaries      | <- SP (Stack Pointer)
+------------------+
```

## Calling Sequence

### Call Sequence (Before Entering Function)

```
Steps performed by CALLER:

1. Evaluate and push arguments (right to left in C)
2. Push return address
3. Jump to function entry point

Steps performed by CALLEE:

4. Push old frame pointer
5. Set new frame pointer = stack pointer
6. Push saved registers
7. Allocate space for locals (subtract from SP)
```

### Return Sequence

```
Steps performed by CALLEE:

1. Store return value (in register or memory)
2. Restore saved registers
3. Restore stack pointer (SP = FP)
4. Pop old frame pointer
5. Return (jump to return address)

Steps performed by CALLER:

6. Pop arguments from stack (if caller's responsibility)
7. Use return value
```

### Example Assembly (x86)

```assembly
; Caller code for: result = foo(10, 20);
    push 20          ; Push second argument
    push 10          ; Push first argument
    call foo         ; Push return address and jump
    add esp, 8       ; Pop arguments (caller cleanup)
    mov [result], eax; Use return value

; Callee code for: int foo(int a, int b) { int x; ... return x; }
foo:
    push ebp         ; Save old frame pointer
    mov ebp, esp     ; Set new frame pointer
    sub esp, 4       ; Allocate space for local x

    ; Function body
    ; Access a: [ebp+8]
    ; Access b: [ebp+12]
    ; Access x: [ebp-4]

    mov eax, [ebp-4] ; Return value in eax
    mov esp, ebp     ; Deallocate locals
    pop ebp          ; Restore old frame pointer
    ret              ; Return to caller
```

## Variable Access

### Accessing Local Variables

```
Local variables at negative offsets from FP.

void foo() {
    int a;    // FP - 4
    int b;    // FP - 8
    int c;    // FP - 12
}

Access a: load [FP - 4]
Access b: load [FP - 8]
```

### Accessing Parameters

```
Parameters at positive offsets from FP.

void foo(int x, int y, int z) {
    // x at FP + 8
    // y at FP + 12
    // z at FP + 16
}

Access x: load [FP + 8]
Access y: load [FP + 12]
```

### Accessing Non-Local Variables

```
For nested functions, follow access links.

procedure outer
    var x: integer;
    procedure middle
        var y: integer;
        procedure inner
            begin
                x := y;  // Access outer's x and middle's y
            end;
        ...
    ...

From inner, to access:
- y (1 level up): follow 1 access link, then offset
- x (2 levels up): follow 2 access links, then offset

inner's frame:
+--------+
| access |---> middle's frame:
| link   |     +--------+
+--------+     | y      |
               +--------+
               | access |---> outer's frame:
               | link   |     +--------+
               +--------+     | x      |
                              +--------+
```

## Display

An alternative to access links for nested functions.

```
Display: Array of pointers to active activation records at each nesting level.

Display[0] -> global/main frame
Display[1] -> level 1 function frame
Display[2] -> level 2 function frame
...

Accessing variable at level k:
    Use Display[k] directly instead of following links

Advantage: O(1) access to any nesting level
Disadvantage: Must maintain display array on calls/returns
```

## Example: Complete Activation Record Trace

```
Code:
    int main() {
        int a = 5;
        int b = factorial(3);
        return 0;
    }

    int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n-1);
    }

Stack at deepest call (factorial(1)):

High Address
+----------------------+
| main's frame         |
| a = 5                |
| b = (not yet set)    |
+----------------------+
| return to main       |
| old FP -> main       |
| factorial(3) frame   |
| n = 3                |
+----------------------+
| return to fact(3)    |
| old FP -> fact(3)    |
| factorial(2) frame   |
| n = 2                |
+----------------------+
| return to fact(2)    |
| old FP -> fact(2)    |
| factorial(1) frame   |
| n = 1                |
+----------------------+ <- Current SP
Low Address

Returns:
factorial(1) returns 1
factorial(2) returns 2 * 1 = 2
factorial(3) returns 3 * 2 = 6
b gets value 6
```

## Activation Record Size

```
Calculating frame size:

Fixed overhead:
- Return address: 4/8 bytes
- Control link: 4/8 bytes
- Access link: 4/8 bytes (if needed)
- Saved registers: varies

Variable part:
- Parameters: sum of parameter sizes (with alignment)
- Locals: sum of local sizes (with alignment)
- Temporaries: depends on expression complexity

Example:
void foo(int a, int b) {  // 8 bytes params
    int x;                 // 4 bytes local
    double y;              // 8 bytes local
    int arr[10];           // 40 bytes local
}

Minimum frame size:
= Return addr (4) + Old FP (4) + Locals (4 + 8 + 40 + padding)
= 8 + 52 + alignment padding
```

## Exam Tips

1. **Standard layout:** Parameters -> Return addr -> Control link -> Access link -> Saved regs -> Locals -> Temps.

2. **Control link vs Access link:**
   - Control: points to CALLER (dynamic)
   - Access: points to ENCLOSING scope (static/lexical)

3. **FP usage:** Parameters at positive offsets, locals at negative offsets.

4. **Nested functions need access links** (or display) to access non-local variables.

5. **Call sequence:** Caller pushes args, callee saves FP and sets up frame.

6. **Return sequence:** Restore FP, SP, and return address before jumping back.

## Previous Year Questions

> **UGC-NET June 2023:** The control link in an activation record points to:
> a) Lexically enclosing procedure's activation
> b) Caller's activation record
> c) Return address
> d) Global data area
>
> **Solution:** **(b) Caller's activation record** - dynamic link to caller.

> **UGC-NET Dec 2022:** Access links are used to:
> a) Return to calling procedure
> b) Access non-local variables in nested procedures
> c) Allocate heap memory
> d) Store return values
>
> **Solution:** **(b) Access non-local variables** - follows lexical scope chain.

> **GATE 2020:** In a language with lexically scoped nested procedures, what is needed to access a variable declared in an enclosing scope?
>
> **Solution:** **Access link** (static link) or **Display** mechanism.

---

*Add your own notes below:*
