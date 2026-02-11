---
title: Syntax Directed Definitions
lastUpdated: 2024-02-10
---

# Syntax Directed Definitions (SDD)

## Introduction

**Syntax Directed Definitions** (SDD) associate semantic rules with grammar productions to specify computations during parsing. SDDs form the basis for semantic analysis in compilers, enabling type checking, intermediate code generation, and other semantic processing.

## Definition

A **Syntax Directed Definition** is a context-free grammar together with:
- **Attributes:** Associated with grammar symbols
- **Semantic Rules:** Associated with productions, defining how to compute attribute values

```
SDD = CFG + Attributes + Semantic Rules

For each production A -> alpha:
  - Define how to compute attributes of A
  - Define how to compute inherited attributes of symbols in alpha
```

## SDD vs Attribute Grammar

```
SDD: Specifies WHAT to compute (declarative)
     - Associates rules with productions
     - Order of evaluation not specified
     - Focus on attribute dependencies

Translation Scheme: Specifies WHEN to compute (procedural)
     - Embeds actions at specific positions
     - Order of evaluation explicit
     - Actions executed during parsing
```

## Components of SDD

### Grammar Symbols and Attributes

```
Terminal symbols: Have lexical values (from scanner)
  - num.val, id.name, etc.

Non-terminal symbols: Have computed attributes
  - E.val, E.type, E.code, etc.
```

### Semantic Rules

```
For production A -> X1 X2 ... Xn

Rules can compute:
1. Synthesized attribute of A
   A.s = f(X1.a, X2.a, ..., Xn.a)

2. Inherited attributes of Xi
   Xi.i = g(A.i, X1.a, ..., X(i-1).a)
```

## S-Attributed Definitions

An SDD where **every attribute is synthesized**.

### Properties
- All attributes computed from children
- Can be evaluated during bottom-up parsing
- Single bottom-up pass suffices

### Example: Arithmetic Expressions

```
Production              Semantic Rules
-------------------------------------------
L -> E newline          print(E.val)
E -> E1 + T             E.val = E1.val + T.val
E -> T                  E.val = T.val
T -> T1 * F             T.val = T1.val * F.val
T -> F                  T.val = F.val
F -> ( E )              F.val = E.val
F -> digit              F.val = digit.lexval
```

### Annotated Parse Tree: 3 * 5 + 4

```
                  L
                  |  print(19)
                  |
              E.val = 19
              /    |    \
             /     |     \
      E.val=15    '+'   T.val=4
           |             |
           |             |
      T.val=15       F.val=4
      /    |    \        |
     /     |     \       |
T.val=3  '*'  F.val=5   digit(4)
    |            |
    |            |
 F.val=3     digit(5)
    |
    |
 digit(3)

Evaluation order (bottom-up):
1. digit.lexval values from scanner
2. F.val from digits
3. T.val = 3 * 5 = 15
4. E.val = 15 (from T)
5. T.val = 4, E.val = 15 + 4 = 19
6. L prints 19
```

## L-Attributed Definitions

An SDD where each attribute is either:
1. **Synthesized**, OR
2. **Inherited** with dependencies only on:
   - Inherited attributes of the parent
   - Attributes (inherited or synthesized) of left siblings

### Properties
- Can be evaluated in single left-to-right depth-first traversal
- Compatible with top-down (LL) parsing
- More general than S-attributed

### Example: Type Declarations

```
Production              Semantic Rules
-------------------------------------------
D -> T L                L.in = T.type
T -> int                T.type = integer
T -> float              T.type = float
L -> L1 , id            L1.in = L.in
                        addtype(id.entry, L.in)
L -> id                 addtype(id.entry, L.in)

Attributes:
  - T.type: synthesized
  - L.in: inherited (from T via parent D, or from L via parent L)
```

### Annotated Parse Tree: float a, b, c

