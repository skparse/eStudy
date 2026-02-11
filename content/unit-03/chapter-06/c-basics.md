---
title: C Basics and Tokens
lastUpdated: 2024-02-10
---

# C Basics and Tokens

The **C programming language**, developed by Dennis Ritchie at Bell Labs in 1972, is a foundational language that has influenced many modern programming languages. Understanding C's basic elements is essential for systems programming and competitive examinations.

---

## Structure of a C Program

```c
/* Documentation Section (comments) */

/* Preprocessor Directives */
#include <stdio.h>
#include <stdlib.h>

/* Global Declarations */
int globalVar = 10;

/* Function Prototypes */
int add(int a, int b);

/* Main Function */
int main() {
    // Local declarations
    int x = 5, y = 10;

    // Executable statements
    int result = add(x, y);
    printf("Sum = %d\n", result);

    return 0;
}

/* User-defined Functions */
int add(int a, int b) {
    return a + b;
}
```

```
PROGRAM STRUCTURE DIAGRAM
==========================

+---------------------------+
| Documentation Section     |  /* Comments about program */
+---------------------------+
| Preprocessor Directives   |  #include, #define
+---------------------------+
| Global Declarations       |  Variables, constants
+---------------------------+
| main() Function           |  Program entry point
+---------------------------+
| User-defined Functions    |  Other functions
+---------------------------+
```

---

## Tokens in C

A **token** is the smallest individual unit in a C program. The compiler breaks down the source code into tokens during lexical analysis.

```
C TOKENS
=========

+------------+  +------------+  +------------+
| KEYWORDS   |  | IDENTIFIERS|  | CONSTANTS  |
+------------+  +------------+  +------------+
| if, else   |  | variableName|  | 100, 3.14  |
| int, float |  | functionName|  | 'A', "hello"|
+------------+  +------------+  +------------+

+------------+  +------------+  +------------+
| STRINGS    |  | OPERATORS  |  | SPECIAL    |
+------------+  +------------+  +------------+
| "Hello"    |  | + - * / %  |  | { } ( ) ;  |
| "World"    |  | == != < >  |  | , [ ] #    |
+------------+  +------------+  +------------+
```

---

## 1. Keywords (Reserved Words)

C has 32 keywords that have predefined meanings:

| Category | Keywords |
|----------|----------|
| **Data Types** | int, float, double, char, void |
| **Type Modifiers** | short, long, signed, unsigned |
| **Storage Classes** | auto, static, extern, register |
| **Control Flow** | if, else, switch, case, default |
| **Loops** | for, while, do |
| **Jump** | break, continue, goto, return |
| **Others** | struct, union, enum, typedef, sizeof, const, volatile |

```c
// Keywords cannot be used as identifiers
int int = 5;      // ERROR: 'int' is a keyword
int integer = 5;  // OK: 'integer' is a valid identifier
```

---

## 2. Identifiers

**Identifiers** are names given to variables, functions, arrays, etc.

### Rules for Identifiers

```
IDENTIFIER RULES
=================

1. First character: letter (a-z, A-Z) or underscore (_)
2. Subsequent: letters, digits (0-9), or underscore
3. Cannot be a keyword
4. Case-sensitive (sum != Sum != SUM)
5. No limit on length (first 31 characters significant)

VALID IDENTIFIERS:
  name        _value      sum123      totalAmount
  MAX_SIZE    _123        myFunc      _

INVALID IDENTIFIERS:
  123name     (starts with digit)
  my-var      (hyphen not allowed)
  my var      (space not allowed)
  int         (keyword)
  $price      (special character)
```

---

## 3. Data Types

```
C DATA TYPE HIERARCHY
======================

Primary Types
+--------+--------+--------+--------+--------+
|  int   | float  | double |  char  |  void  |
+--------+--------+--------+--------+--------+

Derived Types
+--------+--------+--------+--------+
| Arrays |Pointers|Functions|Structures|
+--------+--------+--------+--------+

User-Defined Types
+--------+--------+--------+
| struct | union  |  enum  |
+--------+--------+--------+
```

### Primary Data Types

| Data Type | Size (typical) | Range | Format Specifier |
|-----------|---------------|-------|------------------|
| char | 1 byte | -128 to 127 | %c |
| unsigned char | 1 byte | 0 to 255 | %c |
| short | 2 bytes | -32768 to 32767 | %hd |
| int | 4 bytes | -2^31 to 2^31-1 | %d |
| unsigned int | 4 bytes | 0 to 2^32-1 | %u |
| long | 4/8 bytes | -2^31 to 2^31-1 | %ld |
| float | 4 bytes | 3.4E-38 to 3.4E+38 | %f |
| double | 8 bytes | 1.7E-308 to 1.7E+308 | %lf |
| long double | 10/16 bytes | Extended precision | %Lf |

