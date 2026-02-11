---
title: Parameter Passing
lastUpdated: 2024-02-10
---

# Parameter Passing

## Introduction

**Parameter passing** mechanisms define how arguments are transmitted from caller to callee during function calls. Different mechanisms have different semantics for how changes to parameters affect the original arguments.

## Terminology

```
Formal Parameters: Parameters declared in function definition
    void foo(int x, int y)  // x and y are formal parameters

Actual Parameters (Arguments): Values passed in function call
    foo(a, b)  // a and b are actual parameters/arguments

L-value: Memory location (can appear on left of assignment)
R-value: Value stored at a location (can appear on right)
```

## Parameter Passing Mechanisms

### 1. Call by Value

The **value** of the actual parameter is copied to the formal parameter.

```
Characteristics:
- Formal parameter is a COPY of actual parameter
- Changes to formal parameter do NOT affect actual
- Safe: callee cannot modify caller's variables
- May be expensive for large objects (copying)

Implementation:
- Copy value to stack/register
- Callee works with the copy
```

**Example:**
```c
void swap(int x, int y) {
    int temp = x;
    x = y;        // Changes local copy
    y = temp;     // Changes local copy
}

int main() {
    int a = 10, b = 20;
    swap(a, b);
    // a is still 10, b is still 20
    // swap only modified copies!
}
```

**Memory View:**
```
Before swap:            During swap:
main's frame:           swap's frame:
+------+               +------+
| a=10 |               | x=10 | <- copy of a
| b=20 |               | y=20 | <- copy of b
+------+               | temp |
                       +------+
                       main's frame:
                       +------+
                       | a=10 | <- unchanged
                       | b=20 | <- unchanged
                       +------+
```

### 2. Call by Reference

The **address** of the actual parameter is passed to the formal parameter.

```
Characteristics:
- Formal parameter is an ALIAS for actual parameter
- Changes to formal parameter DO affect actual
- Efficient: no copying of large objects
- Callee can modify caller's variables

Implementation:
- Pass address (pointer) to callee
- Callee dereferences to access/modify actual
```

**Example:**
```c
void swap(int &x, int &y) {  // C++ reference syntax
    int temp = x;
    x = y;        // Modifies original
    y = temp;     // Modifies original
}

int main() {
    int a = 10, b = 20;
    swap(a, b);
    // a is now 20, b is now 10
    // swap modified originals!
}
```

**Memory View:**
```
During swap:
swap's frame:              main's frame:
+----------+              +------+
| x: addr ----+           | a=20 | <--- x refers here
+----------+  |           +------+
| y: addr ----+--+        | b=10 | <--- y refers here
+----------+     |        +------+
| temp     |     |
+----------+     |
     |           |
     +-----------+
```

### 3. Call by Value-Result (Copy-Restore)

Value is copied in AND out.

```
Characteristics:
- Copy actual to formal at CALL
- Copy formal back to actual at RETURN
- Like call by reference but with separate storage
- Differences visible with aliasing

Implementation:
- Copy value to callee's frame at entry
- Copy back to caller's location at exit
```

**Example:**
```
procedure foo(value-result x: integer)
    x := x + 1
end

var a: integer := 10
foo(a)
// a is 11 (value 10 copied in, modified to 11, copied out)
```

**Difference from Call by Reference:**
```
procedure foo(value-result x, y: integer)
    x := 5
    y := 10
end

var a: integer := 0
foo(a, a)  // Both x and y refer to a

Call by Reference:
    x := 5   -> a becomes 5
    y := 10  -> a becomes 10
    Result: a = 10

Call by Value-Result:
    x gets copy of a (0), y gets copy of a (0)
    x := 5   -> x becomes 5
    y := 10  -> y becomes 10
    Copy x back -> a becomes 5
    Copy y back -> a becomes 10
    Result: a = 10 (but order may vary!)

Note: With value-result, order of copy-back matters if aliased.
```

### 4. Call by Name

The **text** of the actual parameter is substituted for the formal parameter.

```
Characteristics:
- Actual parameter is re-evaluated each time formal is used
- Like textual substitution (macro expansion)
- Can have surprising behavior
- Rarely used in modern languages (Algol 60 used it)

Implementation:
- Pass a "thunk" (closure) that evaluates the expression
- Each access to formal calls the thunk
```

