---
title: Symbol Table
lastUpdated: 2024-02-10
---

# Symbol Table

## Introduction

A **Symbol Table** is a data structure used by a compiler to store information about identifiers (variables, functions, classes, etc.) in the source program. It is essential for semantic analysis, type checking, and code generation.

## Purpose of Symbol Table

```
1. Store identifier attributes:
   - Name
   - Type
   - Scope
   - Memory location
   - Size

2. Support compiler phases:
   - Lexical analysis: Create entries
   - Syntax analysis: Update with type info
   - Semantic analysis: Type checking, scope resolution
   - Code generation: Access storage info

3. Enable scope management:
   - Track which identifiers are visible
   - Handle name hiding
   - Support nested scopes
```

## Information Stored

```
Symbol Table Entry typically contains:

+----------------------------------------------------------+
| Field          | Description                             |
+----------------------------------------------------------+
| Name           | Identifier string                       |
| Type           | Data type (int, float, array, function) |
| Scope/Level    | Nesting level or scope identifier       |
| Offset         | Memory offset from base                 |
| Size           | Bytes occupied                          |
| Line Number    | Declaration location                    |
| Parameters     | For functions: parameter types          |
| Return Type    | For functions: return type              |
| Array Bounds   | For arrays: dimensions and sizes        |
+----------------------------------------------------------+
```

## Symbol Table Operations

### Basic Operations

```
1. insert(name, attributes):
   Add new symbol with given attributes
   Error if symbol already exists in current scope

2. lookup(name):
   Search for symbol, return attributes if found
   Search current scope first, then enclosing scopes

3. delete(name):
   Remove symbol (used when leaving scope)
   Or mark as inactive

4. update(name, attributes):
   Modify existing symbol's attributes
```

### Example Operations

```c
// Source code:
int x;           // insert("x", {type:int, scope:global, offset:0})
float y;         // insert("y", {type:float, scope:global, offset:4})

void foo(int a) {    // insert("foo", {type:function, params:[int]})
                     // Enter new scope
                     // insert("a", {type:int, scope:foo, offset:8})
    int x;           // insert("x", {type:int, scope:foo, offset:-4})
                     // This x hides global x
    x = a;           // lookup("x") -> local x
                     // lookup("a") -> parameter a
}                    // Exit scope, remove/deactivate foo's locals
```

## Implementation Techniques

### 1. Linear List

```
Simple array or linked list of entries.

+------+------+-------+------+
| name | type | scope | next |---> ...
+------+------+-------+------+

Operations:
- Insert: O(n) - check for duplicates
- Lookup: O(n) - linear search
- Delete: O(n) - search and remove

Suitable for: Small programs, simple compilers
```

### 2. Hash Table

```
Most common implementation. Hash function maps names to buckets.

Hash Table:
+---+
| 0 |---> [x, int, 0] ---> NULL
+---+
| 1 |---> NULL
+---+
| 2 |---> [foo, func] ---> [bar, func] ---> NULL
+---+
| 3 |---> [y, float] ---> NULL
+---+
...

Hash function: h(name) = (sum of character codes) mod table_size

Operations:
- Insert: O(1) average
- Lookup: O(1) average
- Delete: O(1) average

Collision handling: Chaining (linked lists) or open addressing
```

### 3. Binary Search Tree

```
Entries organized by name for efficient search.

          [main]
         /      \
      [foo]    [print]
      /   \        \
   [bar]  [x]      [y]

Operations:
- Insert: O(log n) average
- Lookup: O(log n) average
- Delete: O(log n) average

Can use self-balancing trees (AVL, Red-Black) for guaranteed O(log n)
```

## Scope Management

### Block-Structured Languages

```
Scopes can be nested. Inner scope can access outer scope's symbols.

{                       // Scope 0 (global)
    int x;
    {                   // Scope 1
        float x;        // Hides outer x
        int y;
        {               // Scope 2
            char x;     // Hides Scope 1's x
            int z;
        }               // Exit Scope 2
    }                   // Exit Scope 1
}                       // Exit Scope 0
```

### Stack of Symbol Tables

```
One symbol table per scope, organized as a stack.

When entering new scope:
    Push new (empty) symbol table

When exiting scope:
    Pop and discard top table

Lookup:
    Search from top of stack downward
    First match wins (inner scope shadows outer)

+-------------------+
| Scope 2 symbols   | <- Top (current scope)
+-------------------+
| Scope 1 symbols   |
+-------------------+
| Global symbols    | <- Bottom
+-------------------+
```

### Single Table with Scope Links

```
Alternative: Single hash table with scope chains.

Each bucket has chain of entries with same name from different scopes.
Most recent (innermost scope) is at front.

Hash bucket for "x":
[x, char, scope2] --> [x, float, scope1] --> [x, int, scope0] --> NULL
       ^
       Most recent declaration

Enter scope: Add new entries at front of chains
Exit scope: Remove entries with current scope level
```