```
                        D
                       / \
                      /   \
             T.type=float  L.in=float
                  |        /    |    \
                  |       /     |     \
                float  L.in=float ',' id(c)
                       /    \         |
                      /      \   addtype(c,float)
               L.in=float  ',' id(b)
                    |           |
                    |      addtype(b,float)
                  id(a)
                    |
               addtype(a,float)

Evaluation order (left-to-right, depth-first):
1. T.type = float (synthesized)
2. L.in = float (inherited from T)
3. Visit left L subtree first
4. Continue left until id(a), addtype(a, float)
5. Process id(b), addtype(b, float)
6. Process id(c), addtype(c, float)
```

## Syntax-Directed Translation Schemes (SDT)

A **Translation Scheme** is an SDD with semantic actions embedded within production bodies.

```
SDT notation uses { } to embed actions:

A -> X { action1 } Y { action2 } Z { action3 }

Actions execute when the parser reaches that position.
```

### Converting SDD to SDT

**For S-Attributed SDD:**
```
Place all actions at the end of production.

SDD:  E -> E1 + T    { E.val = E1.val + T.val }
SDT:  E -> E1 + T    { E.val = E1.val + T.val }

(Same - actions naturally at end)
```

**For L-Attributed SDD:**
```
Place actions for inherited attributes before the symbol,
synthesized attributes after the entire production.

SDD:  D -> T L       { L.in = T.type }
SDT:  D -> T { L.in = T.type } L
```

### SDT Example: Expression Evaluation

```
SDT for Infix to Postfix Translation:

E  -> T E'
E' -> + T { print('+') } E' | epsilon
T  -> F T'
T' -> * F { print('*') } T' | epsilon
F  -> digit { print(digit.lexval) }
     | ( E )

Input: 3 + 5 * 2
Output: 3 5 2 * +
```

### SDT Example: Type Propagation

```
D  -> T { L.in = T.type } L
T  -> int { T.type = integer }
   |  float { T.type = float }
L  -> { L1.in = L.in } L1 , id { addtype(id.entry, L.in) }
   |  id { addtype(id.entry, L.in) }
```

## Implementing SDDs

### Bottom-Up Parsing (for S-Attributed)

```
Parser stack holds values along with symbols:

Stack:         | E.val=3 | + | T.val=5 |
               +-----------------------------+

When reducing by E -> E + T:
  - Pop T.val, +, E.val
  - Compute new E.val = 3 + 5 = 8
  - Push E.val=8

Stack:         | E.val=8 |
               +-----------------------------+
```

### Top-Down Parsing (for L-Attributed)

```
Use recursive descent with parameters:

void L(int in_type) {
    if (lookahead == ID) {
        addtype(id.entry, in_type);
        match(ID);
    } else if (lookahead == COMMA) {
        match(COMMA);
        addtype(id.entry, in_type);
        match(ID);
        L(in_type);  // pass inherited attribute
    }
}
```

## Dependency Graph Construction

### Steps

1. For each parse tree node, create attribute instances
2. For each semantic rule, draw edges from used attributes to defined attribute
3. Check for cycles (indicates error in SDD)

### Example

```
Production: E -> E1 + T
Rule: E.val = E1.val + T.val

Dependency graph:

   E1.val ----+
              |
              v
            E.val
              ^
              |
   T.val  ----+
```

### Topological Sort

```
For attribute evaluation:
1. Build dependency graph
2. Perform topological sort
3. Evaluate in sorted order

Example dependencies:
  T.type <- (T -> int)
  L.in <- T.type
  addtype calls <- L.in

Topological order: T.type, L.in, addtype(a), addtype(b), ...
```

## Common SDD Patterns

### Pattern 1: Value Computation

```
E -> E1 + E2     { E.val = E1.val + E2.val }
E -> num         { E.val = num.lexval }
```

### Pattern 2: Type Propagation

```
D -> T L         { L.type = T.type }
L -> L1 , id     { L1.type = L.type; check(id, L.type) }
```

### Pattern 3: Symbol Table Operations