### sizeof Operator

```c
#include <stdio.h>

int main() {
    printf("Size of char: %lu bytes\n", sizeof(char));
    printf("Size of int: %lu bytes\n", sizeof(int));
    printf("Size of float: %lu bytes\n", sizeof(float));
    printf("Size of double: %lu bytes\n", sizeof(double));
    printf("Size of pointer: %lu bytes\n", sizeof(int*));

    int arr[10];
    printf("Size of array: %lu bytes\n", sizeof(arr));
    printf("Array elements: %lu\n", sizeof(arr)/sizeof(arr[0]));

    return 0;
}
```

---

## 4. Constants (Literals)

```
TYPES OF CONSTANTS
===================

1. INTEGER CONSTANTS
   Decimal:     10, 255, -100
   Octal:       010, 0377 (prefix 0)
   Hexadecimal: 0xA, 0xFF (prefix 0x)

2. FLOATING-POINT CONSTANTS
   Standard:    3.14, -0.001
   Scientific:  3.14e2, 1.5E-3

3. CHARACTER CONSTANTS
   Regular:     'A', '0', '$'
   Escape:      '\n', '\t', '\\'

4. STRING CONSTANTS
   "Hello, World!", "C Programming"
```

### Escape Sequences

| Sequence | Meaning | ASCII Value |
|----------|---------|-------------|
| \n | Newline | 10 |
| \t | Horizontal tab | 9 |
| \r | Carriage return | 13 |
| \\ | Backslash | 92 |
| \' | Single quote | 39 |
| \" | Double quote | 34 |
| \0 | Null character | 0 |
| \a | Alert (bell) | 7 |
| \b | Backspace | 8 |

### Symbolic Constants

```c
// Using #define (Preprocessor)
#define PI 3.14159
#define MAX_SIZE 100
#define SQUARE(x) ((x) * (x))

// Using const keyword
const float pi = 3.14159;
const int maxSize = 100;

// Using enum
enum { SUNDAY = 0, MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY };
```

---

## 5. Operators

### Operator Categories

```
OPERATOR HIERARCHY
===================

Arithmetic:   +  -  *  /  %
Relational:   <  >  <=  >=  ==  !=
Logical:      &&  ||  !
Bitwise:      &  |  ^  ~  <<  >>
Assignment:   =  +=  -=  *=  /=  %=  &=  |=  ^=  <<=  >>=
Increment/Decrement:  ++  --
Conditional:  ? :
Special:      sizeof  &  *  ,  .  ->
```

### Operator Precedence (High to Low)

| Level | Operators | Associativity |
|-------|-----------|---------------|
| 1 | () [] -> . | Left to right |
| 2 | ! ~ ++ -- + - * & sizeof | Right to left |
| 3 | * / % | Left to right |
| 4 | + - | Left to right |
| 5 | << >> | Left to right |
| 6 | < <= > >= | Left to right |
| 7 | == != | Left to right |
| 8 | & | Left to right |
| 9 | ^ | Left to right |
| 10 | \| | Left to right |
| 11 | && | Left to right |
| 12 | \|\| | Left to right |
| 13 | ?: | Right to left |
| 14 | = += -= etc. | Right to left |
| 15 | , | Left to right |

### Operator Examples

```c
#include <stdio.h>

int main() {
    int a = 10, b = 3;

    // Arithmetic operators
    printf("a + b = %d\n", a + b);   // 13
    printf("a / b = %d\n", a / b);   // 3 (integer division)
    printf("a %% b = %d\n", a % b);  // 1 (modulus)

    // Relational operators
    printf("a > b: %d\n", a > b);    // 1 (true)
    printf("a == b: %d\n", a == b);  // 0 (false)

    // Logical operators
    printf("(a > 5) && (b < 5): %d\n", (a > 5) && (b < 5));  // 1
    printf("!(a > b): %d\n", !(a > b));                       // 0

    // Bitwise operators
    printf("a & b = %d\n", a & b);   // 2 (1010 & 0011 = 0010)
    printf("a | b = %d\n", a | b);   // 11 (1010 | 0011 = 1011)
    printf("a ^ b = %d\n", a ^ b);   // 9 (1010 ^ 0011 = 1001)
    printf("a << 1 = %d\n", a << 1); // 20 (left shift)
    printf("a >> 1 = %d\n", a >> 1); // 5 (right shift)

    // Conditional (ternary) operator
    int max = (a > b) ? a : b;
    printf("Max = %d\n", max);       // 10

    // Increment/Decrement
    int x = 5;
    printf("++x = %d\n", ++x);       // 6 (pre-increment)
    printf("x++ = %d\n", x++);       // 6 (post-increment, then x becomes 7)
    printf("x = %d\n", x);           // 7

    return 0;
}
```

