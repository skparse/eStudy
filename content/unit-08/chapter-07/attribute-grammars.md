---
title: Attribute Grammars
lastUpdated: 2024-02-10
---

# Attribute Grammars

## Introduction

**Attribute Grammars** extend context-free grammars by associating attributes (values) with grammar symbols. They provide a formal way to specify semantic computations during parsing, enabling tasks like type checking, code generation, and expression evaluation.

## Definition

An **Attribute Grammar** is a CFG augmented with:
1. **Attributes:** Values associated with grammar symbols
2. **Semantic Rules:** Rules that compute attribute values
3. **Conditions:** Optional constraints that must be satisfied

```
Attribute Grammar AG = (G, A, R) where:
  G = Context-Free Grammar (V, T, P, S)
  A = Set of attributes
  R = Set of semantic rules
```

## Types of Attributes

### 1. Synthesized Attributes

Attributes whose values are computed from the attribute values of **children** nodes in the parse tree.

```
Information flows: Bottom-Up (from children to parent)

       E.val = E1.val + T.val
       ^
       |  (value computed from children)
      / \
     /   \
  E1.val  T.val
```

**Example:**
```
Production: E -> E1 + T
Semantic Rule: E.val = E1.val + T.val

The value of E depends on values of E1 and T (its children)
```

### 2. Inherited Attributes

Attributes whose values are computed from the attribute values of **parent** or **siblings** in the parse tree.

```
Information flows: Top-Down or Left-to-Right

  T.type    (passed down from parent)
     |
     v
   T.type -> L.type  (inherited by L from T)
```

**Example:**
```
Production: D -> T L
Semantic Rules: L.type = T.type

L inherits the type from its sibling T
```

## Visual: Attribute Flow

```
Parse Tree with Attribute Flow:

                 +--------+
                 | E      |
                 | val=14 |  <- Synthesized (computed from children)
                 +--------+
                 /        \
         +--------+      +--------+
         | E      |      | T      |
         | val=9  |      | val=5  |
         +--------+      +--------+
         /        \            |
   +--------+   +--------+  +--------+
   | T      |   | T      |  | F      |
   | val=6  |   | val=3  |  | val=5  |
   +--------+   +--------+  +--------+
       |            |           |
   +--------+   +--------+  +--------+
   | F      |   | F      |  | num    |
   | val=6  |   | val=3  |  | val=5  |
   +--------+   +--------+  +--------+
       |            |
   +------+     +------+
   | 6    |     | 3    |
   +------+     +------+

Expression: 6 + 3 + 5 = 14
```

## Attribute Grammar Example: Calculator

### Grammar for Simple Arithmetic

```
Productions:
  E  -> E1 + T    { E.val = E1.val + T.val }
  E  -> T         { E.val = T.val }
  T  -> T1 * F    { T.val = T1.val * F.val }
  T  -> F         { T.val = F.val }
  F  -> ( E )     { F.val = E.val }
  F  -> num       { F.val = num.lexval }

Attributes:
  - val: synthesized attribute (integer value)
  - lexval: inherited attribute from lexer (token value)
```

### Annotated Parse Tree for 3 + 4 * 2

```
                    E.val = 11
                   /    |    \
                  /     |     \
           E.val=3     '+'    T.val=8
              |              /   |   \
              |             /    |    \
           T.val=3     T.val=4  '*'  F.val=2
              |            |           |
              |            |           |
           F.val=3      F.val=4     num.val=2
              |            |
              |            |
           num.val=3   num.val=4

Computation order (bottom-up):
1. num.val = 3, 4, 2 (from lexer)
2. F.val = num.val for each F
3. T.val = 4 * 2 = 8 (right subtree)
4. T.val = 3 (left subtree via F)
5. E.val = 3 (left subtree via T)
6. E.val = 3 + 8 = 11 (root)
```

## Attribute Grammar for Type Declarations

### Grammar with Inherited Attributes

```
Productions and Semantic Rules:

D -> T L        { L.type = T.type }

T -> int        { T.type = integer }
T -> float      { T.type = float }

L -> L1 , id    { L1.type = L.type;
                  addType(id.name, L.type) }
L -> id         { addType(id.name, L.type) }
```

### Example: "int a, b, c"

```
Parse tree with inherited attributes:

              D
             / \
            /   \
    T.type=int   L.type=int
          |      /   |   \
         int    /    |    \
              L.type=int ',' id(c)
              /    \         |
             /      \        |
      L.type=int   id(b)  addType(c,int)
           |          |
           |          |
         id(a)     addType(b,int)
           |
        addType(a,int)

Result: Symbol table entries for a, b, c all with type=int
```

## Dependency Graphs

A **dependency graph** shows how attributes depend on each other.

```
For production: A -> X Y

If semantic rule is: A.s = f(X.i, Y.s)

Dependency graph:
    X.i ----+
            |
            v
           A.s
            ^
            |
    Y.s ----+

Edge from B to C means: B's value is needed to compute C
```

### Example Dependency Graph

```
Production: E -> E1 + T

   +--------+       +--------+
   | E1.val |------>|        |
   +--------+       | E.val  |
                    |        |
   +--------+       |        |
   | T.val  |------>|        |
   +--------+       +--------+

Dependencies: E.val depends on E1.val and T.val
```

## Evaluation Order

### S-Attributed Grammars

Grammar where **all attributes are synthesized**.

```
Properties:
- Only synthesized attributes
- Can be evaluated in single bottom-up pass
- Easy to implement with bottom-up parsing

Example (calculator):
  E -> E1 + T  { E.val = E1.val + T.val }
  E -> T       { E.val = T.val }
```

### L-Attributed Grammars

Grammar where attributes can be:
- Synthesized, OR
- Inherited from **left siblings or parent only**

