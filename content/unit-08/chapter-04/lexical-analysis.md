---
title: Lexical Analysis
lastUpdated: 2024-01-15
---

# Lexical Analysis

## Overview

**Lexical Analysis** (also called scanning or tokenization) is the first phase of a compiler. It reads the source program character by character and groups them into meaningful sequences called **lexemes**, producing **tokens** as output.

## Key Terminology

| Term | Definition | Example |
|------|------------|---------|
| **Lexeme** | Actual character sequence in source | `count`, `123`, `while` |
| **Token** | Category of lexemes | IDENTIFIER, NUMBER, KEYWORD |
| **Pattern** | Rule describing lexeme structure | letter(letter|digit)* |
| **Token Value** | Additional information | Identifier name, number value |

## Token Format

```
Token = <Token-Type, Attribute-Value>

Example:
  Source: position = initial + rate * 60

  Tokens:
    <ID, pointer to "position">
    <ASSIGN_OP, >
    <ID, pointer to "initial">
    <ADD_OP, >
    <ID, pointer to "rate">
    <MUL_OP, >
    <NUMBER, 60>
```

## Token Categories

### 1. Keywords (Reserved Words)

```
if, else, while, for, int, float, return, void, ...

Pattern: Fixed strings
Token: <KEYWORD, keyword_value>
```

### 2. Identifiers

```
count, sum, calculateArea, _temp, x1, ...

Pattern: letter(letter|digit|_)*
         Must start with letter or underscore

Token: <ID, symbol_table_pointer>
```

### 3. Constants/Literals

```
Integers: 42, -17, 0xFF, 0b1010
Floats:   3.14, 2.5e-3, .5
Strings:  "hello", 'a'
Boolean:  true, false

Token: <NUMBER, value> or <STRING, pointer>
```

### 4. Operators

```
Arithmetic: + - * / %
Relational: < > <= >= == !=
Logical:    && || !
Assignment: = += -= *= /=
Bitwise:    & | ^ ~ << >>

Token: <OP, operator_type>
```

### 5. Punctuation/Delimiters

```
; , { } ( ) [ ] : ::

Token: <DELIM, delimiter_type>
```

## Lexical Analyzer Design

### Using Finite Automata

Regular expressions are converted to DFA for efficient scanning.

**DFA for Identifiers:**

```
         letter/digit/_
            +-----+
            |     |
            v     |
  letter   +---+---+
  -------->| 1 |---+  (accepting state)
           +---+
            ^
            |
  _  -------+
```

**DFA for Numbers (Integer/Float):**

```
                    digit             digit
                  +-------+         +-------+
                  |       |         |       |
                  v       |         v       |
  digit    +---+---+    +---+     +---+---+
  -------->| 1 |-----.->| 2 |---->| 3 |---+
           +---+        +---+     +---+
          (INT)         (need    (FLOAT)
                        digit)

State 1: Integer literal
State 2: After decimal point (need at least one digit)
State 3: Floating point literal
```

**DFA for Relational Operators:**

```
            =
  < -----> (<) -----> (<=)
            |
            | (no =)
            v
           (<)

  > works similarly
  = -----> (=) -----> (==)
```

### Combined DFA Example

```
ASCII State Diagram for Simple Scanner:

        letter              digit
       +------+            +------+
       |      |            |      |
       v      |            v      |
     +---+----+          +---+----+
     | 2 | ID            | 3 | NUM
     +---+               +---+
       ^                   ^
       |                   |
  +----+---+letter    digit|
  | START  |---------------+
  |   1    |
  +----+---+
       |
       | other
       v
     +---+
     | 4 | (recognize single-char tokens)
     +---+
```

## Lexer Implementation

### Manual Implementation (C)

