---
title: Compiler Phases
lastUpdated: 2024-01-15
---

# Compiler Phases

## What is a Compiler?

A **compiler** is a program that translates source code written in a high-level programming language into a target language (usually machine code or intermediate code).

```
Source Program --> [COMPILER] --> Target Program
    (C, Java)                      (Assembly, Machine Code)
```

## Compiler vs Interpreter

| Feature | Compiler | Interpreter |
|---------|----------|-------------|
| Translation | Entire program at once | Line by line |
| Execution | After compilation | During translation |
| Speed | Faster execution | Slower execution |
| Memory | Requires more | Requires less |
| Error Detection | All at compile time | As encountered |
| Output | Executable file | No output file |
| Examples | C, C++, Go | Python, Ruby, JavaScript |

## Compiler Architecture

```
+------------------------------------------------------------------+
|                         COMPILER                                  |
+------------------------------------------------------------------+
|                                                                   |
|  +---------------+     +----------------+     +----------------+  |
|  |   Lexical     |---->|    Syntax      |---->|   Semantic     |  |
|  |   Analysis    |     |    Analysis    |     |   Analysis     |  |
|  +---------------+     +----------------+     +----------------+  |
|         |                     |                      |            |
|         v                     v                      v            |
|     (Tokens)             (Parse Tree)         (Annotated Tree)   |
|                                                      |            |
|                                                      v            |
|  +---------------+     +----------------+     +----------------+  |
|  |    Code       |<----|    Code        |<----|  Intermediate  |  |
|  |   Generation  |     |   Optimization |     |  Code Gen      |  |
|  +---------------+     +----------------+     +----------------+  |
|         |                                                         |
|         v                                                         |
|   (Target Code)                                                   |
|                                                                   |
+------------------------------------------------------------------+
                              |
                    +---------+---------+
                    |                   |
              +----------+        +----------+
              |  Symbol  |        |  Error   |
              |  Table   |        |  Handler |
              +----------+        +----------+
```

## Phase 1: Lexical Analysis (Scanner)

**Purpose**: Convert character stream into token stream

### Input/Output

```
Input:  position = initial + rate * 60
Output: <id, "position"> <=> <id, "initial"> <+> <id, "rate"> <*> <num, 60>
```

### Token Types