```
Properties:
- Attributes depend only on:
  - Inherited attributes of parent
  - Attributes of left siblings
  - Own synthesized attributes
- Can be evaluated in single left-to-right, depth-first traversal
- Compatible with top-down parsing (LL)

For production A -> X1 X2 ... Xn:
  - Xi.inherited can depend on:
    - A.inherited
    - X1, X2, ..., X(i-1) attributes (left siblings)
```

### L-Attributed Example

```
D -> T L
  L.type = T.type       (L inherits from left sibling T) - OK

L -> L1 , id
  L1.type = L.type      (L1 inherits from parent L) - OK

This is L-attributed because information flows left-to-right.
```

### Non-L-Attributed Example

```
A -> B C
  B.i = C.s            (B depends on right sibling C) - NOT L-attributed!

This requires knowing C's value before processing B,
which breaks left-to-right evaluation.
```

## Circular Dependencies

```
A circular dependency occurs when an attribute depends on itself.

Example:
  A -> B
  A.s = B.s + 1
  B.s = A.s + 1

This creates: A.s -> B.s -> A.s (circular!)

Circular dependencies make evaluation impossible.
Attribute grammars must be checked for circularity.
```

## Attribute Evaluation Methods

### 1. Parse-Tree Methods

```
Build complete parse tree first, then evaluate attributes.

Algorithm:
1. Build parse tree
2. Construct dependency graph
3. Topological sort of dependencies
4. Evaluate in topological order
```

### 2. Rule-Based Methods

```
Analyze grammar at compiler-construction time.

Algorithm:
1. Analyze semantic rules statically
2. Determine fixed evaluation order for each production
3. Generate attribute evaluator code
```

### 3. Oblivious Methods

```
Evaluate in fixed order regardless of actual dependencies.

Examples:
- Bottom-up for S-attributed grammars
- Left-to-right depth-first for L-attributed grammars
```

## Implementing Attribute Grammars

### Using Syntax-Directed Translation

```
With Yacc/Bison:

%{
  int val;
%}

%%
E : E '+' T   { $$ = $1 + $3; }
  | T         { $$ = $1; }
  ;

T : T '*' F   { $$ = $1 * $3; }
  | F         { $$ = $1; }
  ;

F : '(' E ')' { $$ = $2; }
  | NUM       { $$ = $1; }
  ;
%%

$$ is the synthesized attribute of LHS
$1, $2, $3 are attributes of RHS symbols
```

### Stack-Based Evaluation

```
For S-attributed grammars with bottom-up parsing:

Stack holds both symbols and attribute values.

Before reduction E -> E1 + T:
  Stack: ... E1.val '+' T.val

After reduction:
  Stack: ... E.val  (where E.val = E1.val + T.val)
```

## Example: Type Checking with Attributes

```
Productions and Semantic Rules for Assignment:

S -> id = E
  { if (lookup(id.name).type == E.type)
      S.type = void
    else
      error("Type mismatch") }

E -> E1 + E2
  { if (E1.type == E2.type)
      E.type = E1.type
    else if (E1.type == int && E2.type == float)
      E.type = float
    else if (E1.type == float && E2.type == int)
      E.type = float
    else
      error("Incompatible types") }

E -> num
  { E.type = int }

E -> num.num
  { E.type = float }
```

## Complex Example: Array Declarations

```
Grammar for: int A[10][20]

D -> T id [ num ] L
T -> int | float
L -> [ num ] L | epsilon

Semantic Rules:
D -> T id [ num ] L
  { id.type = array(num.val, L.type, T.type);
    L.elemtype = T.type }

L -> [ num ] L1
  { L.type = array(num.val, L1.type);
    L1.elemtype = L.elemtype }

L -> epsilon
  { L.type = L.elemtype }

Result for "int A[10][20]":
A.type = array(10, array(20, int))
```

## Summary: Attribute Types

```
+------------------+-------------------+-------------------+
| Attribute Type   | Direction         | Example           |
+------------------+-------------------+-------------------+
| Synthesized      | Bottom-up         | Expression values |
|                  | Children to Parent| Type of expression|
+------------------+-------------------+-------------------+
| Inherited        | Top-down or       | Type in decl list |
|                  | Left-to-right     | Scope info        |
+------------------+-------------------+-------------------+
```

## Exam Tips

1. **Identify attribute type:** If it depends on children -> synthesized. If from parent/siblings -> inherited.

2. **S-attributed = all synthesized:** Easy to evaluate bottom-up during parsing.

3. **L-attributed restriction:** Inherited attributes can only come from left siblings or parent, not right siblings.

4. **Dependency graphs:** Draw them to understand evaluation order and detect cycles.

5. **Common applications:**
   - Synthesized: Computing values, types of expressions
   - Inherited: Passing type info through declarations, scope information

6. **Yacc notation:** $$ is LHS synthesized, $1, $2, etc. are RHS attributes.

## Previous Year Questions

> **UGC-NET June 2023:** In an attribute grammar, which type of attribute gets its value from its children?
> a) Inherited  b) Synthesized  c) Both  d) Neither
>
> **Solution:** **(b) Synthesized** - values flow from children to parent.

> **UGC-NET Dec 2022:** S-attributed grammars contain only:
> a) Inherited attributes
> b) Synthesized attributes
> c) Both inherited and synthesized
> d) No attributes
>
> **Solution:** **(b) Synthesized attributes**

> **GATE 2021:** Which grammar type is compatible with LL parsing?
> a) S-attributed
> b) L-attributed
> c) Both
> d) Neither
>
> **Solution:** **(b) L-attributed** - allows left-to-right evaluation needed by LL parsers.

---

*Add your own notes below:*