---

## 6. Variables and Storage Classes

```
STORAGE CLASSES
================

+----------+----------+------------+------------+-----------+
| Class    | Storage  | Default    | Scope      | Lifetime  |
+----------+----------+------------+------------+-----------+
| auto     | Stack    | Garbage    | Block      | Block     |
| register | Register | Garbage    | Block      | Block     |
| static   | Data seg | 0          | Block/File | Program   |
| extern   | Data seg | 0          | Global     | Program   |
+----------+----------+------------+------------+-----------+
```

### Storage Class Examples

```c
#include <stdio.h>

int globalVar = 100;  // External linkage, static duration

void counter() {
    static int count = 0;  // Persists between calls
    count++;
    printf("Called %d times\n", count);
}

void demo() {
    auto int a = 10;       // auto is default (optional keyword)
    register int b = 20;   // Request to store in CPU register
    static int c = 30;     // Persists between function calls
    extern int globalVar;  // Reference to global variable

    printf("a=%d, b=%d, c=%d, globalVar=%d\n", a, b, c, globalVar);
}

int main() {
    counter();  // Called 1 times
    counter();  // Called 2 times
    counter();  // Called 3 times
    demo();
    return 0;
}
```

---

## 7. Type Qualifiers

```c
// const - value cannot be modified
const int MAX = 100;
// MAX = 200;  // ERROR

// volatile - may be changed by external factors
volatile int sensorValue;  // Could be modified by hardware

// const pointer vs pointer to const
int x = 10, y = 20;

const int *ptr1 = &x;      // Pointer to constant int
// *ptr1 = 30;             // ERROR: cannot modify through ptr1
ptr1 = &y;                 // OK: can change where ptr1 points

int * const ptr2 = &x;     // Constant pointer to int
*ptr2 = 30;                // OK: can modify value
// ptr2 = &y;              // ERROR: cannot change where ptr2 points

const int * const ptr3 = &x;  // Constant pointer to constant int
// *ptr3 = 30;             // ERROR
// ptr3 = &y;              // ERROR
```

---

## 8. Type Conversion

```
TYPE CONVERSION IN C
=====================

IMPLICIT (Automatic):
int + float --> float
char + int  --> int

Conversion Hierarchy (lowest to highest):
char -> short -> int -> long -> float -> double -> long double


EXPLICIT (Type Casting):
(type) expression

int a = 10, b = 3;
float result = (float)a / b;  // 3.333...
```

```c
#include <stdio.h>

int main() {
    // Implicit conversion
    int i = 10;
    float f = 3.5;
    double d = i + f;  // i promoted to float, result to double
    printf("d = %lf\n", d);

    // Explicit casting
    int a = 10, b = 3;
    printf("a/b = %d\n", a/b);           // 3 (integer division)
    printf("(float)a/b = %f\n", (float)a/b);  // 3.333333

    // Character arithmetic
    char c = 'A';
    printf("ASCII of %c = %d\n", c, c);  // ASCII of A = 65
    printf("Next char: %c\n", c + 1);    // B

    return 0;
}
```

---

## Quick Reference Table

| Concept | Details |
|---------|---------|
| **Keywords** | 32 reserved words (int, if, for, etc.) |
| **Identifier start** | Letter or underscore |
| **Integer suffixes** | L (long), U (unsigned), UL |
| **Float suffixes** | F (float), L (long double) |
| **Octal prefix** | 0 (zero) |
| **Hex prefix** | 0x or 0X |
| **Default int size** | Typically 4 bytes |
| **Operator associativity** | Most: left-to-right; Assignment/Unary: right-to-left |

---

## Exam Tips

1. **Token Types**: Remember 6 types - Keywords, Identifiers, Constants, Strings, Operators, Special Symbols.

2. **Keywords**: C has exactly 32 keywords. Know them all, especially lesser-known ones like volatile, register, auto.

3. **Identifier Rules**: Must start with letter or underscore. Cannot use keywords. Case-sensitive.

4. **Integer Division**: 5/2 = 2, not 2.5. Use casting for float result.

5. **Operator Precedence**: Remember "PUMA'S REBL TAC" (Parentheses, Unary, Multiplication/Division, Addition/Subtraction, Shift, Relational, Equality, Bitwise AND, Bitwise XOR, Bitwise OR, Logical AND, Logical OR, Ternary, Assignment, Comma).

6. **Storage Classes**:
   - auto: default for local variables
   - static: preserves value between calls
   - extern: references global variable
   - register: hint to store in CPU register

7. **const vs #define**:
   - const: typed, scoped, debuggable
   - #define: text substitution, no type checking

8. **Common Pitfall**: = is assignment, == is comparison. Using = in conditions compiles but causes logic errors.
