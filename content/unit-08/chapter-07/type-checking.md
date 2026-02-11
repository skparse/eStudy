---
title: Type Checking
lastUpdated: 2024-02-10
---

# Type Checking

## Introduction

**Type checking** is a crucial phase of semantic analysis that ensures operations in a program are applied to compatible types. It detects type errors early, improving program reliability and enabling the compiler to generate correct code.

## What is a Type System?

A **type system** is a set of rules that assigns types to program constructs and checks type consistency.

```
Type System Components:
1. Base types (int, float, char, bool)
2. Type constructors (arrays, pointers, functions, records)
3. Type equivalence rules
4. Type compatibility rules
5. Type inference rules
```

## Types of Type Checking

### 1. Static Type Checking

Types are checked at **compile time**.

```
Advantages:
- Errors caught early (before execution)
- Better performance (no runtime checks)
- Better code optimization

Languages: C, C++, Java, Pascal
```

### 2. Dynamic Type Checking

Types are checked at **runtime**.

```
Advantages:
- More flexibility
- Easier prototyping
- Duck typing possible

Languages: Python, JavaScript, Ruby
```

### 3. Strong vs Weak Typing

```
Strong Typing:
- Strict type rules
- No implicit unsafe conversions
- Examples: Java, Python, Haskell

Weak Typing:
- Flexible type rules
- Implicit conversions allowed
- Examples: C, JavaScript, PHP
```

## Type Expressions

Types are represented by **type expressions**:

### Basic Types

```
Basic type expressions:
- int
- float
- double
- char
- boolean
- void
```

### Type Constructors

```
1. Array Type:
   array(index_type, element_type)
   Example: int A[10] -> array(0..9, int)

2. Pointer Type:
   pointer(type)
   Example: int *p -> pointer(int)

3. Function Type:
   function(arg_types) -> return_type
   Example: int f(int, float) -> (int x float) -> int

4. Record/Struct Type:
   record((name1: type1), (name2: type2), ...)
   Example: struct { int x; float y; }
            -> record((x: int), (y: float))

5. Product Type:
   type1 x type2 x ... x typen
   Example: (int, float, char)
```

## Type Equivalence

### Structural Equivalence

Two types are equivalent if they have the **same structure**.

```
Algorithm (recursive):

structurallyEquivalent(s, t):
    if s and t are same basic type:
        return true
    if s = array(s1, s2) and t = array(t1, t2):
        return structurallyEquivalent(s1, t1) and
               structurallyEquivalent(s2, t2)
    if s = pointer(s1) and t = pointer(t1):
        return structurallyEquivalent(s1, t1)
    if s = s1 -> s2 and t = t1 -> t2:
        return structurallyEquivalent(s1, t1) and
               structurallyEquivalent(s2, t2)
    return false

Example:
typedef int A[10];
typedef int B[10];
A and B are structurally equivalent (both array(10, int))
```

### Name Equivalence

Two types are equivalent only if they have the **same name**.

```
Example:
typedef int A[10];
typedef int B[10];

Under name equivalence:
A and B are NOT equivalent (different names)

Under structural equivalence:
A and B ARE equivalent (same structure)
```

## Type Checking Rules

### Rules for Expressions

```
Type Checking Semantic Rules:

E -> num
    { E.type = int }

E -> num.num
    { E.type = float }

E -> id
    { E.type = lookup(id.name) }

E -> E1 + E2
    { if (E1.type == int and E2.type == int)
          E.type = int
      else if (E1.type == float or E2.type == float)
          E.type = float
      else
          error("Type error in addition") }

E -> E1 [ E2 ]
    { if (E1.type == array(s, t) and E2.type == int)
          E.type = t
      else
          error("Array indexing error") }

E -> * E1
    { if (E1.type == pointer(t))
          E.type = t
      else
          error("Dereferencing non-pointer") }
```

### Rules for Statements

```
S -> id = E
    { if (lookup(id.name) == E.type)
          S.type = void
      else if (compatible(lookup(id.name), E.type))
          S.type = void  // with coercion
      else
          error("Assignment type mismatch") }

S -> if E then S1
    { if (E.type == boolean)
          S.type = void
      else
          error("Condition must be boolean") }

S -> while E do S1
    { if (E.type == boolean)
          S.type = void
      else
          error("Condition must be boolean") }

S -> return E
    { if (E.type == currentFunction.returnType)
          S.type = void
      else
          error("Return type mismatch") }
```

### Rules for Function Calls

```
E -> id ( E1, E2, ..., En )
    { funcType = lookup(id.name)
      if funcType == (t1 x t2 x ... x tn) -> tr
         if (E1.type == t1 and E2.type == t2 and ... and En.type == tn)
             E.type = tr
         else
             error("Argument type mismatch")
      else
          error("Not a function") }
```

## Type Coercion (Implicit Conversion)

**Coercion** is automatic type conversion performed by the compiler.

```
Widening Coercions (safe):
    char -> int -> long -> float -> double

    int x = 5;
    float y = x;  // int automatically widened to float

Narrowing Coercions (may lose data):
    double -> float -> long -> int -> char

    Usually requires explicit cast in strongly typed languages.
```

### Coercion Hierarchy

```
              double
                ^
                |
              float
                ^
                |
              long
                ^
                |
              int
                ^
                |
              short
                ^
                |
              char

Arrows show automatic widening direction.
```

### Type Coercion Rules

```
E -> E1 op E2
    { if (E1.type == int and E2.type == int)
          E.type = int
      else if (E1.type == int and E2.type == float)
          E1 = coerce(E1, float)
          E.type = float
      else if (E1.type == float and E2.type == int)
          E2 = coerce(E2, float)
          E.type = float
      else if (E1.type == float and E2.type == float)
          E.type = float }
```