| Token Type | Examples | Pattern |
|------------|----------|---------|
| Keywords | if, while, for | Reserved words |
| Identifiers | count, sum, x | letter(letter|digit)* |
| Constants | 42, 3.14, "hello" | Numeric/String literals |
| Operators | +, -, *, /, = | Operator symbols |
| Punctuation | ;, {, }, ( | Delimiters |

### Lexical Errors

- Invalid characters
- Malformed numbers (123abc)
- Unterminated strings

## Phase 2: Syntax Analysis (Parser)

**Purpose**: Build parse tree/AST from token stream according to grammar

### Input/Output

```
Input: <id> <=> <id> <+> <id> <*> <num>

Output (Parse Tree):
              assignment
             /    |     \
          <id>   <=>    expr
                       /    \
                    expr     term
                    / \      / \
                 term  +  term  *  factor
                  |        |       |
               factor    factor   <num>
                  |        |
                <id>     <id>

AST (Abstract Syntax Tree):
              =
            /   \
         id      +
                / \
              id   *
                  / \
                id  60
```

### Parser Types

| Type | Description | Examples |
|------|-------------|----------|
| Top-Down | Start from root, derive leaves | Recursive Descent, LL(1) |
| Bottom-Up | Start from leaves, reduce to root | LR(0), SLR, LALR, CLR |

### Syntax Errors

- Missing semicolons
- Unbalanced parentheses
- Invalid statement structure

## Phase 3: Semantic Analysis

**Purpose**: Check for semantic correctness and build annotated tree

### Tasks

1. **Type Checking**: Verify operand types match
2. **Scope Resolution**: Link identifiers to declarations
3. **Type Coercion**: Insert implicit type conversions

### Input/Output

```
Input AST:
      =
    /   \
  id:x   +
        / \
      id:y  3.14

Output (Annotated AST):
         =
       /   \
    id:x    +
   (float) / \
         id:y  3.14
        (int)  (float)
          |
     intToFloat
```

### Semantic Errors

- Type mismatches
- Undeclared variables
- Multiple declarations
- Invalid operands

## Phase 4: Intermediate Code Generation

**Purpose**: Generate machine-independent intermediate representation

### Common IR Forms

**1. Three-Address Code (TAC)**
```
Source: a = b * c + d

TAC:
  t1 = b * c
  t2 = t1 + d
  a = t2
```

**2. Quadruples**
```
| Op  | Arg1 | Arg2 | Result |
|-----|------|------|--------|
| *   | b    | c    | t1     |
| +   | t1   | d    | t2     |
| =   | t2   |      | a      |
```

**3. Triples** (no explicit result)
```
| Index | Op  | Arg1 | Arg2 |
|-------|-----|------|------|
| (0)   | *   | b    | c    |
| (1)   | +   | (0)  | d    |
| (2)   | =   | a    | (1)  |
```

## Phase 5: Code Optimization

**Purpose**: Improve intermediate code for efficiency

### Types of Optimization

**1. Local Optimization** (within basic block)
- Constant folding: `x = 2 * 3` -> `x = 6`
- Algebraic simplification: `x = y * 1` -> `x = y`
- Common subexpression elimination

**2. Global Optimization** (across basic blocks)
- Dead code elimination
- Loop optimization
- Register allocation

### Example Optimizations

```
Before:                     After:
t1 = 4 * 2                  t1 = 8
t2 = a + t1                 t2 = a + 8
t3 = t1 * 1                 t3 = 8
t4 = t2                     a = t2
a = t4
```

## Phase 6: Code Generation

**Purpose**: Translate IR to target machine code

### Tasks

1. Instruction selection
2. Register allocation
3. Instruction scheduling

### Example

```
Three-Address Code:        Assembly (x86):
  t1 = a + b                MOV EAX, a
  t2 = t1 * c               ADD EAX, b
  d = t2                    IMUL EAX, c
                            MOV d, EAX
```

## Symbol Table

**Purpose**: Store information about identifiers

### Symbol Table Entry

```
+-------+------+------+-------+--------+-------+
| Name  | Type | Size | Scope | Offset | Other |
+-------+------+------+-------+--------+-------+
| x     | int  | 4    | local | 0      | ...   |
| arr   | int[]| 40   | local | 4      | ...   |
| func  | func | -    | global| -      | ...   |
+-------+------+------+-------+--------+-------+
```

### Operations

- **Insert**: Add new identifier
- **Lookup**: Find identifier information
- **Delete**: Remove identifier (for scoping)

## Error Handler

**Purpose**: Detect, report, and recover from errors

### Error Types by Phase

| Phase | Error Type | Example |
|-------|------------|---------|
| Lexical | Lexical error | Invalid character |
| Syntax | Syntax error | Missing semicolon |
| Semantic | Semantic error | Type mismatch |
| Code Gen | Runtime error | Division by zero |

### Error Recovery Strategies

1. **Panic Mode**: Skip tokens until synchronizing token
2. **Phrase Level**: Local correction of errors
3. **Error Productions**: Grammar rules for common errors
4. **Global Correction**: Minimum changes to fix program

## Passes

A **pass** reads the source (or representation) once.

### Single-Pass Compiler
```
Source --> [Lex + Parse + CodeGen] --> Target
```

### Multi-Pass Compiler
```
Source --> [Lex] --> Tokens --> [Parse] --> AST
       --> [Semantic] --> IR --> [Optimize] --> IR
       --> [CodeGen] --> Target
```

### Advantages/Disadvantages

| Feature | Single-Pass | Multi-Pass |
|---------|-------------|------------|
| Speed | Faster | Slower |
| Memory | Less | More |
| Optimization | Limited | Extensive |
| Language Support | Restricted | Flexible |

## Front-End vs Back-End

```
+------------------+     +-------------------+
|    FRONT-END     |     |     BACK-END      |
+------------------+     +-------------------+
| Language Specific|     | Machine Specific  |
| - Lexical        |     | - Optimization    |
| - Syntax         |     | - Code Generation |
| - Semantic       |     |                   |
+--------+---------+     +---------+---------+
         |                         ^
         v                         |
    +--------+                +--------+
    |   IR   |--------------->|   IR   |
    +--------+                +--------+
```

## Bootstrapping

**Bootstrapping** is writing a compiler in the language it compiles.

```
Step 1: Write C compiler in assembly (slow)
Step 2: Write C compiler in C
Step 3: Compile Step 2 using Step 1
Step 4: Use Step 3 to recompile Step 2 (faster compiler)
```

## Previous Year Questions

> **UGC-NET June 2023**: Which phase of compiler detects type mismatches?
> a) Lexical analysis
> b) Syntax analysis
> c) Semantic analysis
> d) Code generation
>
> **Solution**: **c) Semantic analysis** - Type checking is done during semantic analysis

> **GATE 2022**: The output of lexical analyzer is:
> a) Parse tree
> b) Token stream
> c) Abstract syntax tree
> d) Intermediate code
>
> **Solution**: **b) Token stream**

> **UGC-NET Dec 2022**: Symbol table is used by which phases?
>
> **Solution**: **All phases** - Lexical (insert identifiers), Syntax (organize), Semantic (type info), Code Gen (addresses)

---

*Add your own notes below:*
