---
title: Data Types and Variables
lastUpdated: 2026-02-10
---

# Data Types and Variables

Data types define the kind of values that can be stored and manipulated in a program. Understanding data types is fundamental to writing correct and efficient programs.

---

## What is a Data Type?

A data type specifies:
- The kind of values that can be stored
- The operations that can be performed on those values
- The amount of memory required

```
+------------------+     +-----------------+     +------------------+
|    DATA TYPE     | --> |     VALUE       | --> |    OPERATIONS    |
+------------------+     +-----------------+     +------------------+
|   Integer        |     |    42           |     |  +, -, *, /, %   |
|   Float          |     |    3.14         |     |  +, -, *, /      |
|   Boolean        |     |    true/false   |     |  AND, OR, NOT    |
|   Character      |     |    'A'          |     |  comparison      |
|   String         |     |    "Hello"      |     |  concat, substr  |
+------------------+     +-----------------+     +------------------+
```

---

## Classification of Data Types

```
                      DATA TYPES
                          |
          +---------------+---------------+
          |                               |
     PRIMITIVE                       COMPOSITE
     (Simple)                        (Derived)
          |                               |
    +-----+-----+               +---------+---------+
    |     |     |               |         |         |
  Integer Float Boolean       Arrays   Structs   Classes
  Character String                   Records   Pointers
```

---

## 1. Primitive Data Types

### Integer Types

Store whole numbers without decimal points.

```
+----------+--------+---------------------------+
|   Type   |  Size  |         Range             |
+----------+--------+---------------------------+
|   byte   | 1 byte |     -128 to 127           |
|   short  | 2 bytes|   -32,768 to 32,767       |
|   int    | 4 bytes|   -2^31 to 2^31 - 1       |
|   long   | 8 bytes|   -2^63 to 2^63 - 1       |
+----------+--------+---------------------------+

Memory Layout (4-byte integer):
+--------+--------+--------+--------+
| Byte 0 | Byte 1 | Byte 2 | Byte 3 |
+--------+--------+--------+--------+
| Sign   |        Value             |
| bit    |                          |
+--------+--------+--------+--------+
```

### Code Examples

```java
// Java Integer Types
byte smallNum = 100;           // 1 byte
short mediumNum = 30000;       // 2 bytes
int normalNum = 2000000000;    // 4 bytes
long bigNum = 9223372036854775807L; // 8 bytes

// Integer operations
int a = 10, b = 3;
int sum = a + b;       // 13
int diff = a - b;      // 7
int product = a * b;   // 30
int quotient = a / b;  // 3 (integer division)
int remainder = a % b; // 1 (modulo)
```

### Floating-Point Types

Store decimal numbers with fractional parts.

```
+----------+--------+------------------+------------------+
|   Type   |  Size  |    Precision     |      Range       |
+----------+--------+------------------+------------------+
|  float   | 4 bytes|  ~7 digits       | +/- 3.4 x 10^38  |
|  double  | 8 bytes|  ~15-16 digits   | +/- 1.8 x 10^308 |
+----------+--------+------------------+------------------+

IEEE 754 Float (32-bit):
+------+----------+------------------------+
| Sign | Exponent |       Mantissa         |
| 1bit |  8 bits  |       23 bits          |
+------+----------+------------------------+
```

```java
// Floating-point examples
float pi = 3.14159f;        // Note 'f' suffix
double precise = 3.141592653589793;

// Floating-point operations
double x = 10.5, y = 3.2;
double result = x / y;      // 3.28125
```

### Boolean Type

Stores true or false values.

```java
boolean isActive = true;
boolean isComplete = false;

// Boolean operations
boolean a = true, b = false;
boolean andResult = a && b;  // false (AND)
boolean orResult = a || b;   // true (OR)
boolean notResult = !a;      // false (NOT)
```

### Character Type

Stores single characters.

```
+--------+--------+------------------------+
|  Type  |  Size  |       Encoding         |
+--------+--------+------------------------+
|  char  | 2 bytes|   Unicode (0-65535)    |
+--------+--------+------------------------+

ASCII Character Map (partial):
+-------+-----+  +-------+-----+  +-------+-----+
| Char  | Dec |  | Char  | Dec |  | Char  | Dec |
+-------+-----+  +-------+-----+  +-------+-----+
|  'A'  |  65 |  |  'a'  |  97 |  |  '0'  |  48 |
|  'B'  |  66 |  |  'b'  |  98 |  |  '1'  |  49 |
|  'Z'  |  90 |  |  'z'  | 122 |  |  '9'  |  57 |
+-------+-----+  +-------+-----+  +-------+-----+
```