```
D -> id : T      { addtype(id.name, T.type) }
E -> id          { E.type = lookup(id.name) }
```

### Pattern 4: Code Generation

```
S -> id = E      { S.code = E.code || gen(id.place '=' E.place) }
E -> E1 + E2     { E.place = newtemp()
                   E.code = E1.code || E2.code ||
                            gen(E.place '=' E1.place '+' E2.place) }
```

## Example: Complete SDD for Expression Evaluation

```
Grammar with full semantic rules:

L -> E ;                    { L.val = E.val; print(L.val) }

E -> E1 + T                 { E.val = E1.val + T.val }
E -> E1 - T                 { E.val = E1.val - T.val }
E -> T                      { E.val = T.val }

T -> T1 * F                 { T.val = T1.val * F.val }
T -> T1 / F                 { T.val = T1.val / F.val }
T -> F                      { T.val = F.val }

F -> ( E )                  { F.val = E.val }
F -> num                    { F.val = num.lexval }
F -> - F1                   { F.val = -F1.val }
```

### Trace: (3 + 5) * 2

```
Parse tree evaluation:

              L.val = 16
                  |
              E.val = 16 (via T)
                  |
              T.val = 16
              /    \
         T.val=8   F.val=2
             |        |
         F.val=8    num(2)
             |
         ( E.val=8 )
           /    \
      E.val=3   T.val=5
          |        |
      T.val=3   F.val=5
          |        |
      F.val=3    num(5)
          |
       num(3)
```

## Error Handling in SDDs

```
Include error handling in semantic rules:

E -> E1 + E2
{ if (E1.type == E2.type)
      E.type = E1.type
  else {
      error("Type mismatch");
      E.type = error_type;
  }
}
```

## Summary: SDD Types and Parsing

```
+------------------+-------------------+-------------------+
| SDD Type         | Evaluation        | Parser Type       |
+------------------+-------------------+-------------------+
| S-Attributed     | Bottom-up         | LR (SLR, LALR)    |
|                  | Single pass       | Yacc/Bison        |
+------------------+-------------------+-------------------+
| L-Attributed     | Left-to-right     | LL (Recursive     |
|                  | Depth-first       | Descent, LL(1))   |
+------------------+-------------------+-------------------+
| General          | Topological       | Build tree first, |
| (with cycles)    | sort required     | then evaluate     |
+------------------+-------------------+-------------------+
```

## Exam Tips

1. **S-Attributed = only synthesized:** Actions at end of productions, bottom-up evaluation.

2. **L-Attributed = synthesized + left-inherited:** Actions can appear mid-production, left-to-right evaluation.

3. **SDT placement:**
   - Inherited attributes: action before the symbol
   - Synthesized attributes: action after production

4. **Dependency graph:** Draw arrows from sources to targets. Check for cycles.

5. **Yacc/Bison uses S-Attributed:** Because it's bottom-up (LR parsing).

6. **Recursive descent uses L-Attributed:** Pass inherited as parameters, return synthesized.

## Previous Year Questions

> **UGC-NET June 2023:** In a syntax-directed definition, L-attributed definitions can be evaluated during:
> a) Only top-down parsing
> b) Only bottom-up parsing
> c) Both top-down and bottom-up parsing
> d) Neither
>
> **Solution:** **(c) Both** - though more natural with top-down, L-attributed can also work with bottom-up with modifications.

> **UGC-NET Dec 2022:** S-attributed SDDs are suitable for:
> a) LL parsing
> b) LR parsing
> c) Both LL and LR
> d) Neither
>
> **Solution:** **(b) LR parsing** - S-attributed uses only synthesized attributes, evaluated bottom-up.

> **GATE 2020:** Given the SDD:
> E -> E1 + T { E.val = E1.val + T.val }
> E -> T { E.val = T.val }
> T -> num { T.val = num.val }
> What is E.val for input "3 + 5 + 2"?
>
> **Solution:** Left-to-right: ((3 + 5) + 2) = **10**

---

*Add your own notes below:*