**Example (Jensen's Device):**
```
procedure sum(name i, n: integer; name x: real): real
    var s: real := 0
    for i := 1 to n do
        s := s + x   // x is re-evaluated with current i
    return s
end

// Usage to sum array A[1..100]:
sum(i, 100, A[i])

// Expands to:
// for i := 1 to 100 do
//     s := s + A[i]  // Different A[i] each iteration!
```

**Call by Name Surprise:**
```
procedure swap(name x, y: integer)
    var temp: integer
    temp := x
    x := y
    y := temp
end

var i: integer := 1
var A: array[1..2] of integer := [10, 20]

swap(i, A[i])

// Textual substitution gives:
// temp := i           -> temp = 1
// i := A[i]           -> i = A[1] = 10
// A[i] := temp        -> A[10] := 1  // Wrong index!

// This doesn't work as expected!
```

### 5. Call by Need (Lazy Evaluation)

Like call by name, but result is **cached** after first evaluation.

```
Characteristics:
- Expression evaluated only when first needed
- Result memoized for subsequent uses
- Used in Haskell and lazy functional languages
- Avoids redundant computation

Example (Haskell-like):
    foo(expensive_computation())
    // expensive_computation() only runs if foo actually uses its parameter
    // And only runs ONCE even if used multiple times
```

## Comparison Table

| Mechanism | Copy Direction | Aliasing | Re-evaluation |
|-----------|---------------|----------|---------------|
| By Value | Caller->Callee | No | No |
| By Reference | None (address) | Yes | No |
| By Value-Result | Both | No | No |
| By Name | N/A (text) | Yes | Yes |
| By Need | N/A (thunk) | No | Once |

## Language Examples

```
C:
    - Always call by value
    - Simulate by reference using pointers

C++:
    - Call by value (default)
    - Call by reference (with &)

Java:
    - Primitives: call by value
    - Objects: call by value of reference (NOT call by reference!)

Pascal:
    - Call by value (default)
    - Call by reference (var parameters)

Fortran:
    - Often call by reference

Python:
    - Call by object reference (like Java)

Haskell:
    - Call by need (lazy evaluation)
```

## Java's "Call by Value of Reference"

```java
void foo(Point p) {
    p.x = 100;        // Modifies original object!
    p = new Point();  // Doesn't affect caller's reference
}

Point myPoint = new Point(10, 20);
foo(myPoint);
// myPoint.x is 100 (object modified)
// myPoint still refers to same object (reference unchanged)

This is NOT call by reference because:
- p is a COPY of the reference (not the reference itself)
- Assigning to p doesn't change caller's myPoint
```

## Implementation Details

### Call by Value Implementation

```
Caller code:
    push value_of_a      ; Copy value onto stack
    call foo
    add sp, 4            ; Pop argument

Callee code:
    ; Access parameter at [bp+8]
    ; Any modifications are to local copy
```

### Call by Reference Implementation

```
Caller code:
    lea eax, [a]         ; Load address of a
    push eax             ; Push address
    call foo
    add sp, 4

Callee code:
    mov eax, [bp+8]      ; Get address
    mov [eax], 100       ; Modify original via address
```

### Call by Name Implementation (Thunks)

```
For each call-by-name parameter, create a thunk:

thunk_for_A_i:
    ; Evaluates A[i] using current value of i
    mov eax, [i]
    mov eax, [A + eax*4]
    ret

Caller pushes address of thunk.
Callee calls thunk each time parameter is accessed.
```

## Solved Examples

### Example 1: Identify Passing Mechanism

```
procedure mystery(x: integer)
    x := x + 1
end

var a := 10
mystery(a)
print(a)

If output is 10: Call by Value
If output is 11: Call by Reference or Value-Result
```

### Example 2: Aliasing Test

```
procedure test(x, y: integer)
    x := 5
    print(y)
end

var a := 10
test(a, a)

Call by Value:     prints 10 (y is copy)
Call by Reference: prints 5  (y is alias of x, both alias a)
Call by Value-Result: prints 10 (y is separate copy)
```

### Example 3: Array Parameter

```
void foo(int arr[]) {    // C: array decays to pointer
    arr[0] = 100;        // Modifies original!
    arr = NULL;          // Doesn't affect caller's pointer
}

int main() {
    int A[5] = {1,2,3,4,5};
    foo(A);
    // A[0] is now 100
    // A still points to the array
}
```

## Exam Tips

1. **Call by Value is safest:** Cannot modify caller's variables (unless pointers passed).

2. **Call by Reference allows modification:** Changes to parameter affect original.

3. **Call by Name re-evaluates:** Actual parameter expression computed each time formal is used.

4. **Aliasing matters:** If same variable passed twice, call by reference sees both changes; value-result might not.

5. **Java confusion:** "Pass by value of reference" - reference is copied, but object can be modified.

6. **Default mechanisms:**
   - C: always by value
   - C++: by value unless & used
   - Java: by value (including object references)

## Previous Year Questions

> **UGC-NET June 2023:** In call by reference, the formal parameter is:
> a) A copy of actual parameter
> b) An alias for actual parameter
> c) Evaluated lazily
> d) None of the above
>
> **Solution:** **(b) An alias for actual parameter** - both refer to same memory location.

> **UGC-NET Dec 2022:** Call by value-result is also known as:
> a) Call by name
> b) Copy-restore
> c) Call by reference
> d) Call by need
>
> **Solution:** **(b) Copy-restore** - value copied in and out.

> **GATE 2021:** What is the output?
> ```
> void foo(int *p) { *p = 20; p = NULL; }
> int main() { int x = 10; foo(&x); printf("%d", x); }
> ```
>
> **Solution:** Output is **20**. `*p = 20` modifies x through pointer. `p = NULL` only changes local copy of pointer.

---

*Add your own notes below:*