```c
typedef enum {
    TOKEN_ID, TOKEN_NUM, TOKEN_KEYWORD,
    TOKEN_PLUS, TOKEN_MINUS, TOKEN_ASSIGN,
    TOKEN_LPAREN, TOKEN_RPAREN, TOKEN_EOF
} TokenType;

typedef struct {
    TokenType type;
    union {
        int intValue;
        char* stringValue;
    } value;
} Token;

Token getNextToken() {
    skipWhitespace();

    if (isalpha(currentChar)) {
        return scanIdentifier();
    } else if (isdigit(currentChar)) {
        return scanNumber();
    } else if (currentChar == '+') {
        advance();
        return makeToken(TOKEN_PLUS);
    }
    // ... more cases
}

Token scanIdentifier() {
    char buffer[MAX_ID_LEN];
    int i = 0;

    while (isalnum(currentChar) || currentChar == '_') {
        buffer[i++] = currentChar;
        advance();
    }
    buffer[i] = '\0';

    // Check if keyword
    if (isKeyword(buffer))
        return makeToken(TOKEN_KEYWORD);
    else
        return makeIdToken(buffer);
}
```

## LEX/Flex Tool

**LEX** (or Flex) is a lexical analyzer generator that creates scanners from regular expression specifications.

### LEX Program Structure

```lex
%{
/* C declarations */
#include <stdio.h>
int lineNum = 1;
%}

/* Regular definitions */
DIGIT    [0-9]
LETTER   [a-zA-Z]
ID       {LETTER}({LETTER}|{DIGIT})*
NUMBER   {DIGIT}+

%%
/* Rules section */
"if"        { return IF; }
"else"      { return ELSE; }
"while"     { return WHILE; }
{ID}        { return IDENTIFIER; }
{NUMBER}    { return INTEGER; }
"+"         { return PLUS; }
"-"         { return MINUS; }
"*"         { return TIMES; }
"="         { return ASSIGN; }
"=="        { return EQ; }
";"         { return SEMICOLON; }
\n          { lineNum++; }
[ \t]       { /* ignore whitespace */ }
.           { printf("Unknown: %s\n", yytext); }

%%
/* User code */
int main() {
    yylex();
    return 0;
}
```

### LEX Regular Expression Syntax

| Pattern | Meaning |
|---------|---------|
| `x` | Character x |
| `.` | Any character except newline |
| `[xyz]` | Character class (x, y, or z) |
| `[^xyz]` | Any character except x, y, z |
| `[a-z]` | Range (a through z) |
| `r*` | Zero or more r |
| `r+` | One or more r |
| `r?` | Zero or one r |
| `r{n}` | Exactly n occurrences of r |
| `r1|r2` | r1 or r2 |
| `(r)` | Grouping |
| `r1/r2` | r1 when followed by r2 |

### LEX Variables

| Variable | Description |
|----------|-------------|
| `yytext` | Pointer to matched string |
| `yyleng` | Length of matched string |
| `yyin` | Input file pointer |
| `yyout` | Output file pointer |
| `yylineno` | Current line number |

## Handling Special Cases

### 1. Comments

```
// Single line comment
/* Multi-line
   comment */

DFA for /* ... */ comments:

  /     *     other     *     /
[0]-->[1]-->[2]-->[2]-->[3]-->[4]
              ^         |
              +---------+
              (not * or /)
```

**LEX Rule:**
```lex
"/*"([^*]|\*+[^*/])*\*+"/"  { /* ignore */ }
"//".*                       { /* ignore */ }
```

### 2. String Literals

```
"hello world"
"escape: \n \t \\"

DFA:
  "     char    \     char    "
[0]-->[1]-->[1]-->[2]-->[1]-->[3]
      (not ")
```

### 3. Longest Match Rule

When multiple patterns match, LEX uses:
1. **Longest match**: Choose pattern matching most characters
2. **First listed**: If same length, choose first rule

```
Input: "iffy"
Rules:
  "if"    { return IF; }
  {ID}    { return IDENTIFIER; }

Result: "iffy" matches IDENTIFIER (longer than "if")
```

## Input Buffering

### Two-Buffer Scheme