```java
char letter = 'A';
char number = '9';
char unicode = '\u0041';  // Also 'A'

// Character operations
char c = 'A';
int asciiValue = (int) c;     // 65
char next = (char)(c + 1);    // 'B'
```

---

## 2. Composite Data Types

### Arrays

Collection of elements of the same type stored in contiguous memory.

```
Array Declaration and Memory Layout:

int[] numbers = {10, 20, 30, 40, 50};

Index:    [0]    [1]    [2]    [3]    [4]
        +------+------+------+------+------+
Value:  |  10  |  20  |  30  |  40  |  50  |
        +------+------+------+------+------+
Address: 1000   1004   1008   1012   1016
         (each int = 4 bytes)

2D Array:
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};

        Col 0   Col 1   Col 2
      +-------+-------+-------+
Row 0 |   1   |   2   |   3   |
      +-------+-------+-------+
Row 1 |   4   |   5   |   6   |
      +-------+-------+-------+
Row 2 |   7   |   8   |   9   |
      +-------+-------+-------+
```

```java
// Array examples
int[] nums = new int[5];          // Declaration
int[] init = {1, 2, 3, 4, 5};     // Initialization

// Accessing elements
int first = init[0];               // 1
int last = init[init.length - 1];  // 5

// Modifying elements
init[2] = 100;                     // {1, 2, 100, 4, 5}

// Iterating
for (int i = 0; i < init.length; i++) {
    System.out.println(init[i]);
}
```

### Structures/Records

Group related data of different types.

```c
// C Structure
struct Student {
    int id;
    char name[50];
    float gpa;
    int age;
};

Memory Layout:
+--------+-------------------+--------+--------+
|   id   |       name        |  gpa   |  age   |
| 4 bytes|      50 bytes     | 4 bytes| 4 bytes|
+--------+-------------------+--------+--------+
```

```c
// Structure usage
struct Student s1;
s1.id = 1001;
strcpy(s1.name, "John Doe");
s1.gpa = 3.75;
s1.age = 20;

// Accessing members
printf("Name: %s\n", s1.name);
printf("GPA: %.2f\n", s1.gpa);
```

### Pointers

Variables that store memory addresses.

```
Pointer Concept:

int x = 42;
int *ptr = &x;

        VARIABLE x              POINTER ptr
        +--------+              +--------+
        |   42   |   <------    |  1000  |
        +--------+              +--------+
Address:   1000                    2000

Operations:
  &x  = Get address of x (1000)
  *ptr = Get value at address (42)
```

```c
// C Pointer examples
int value = 100;
int *pointer = &value;      // pointer holds address of value

printf("Value: %d\n", value);        // 100
printf("Address: %p\n", &value);     // 0x1000 (example)
printf("Pointer: %p\n", pointer);    // 0x1000
printf("Dereferenced: %d\n", *pointer); // 100

// Modifying through pointer
*pointer = 200;
printf("New value: %d\n", value);    // 200
```

---

## 3. Type Checking

### Static vs Dynamic Type Checking

```
+---------------------------+---------------------------+
|     STATIC TYPING         |     DYNAMIC TYPING        |
+---------------------------+---------------------------+
| Types checked at          | Types checked at          |
| COMPILE time              | RUNTIME                   |
+---------------------------+---------------------------+
| int x = 5;                | x = 5                     |
| x = "hello"; // ERROR!    | x = "hello"  // OK!       |
+---------------------------+---------------------------+
| Java, C, C++, Rust        | Python, JavaScript, Ruby  |
+---------------------------+---------------------------+
| Catch errors early        | More flexible             |
| Better performance        | Easier prototyping        |
| More verbose              | Runtime errors possible   |
+---------------------------+---------------------------+
```

### Strong vs Weak Typing

```python
# Python (Strongly Typed)
x = "5"
y = 2
# result = x + y  # TypeError! Can't add string and int
result = int(x) + y  # Must explicitly convert

// JavaScript (Weakly Typed)
let x = "5";
let y = 2;
let result = x + y;  // "52" (implicit conversion)
```

---

## 4. Variables

### Variable Declaration and Initialization

```
Declaration:    Type + Name
Initialization: Assigning initial value

int count;           // Declaration (uninitialized)
int count = 0;       // Declaration with initialization
count = 10;          // Assignment

Variable in Memory:
+------------------+
| Name: count      |
| Type: int        |
| Value: 10        |
| Address: 0x1000  |
+------------------+
```

### Variable Scope