## Example: Complete Symbol Table

```c
// Source program:
int g;
float h;

int foo(int a, float b) {
    int x;
    {
        float x;
        int y;
    }
    return x;
}

int main() {
    int z;
    foo(1, 2.0);
}

Symbol Table at point inside inner block of foo:

Name  | Type    | Scope  | Offset | Other Info
------+---------+--------+--------+------------------
g     | int     | 0      | 0      | global
h     | float   | 0      | 4      | global
foo   | func    | 0      | -      | params:(int,float), ret:int
a     | int     | 1(foo) | 8      | parameter
b     | float   | 1(foo) | 12     | parameter
x     | int     | 1(foo) | -4     | local (hidden by x below)
x     | float   | 2      | -8     | local (shadows foo's x)
y     | int     | 2      | -12    | local
main  | func    | 0      | -      | params:(), ret:int
```

## Handling Different Constructs

### Variables

```
Entry: name, type, scope, offset, size

int x;
Entry: ("x", int, global, 0, 4)
```

### Arrays

```
Entry: name, type, scope, offset, dimensions, bounds, element_size

int A[10][20];
Entry: ("A", array, global, 100, 2, [(0,9), (0,19)], 4)
```

### Functions

```
Entry: name, type(function), scope, parameter_list, return_type

int foo(int a, float b);
Entry: ("foo", function, global, [(int, "a"), (float, "b")], int)
```

### Structures/Records

```
Entry: name, type(struct), scope, field_list

struct Point { int x; int y; };
Entry: ("Point", struct, global, [("x", int, 0), ("y", int, 4)])
```

## Symbol Table in Compiler Phases

### Lexical Analysis

```
- Create entries for identifiers
- Store name string (or use string pool)
- Return token with pointer to entry
```

### Syntax Analysis

```
- Associate type information with entries
- Handle declarations
- Build structure for compound types
```

### Semantic Analysis

```
- Type checking using stored type info
- Scope checking
- Check for undeclared/redeclared identifiers
```

### Intermediate Code Generation

```
- Allocate storage using offset information
- Generate code using type and size info
```

### Code Generation

```
- Use offset and scope for addressing
- Generate correct load/store instructions
```

## Hash Function Design

```
Good hash function properties:
1. Uniform distribution
2. Fast to compute
3. Deterministic

Common approaches:

1. Sum of characters:
   h(s) = (sum of s[i]) mod table_size

2. Polynomial:
   h(s) = (s[0]*p^(n-1) + s[1]*p^(n-2) + ... + s[n-1]) mod table_size
   where p is a prime (e.g., 31)

3. djb2 hash:
   hash = 5381
   for each char c:
       hash = hash * 33 + c
   return hash mod table_size
```

## Handling Name Collisions

```
1. Chaining:
   - Each bucket has a linked list
   - Insert at front or back of list
   - Lookup searches the list

2. Open Addressing:
   - Linear probing: try h, h+1, h+2, ...
   - Quadratic probing: try h, h+1, h+4, h+9, ...
   - Double hashing: try h, h+h2, h+2*h2, ...

3. Rehashing:
   - When load factor exceeds threshold
   - Create larger table
   - Re-insert all entries
```

## String Table

```
Separate table to store identifier strings efficiently.

Instead of storing "variableName" in each entry,
store a pointer/index into the string table.

String Table:
+---+---+---+---+---+---+---+---+---+---+---+---+---+
| v | a | r | i | a | b | l | e | N | a | m | e | 0 |
+---+---+---+---+---+---+---+---+---+---+---+---+---+
  ^
  |
  Pointer stored in symbol table entry

Benefits:
- Save space (no duplicate strings)
- Fast comparison (compare pointers)
```

## Exam Tips

1. **Common implementation:** Hash table with chaining is most common.

2. **Scope handling:** Either stack of tables or single table with scope markers.

3. **Lookup semantics:** Search innermost scope first, then outward.

4. **Information stored:** Name, type, scope, offset are most important.

5. **Phases using symbol table:** All phases, but especially semantic analysis and code generation.

6. **Hash function:** Should be fast and distribute uniformly.

## Previous Year Questions

> **UGC-NET June 2023:** Symbol table is used for:
> a) Storage allocation only
> b) Lexical analysis only
> c) All phases of compilation
> d) Code optimization only
>
> **Solution:** **(c) All phases of compilation** - symbol table is used throughout compilation.

> **UGC-NET Dec 2022:** The most efficient data structure for implementing a symbol table is:
> a) Linear list
> b) Binary search tree
> c) Hash table
> d) Stack
>
> **Solution:** **(c) Hash table** - O(1) average for insert/lookup operations.

> **GATE 2021:** In a block-structured language, how are nested scopes typically handled in the symbol table?
>
> **Solution:** Using either:
> - **Stack of symbol tables** (one per scope), or
> - **Single table with scope chains** (entries linked by scope level)

---

*Add your own notes below:*