```
+-------------------------+-------------------------+
|        Buffer 1         |        Buffer 2         |
+-------------------------+-------------------------+
         ^                         ^
         |                         |
     lexemeBegin               forward

- lexemeBegin: Start of current lexeme
- forward: Current scanning position

When forward reaches end of Buffer 1, load Buffer 2
When forward reaches end of Buffer 2, load Buffer 1
```

### Sentinel Scheme

Add sentinel character (EOF) at end of each buffer:

```
+-------------------------+---+
|      Buffer Content     |EOF|
+-------------------------+---+

Reduces boundary checks:
  - Only check for EOF (not buffer end)
  - EOF at buffer end triggers buffer reload
  - EOF in source triggers end of input
```

## Error Handling in Lexical Analysis

### Common Lexical Errors

| Error | Example |
|-------|---------|
| Illegal character | `@` in C identifier |
| Malformed number | `123.45.67` |
| Unterminated string | `"hello` |
| Unterminated comment | `/* comment` |
| Invalid escape | `\q` |

### Error Recovery Strategies

1. **Delete character**: Skip illegal character
2. **Insert character**: Add missing quote/delimiter
3. **Replace character**: Fix typos
4. **Transpose**: Swap adjacent characters

```c
void lexicalError(char* message) {
    fprintf(stderr, "Line %d: Lexical error - %s\n",
            lineNum, message);
    // Panic mode: skip to next whitespace or delimiter
    while (!isspace(currentChar) && currentChar != ';')
        advance();
}
```

## Transition Table Implementation

### Transition Table for Scanner

```
      | letter | digit | '.' | '+' | '-' | other
------+--------+-------+-----+-----+-----+-------
  0   |   1    |   2   |  -  |  5  |  6  |   -
  1   |   1    |   1   |  -  |  -  |  -  |  acc(ID)
  2   |   -    |   2   | 3/4 |  -  |  -  |  acc(INT)
  3   |   -    |   4   |  -  |  -  |  -  |  err
  4   |   -    |   4   |  -  |  -  |  -  |  acc(FLOAT)
  5   |   -    |   -   |  -  |  -  |  -  |  acc(PLUS)
  6   |   -    |   -   |  -  |  -  |  -  |  acc(MINUS)

State 0: Start state
State 1: In identifier
State 2: In integer
State 3: After decimal point (need digit)
State 4: In floating point
State 5, 6: Single character operators
```

## Lexical Analyzer Output Example

```
Source Code:
    int main() {
        int x = 10;
        float y = 3.14;
        return x + y;
    }

Token Stream:
    <KEYWORD, "int">
    <ID, "main">
    <LPAREN>
    <RPAREN>
    <LBRACE>
    <KEYWORD, "int">
    <ID, "x">
    <ASSIGN>
    <NUMBER, 10>
    <SEMICOLON>
    <KEYWORD, "float">
    <ID, "y">
    <ASSIGN>
    <NUMBER, 3.14>
    <SEMICOLON>
    <KEYWORD, "return">
    <ID, "x">
    <PLUS>
    <ID, "y">
    <SEMICOLON>
    <RBRACE>
    <EOF>
```

## Previous Year Questions

> **UGC-NET June 2023**: The lexical analyzer uses which technique to recognize tokens?
> a) CFG
> b) Regular expressions and DFA
> c) PDA
> d) Turing Machine
>
> **Solution**: **b) Regular expressions and DFA** - Tokens are defined by regular expressions, implemented using DFA

> **GATE 2022**: What is the relationship between lexeme and token?
>
> **Solution**: A **lexeme** is the actual string in source code, while a **token** is the category it belongs to. Multiple lexemes can produce the same token type (e.g., "count" and "sum" both produce IDENTIFIER tokens).

> **UGC-NET Dec 2022**: In LEX, which variable contains the matched string?
> a) yylval
> b) yytext
> c) yyleng
> d) yylex
>
> **Solution**: **b) yytext** - Contains pointer to matched lexeme. yyleng contains its length.

---

*Add your own notes below:*