```
SCOPE HIERARCHY:
+---------------------------------------+
| Global Scope                          |
| +-----------------------------------+ |
| | Function Scope                    | |
| | +-------------------------------+ | |
| | | Block Scope                   | | |
| | | (loops, conditionals)         | | |
| | +-------------------------------+ | |
| +-----------------------------------+ |
+---------------------------------------+
```

```java
public class ScopeExample {
    // Class/Instance scope
    private int classVariable = 100;

    public void method() {
        // Method/Local scope
        int localVariable = 50;

        for (int i = 0; i < 10; i++) {
            // Block scope
            int blockVariable = i;
            // Can access: classVariable, localVariable, blockVariable
        }
        // Cannot access: blockVariable (out of scope)
    }
}
```

### Lifetime and Binding

```
VARIABLE LIFETIME:
+-----------+----------------------------------------+
|   Type    |              Lifetime                  |
+-----------+----------------------------------------+
| Global    | Program start to program end           |
| Local     | Function entry to function exit        |
| Static    | First access to program end            |
| Dynamic   | Allocation (new) to deallocation (del) |
+-----------+----------------------------------------+

BINDING TIME:
+---------------+----------------------------------------+
|   Binding     |              When                      |
+---------------+----------------------------------------+
| Static        | Compile time (type, memory location)   |
| Dynamic       | Runtime (value, reference)             |
+---------------+----------------------------------------+
```

---

## 5. Type Conversion

### Implicit Conversion (Coercion)

```
Widening Conversion (Automatic):
byte -> short -> int -> long -> float -> double

int num = 100;
double d = num;    // Automatic: int to double (100.0)

        int                    double
    +--------+             +----------+
    |  100   |   ------>   |  100.0   |
    +--------+             +----------+
```

### Explicit Conversion (Casting)

```
Narrowing Conversion (Manual):
double -> float -> long -> int -> short -> byte

double d = 100.99;
int num = (int) d;    // Explicit cast: 100 (truncated)

       double                   int
    +----------+             +--------+
    |  100.99  |   ------>   |  100   |
    +----------+             +--------+
                             (loses .99)
```

```java
// Type conversion examples
// Implicit (widening)
int i = 100;
long l = i;          // int to long (automatic)
float f = l;         // long to float (automatic)
double d = f;        // float to double (automatic)

// Explicit (narrowing)
double price = 99.99;
int rounded = (int) price;           // 99
byte small = (byte) 300;             // 44 (overflow!)

// String conversions
String str = "123";
int parsed = Integer.parseInt(str);   // 123
String back = String.valueOf(parsed); // "123"
```

---

## 6. Special Types

### Null and Void

```java
// Null - absence of value
String name = null;     // No string assigned
if (name != null) {
    System.out.println(name.length());
}

// Void - no return type
public void printMessage() {
    System.out.println("Hello");
    // No return statement needed
}
```

### Enumeration Types

```java
// Enum - named constants
public enum Day {
    MONDAY, TUESDAY, WEDNESDAY,
    THURSDAY, FRIDAY, SATURDAY, SUNDAY
}

Day today = Day.MONDAY;

switch (today) {
    case MONDAY:
        System.out.println("Start of week");
        break;
    case FRIDAY:
        System.out.println("Almost weekend!");
        break;
    default:
        System.out.println("Regular day");
}
```

---

## 7. Memory Representation Summary

```
MEMORY LAYOUT OF VARIOUS TYPES:

Boolean (1 byte):
+---+
| 1 | (true) or | 0 | (false)
+---+

Character (2 bytes):
+---+---+
| 0 | A | = 'A' (Unicode 65)
+---+---+

Integer (4 bytes):
+---+---+---+---+
| 0 | 0 | 0 | 42| = 42
+---+---+---+---+

Double (8 bytes - IEEE 754):
+---+---+---+---+---+---+---+---+
|S|  EXP  |      MANTISSA       | = 3.14159...
+---+---+---+---+---+---+---+---+

String "Hi" (reference + char array):
Reference:           Char Array:
+--------+          +---+---+---+
| 0x2000 | -------> | H | i | \0|
+--------+          +---+---+---+
```

---

## Key Takeaways

1. **Primitive types** are the building blocks: integers, floats, booleans, characters
2. **Composite types** combine primitives: arrays, structures, pointers
3. **Type checking** can be static (compile-time) or dynamic (runtime)
4. **Scope** determines where variables are accessible
5. **Type conversion** can be implicit (automatic) or explicit (casting)
6. Understanding memory layout helps write efficient code