## Overloading

**Overloading** allows the same operator or function name to have multiple meanings based on operand types.

```
Operator Overloading:
    3 + 5       // integer addition
    3.0 + 5.0   // floating-point addition
    "ab" + "cd" // string concatenation (in some languages)

Function Overloading:
    int max(int a, int b);
    float max(float a, float b);
    // Correct version selected based on argument types
```

### Resolution of Overloaded Operators

```
Algorithm:
1. Collect all possible meanings of operator
2. For each operand combination:
   - Find matching operator signature
   - Apply coercion if needed
3. Select most specific match
4. Error if ambiguous or no match

Example:
    1 + 2.0
    Candidates: int+(int,int), float+(float,float)
    1 coerces to 1.0
    Result: float+(1.0, 2.0) = 3.0
```

## Polymorphism

### Parametric Polymorphism (Generics)

Same code works with multiple types.

```
// Generic function (templates in C++)
template<typename T>
T max(T a, T b) {
    return (a > b) ? a : b;
}

// Can be used with any comparable type:
max(3, 5);        // int version
max(3.14, 2.71);  // double version
```

### Subtype Polymorphism (Inheritance)

Objects of derived class can be used where base class is expected.

```
class Animal { void speak(); }
class Dog extends Animal { void speak() { print("Woof"); } }
class Cat extends Animal { void speak() { print("Meow"); } }

void makeSound(Animal a) {
    a.speak();  // Works with Dog, Cat, or any Animal
}
```

## Type Inference

**Type inference** automatically deduces types without explicit declarations.

```
// ML-style type inference
let x = 5           // x inferred as int
let y = x + 3.0     // Error or y inferred as float
let f = fn a => a   // f inferred as 'a -> 'a (polymorphic)
```

### Hindley-Milner Type Inference

```
Algorithm (simplified):
1. Assign type variables to expressions without explicit types
2. Generate constraints from expression structure
3. Unify constraints to find substitution
4. Apply substitution to get final types

Example:
    let f x = x + 1

    f: t1 -> t2
    x: t1
    x + 1: t2
    Constraint: t1 = int (from + 1)
    Constraint: t2 = int (from + operation)
    Result: f: int -> int
```

## Type Checking Implementation

### Symbol Table for Types

```
Symbol Table Entry:
+--------+------+-------+--------+
| Name   | Type | Scope | Offset |
+--------+------+-------+--------+
| x      | int  | local | 0      |
| arr    | [10] | local | 4      |
|        | int  |       |        |
| ptr    | *int | local | 44     |
+--------+------+-------+--------+
```

### Type Representation

```
// Internal type representation
struct Type {
    enum { BASIC, ARRAY, POINTER, FUNCTION } kind;
    union {
        BasicType basic;      // int, float, etc.
        struct {
            int size;
            Type *elemType;
        } array;
        Type *pointerTo;
        struct {
            Type *params;
            Type *returnType;
        } function;
    };
};
```

## Error Messages

Good type error messages should be:

```
1. Specific about the error:
   BAD:  "Type error"
   GOOD: "Cannot assign float to int variable 'x'"

2. Location-aware:
   "line 42, column 15: Type mismatch in assignment"

3. Suggest fixes:
   "Did you mean to cast to int? Use (int)value"

4. Show expected vs actual:
   "Expected: int, Found: float"
```

## Example: Complete Type Checking

```
Source Code:
    int x;
    float y;
    x = 5;
    y = x + 3.14;
    x = y;        // Error!

Type Checking Trace:
    Line 1: x declared as int
    Line 2: y declared as float
    Line 3: x = 5
            5 has type int
            x has type int
            int = int -> OK
    Line 4: y = x + 3.14
            x has type int
            3.14 has type float
            int + float: coerce int to float
            x + 3.14 has type float
            y has type float
            float = float -> OK
    Line 5: x = y
            y has type float
            x has type int
            float != int and no implicit narrowing
            ERROR: Cannot assign float to int

Error: Line 5: Type mismatch in assignment.
       Expected: int, Found: float
```

## Summary Table

| Concept | Description | Example |
|---------|-------------|---------|
| Static Typing | Types checked at compile time | C, Java |
| Dynamic Typing | Types checked at runtime | Python, JS |
| Type Coercion | Implicit conversion | int to float |
| Overloading | Same name, different types | + for int/float |
| Polymorphism | Code works with multiple types | Generics |
| Type Inference | Types deduced automatically | ML, Haskell |

## Exam Tips

1. **Know the difference:**
   - Static vs Dynamic typing
   - Strong vs Weak typing
   - Structural vs Name equivalence

2. **Coercion hierarchy:** Remember widening goes from smaller to larger types (char -> int -> float -> double).

3. **Type rules:** Be able to write semantic rules for type checking expressions and statements.

4. **Overloading resolution:** Most specific match wins; ambiguity is an error.

5. **Common errors:**
   - Assigning incompatible types
   - Wrong function argument types
   - Non-boolean in conditions

## Previous Year Questions

> **UGC-NET June 2023:** In static type checking, types are verified:
> a) At runtime
> b) At compile time
> c) During linking
> d) During loading
>
> **Solution:** **(b) At compile time**

> **UGC-NET Dec 2022:** Type coercion refers to:
> a) Explicit type conversion
> b) Implicit type conversion
> c) Type checking
> d) Type inference
>
> **Solution:** **(b) Implicit type conversion** - compiler automatically converts types.

> **GATE 2021:** If a language uses structural type equivalence, which are equivalent?
> typedef struct { int x; int y; } Point;
> typedef struct { int a; int b; } Coord;
>
> **Solution:** Point and Coord ARE structurally equivalent (both have two int fields).

---

*Add your own notes below:*
