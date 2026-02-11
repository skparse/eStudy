---
title: Preprocessors
lastUpdated: 2024-02-10
---

# Preprocessors in C

The **C preprocessor** is a text processing tool that runs before the actual compilation begins. It handles directives that start with `#` and performs operations like file inclusion, macro expansion, and conditional compilation.

---

## Compilation Process

```
COMPILATION STAGES
===================

Source Code (.c)
      |
      v
+------------------+
|  PREPROCESSOR    |  - Process #include, #define, #ifdef
|  (cpp)           |  - Remove comments
+------------------+  - Expand macros
      |
      v
Preprocessed Code (.i)
      |
      v
+------------------+
|    COMPILER      |  - Syntax analysis
|    (cc1)         |  - Code generation
+------------------+
      |
      v
Assembly Code (.s)
      |
      v
+------------------+
|   ASSEMBLER      |  - Convert to machine code
|   (as)           |
+------------------+
      |
      v
Object Code (.o)
      |
      v
+------------------+
|    LINKER        |  - Link with libraries
|    (ld)          |  - Resolve external references
+------------------+
      |
      v
Executable (.exe)
```

---

## 1. #include Directive

```c
// Include standard library headers (searches system directories)
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Include user-defined headers (searches current directory first)
#include "myheader.h"
#include "utils/helper.h"
```

```
INCLUDE SEARCH PATHS
=====================

#include <header.h>
- Searches system directories only
- /usr/include, compiler-specific paths

#include "header.h"
- Searches current directory FIRST
- Then searches system directories


    #include "myfile.h"
           |
           v
    +------------------+
    | Current directory|  Found? --> Use it
    +------------------+
           |
           | Not found
           v
    +------------------+
    | System directories| Found? --> Use it
    +------------------+
           |
           | Not found
           v
        ERROR
```

### Header Guards

```c
// myheader.h - Prevent multiple inclusion

#ifndef MYHEADER_H    // If not defined
#define MYHEADER_H    // Define it

// Header content
struct MyStruct {
    int value;
};

void myFunction(void);

#endif  // MYHEADER_H

// Modern alternative (non-standard but widely supported)
#pragma once
```

---

## 2. #define - Macro Definitions

### Object-like Macros (Constants)

```c
// Syntax: #define NAME replacement_text

#define PI 3.14159
#define MAX_SIZE 100
#define TRUE 1
#define FALSE 0
#define NEWLINE '\n'
#define MESSAGE "Hello, World!"

// Usage
float area = PI * radius * radius;
int array[MAX_SIZE];
```

### Function-like Macros

```c
// Syntax: #define NAME(params) replacement_text

#define SQUARE(x) ((x) * (x))
#define MAX(a, b) ((a) > (b) ? (a) : (b))
#define MIN(a, b) ((a) < (b) ? (a) : (b))
#define ABS(x) ((x) < 0 ? -(x) : (x))
#define IS_EVEN(n) ((n) % 2 == 0)

// Usage
int sq = SQUARE(5);        // ((5) * (5)) = 25
int max = MAX(10, 20);     // ((10) > (20) ? (10) : (20)) = 20
```

### Why Parentheses Matter

```c
#define SQUARE_BAD(x) x * x
#define SQUARE_GOOD(x) ((x) * (x))

int a = SQUARE_BAD(2 + 3);   // 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11 (WRONG!)
int b = SQUARE_GOOD(2 + 3);  // ((2 + 3) * (2 + 3)) = 25 (CORRECT)

// Always wrap:
// 1. Each parameter in parentheses
// 2. Entire expression in parentheses
```

### Multi-line Macros

```c
// Use backslash (\) to continue on next line
#define SWAP(a, b) do { \
    int temp = (a);     \
    (a) = (b);          \
    (b) = temp;         \
} while(0)

// The do-while(0) trick:
// - Creates a block scope
// - Requires semicolon after use
// - Works correctly in if-else

// Usage:
int x = 5, y = 10;
SWAP(x, y);  // Now x=10, y=5
```

---

## 3. Special Macro Operators

### Stringification (#)

```c
// # operator converts argument to string literal

#define STRINGIFY(x) #x
#define PRINT_VAR(x) printf(#x " = %d\n", x)

int age = 25;
printf("%s\n", STRINGIFY(Hello World));  // "Hello World"
PRINT_VAR(age);  // printf("age" " = %d\n", age); --> "age = 25"
```

### Token Pasting (##)

```c
// ## operator concatenates tokens

#define CONCAT(a, b) a ## b
#define MAKE_FUNC(name) void func_ ## name()

int xy = 100;
printf("%d\n", CONCAT(x, y));  // printf("%d\n", xy); --> 100

MAKE_FUNC(test) {  // Creates: void func_test()
    printf("Test function\n");
}

// Useful for generating variable/function names
#define VAR(n) var ## n
int VAR(1) = 10;  // int var1 = 10;
int VAR(2) = 20;  // int var2 = 20;
```

### Variadic Macros

```c
// __VA_ARGS__ for variable number of arguments

#define DEBUG_PRINT(fmt, ...) printf("DEBUG: " fmt "\n", __VA_ARGS__)
#define LOG(fmt, ...) fprintf(stderr, "[LOG] " fmt "\n", ##__VA_ARGS__)

DEBUG_PRINT("Value is %d", 42);  // DEBUG: Value is 42
DEBUG_PRINT("x=%d, y=%d", 10, 20);  // DEBUG: x=10, y=20

// ## before __VA_ARGS__ removes comma if no args (GCC extension)
LOG("Simple message");  // Works even without additional args
```

---

## 4. #undef - Undefine Macros

```c
#define SIZE 100

// ... use SIZE ...

#undef SIZE  // Undefine SIZE

#define SIZE 200  // Redefine with different value

// Common use: disable a macro temporarily
#undef assert  // Disable assert macro
```

---

## 5. Conditional Compilation

```
CONDITIONAL COMPILATION DIRECTIVES
===================================

#if       - If expression is true (non-zero)
#ifdef    - If macro is defined
#ifndef   - If macro is NOT defined
#elif     - Else if
#else     - Else
#endif    - End of conditional block
```

### Basic Conditional Compilation

```c
#define DEBUG 1
#define VERSION 2

#if DEBUG
    printf("Debug mode enabled\n");
#endif

#if VERSION == 1
    printf("Version 1\n");
#elif VERSION == 2
    printf("Version 2\n");
#else
    printf("Unknown version\n");
#endif
```

### #ifdef / #ifndef

```c
// Check if macro is defined
#ifdef DEBUG
    printf("Debugging enabled\n");
#endif

// Check if macro is NOT defined
#ifndef BUFFER_SIZE
    #define BUFFER_SIZE 1024
#endif

// Equivalent using #if defined()
#if defined(DEBUG)
    printf("Debug mode\n");
#endif

#if !defined(BUFFER_SIZE)
    #define BUFFER_SIZE 1024
#endif

// Combine conditions
#if defined(DEBUG) && defined(VERBOSE)
    printf("Verbose debugging\n");
#endif
```

### Platform-Specific Code

```c
// Compiler/platform detection
#if defined(_WIN32) || defined(_WIN64)
    #include <windows.h>
    #define PLATFORM "Windows"
#elif defined(__linux__)
    #include <unistd.h>
    #define PLATFORM "Linux"
#elif defined(__APPLE__)
    #include <TargetConditionals.h>
    #define PLATFORM "macOS"
#else
    #define PLATFORM "Unknown"
#endif

// Compiler-specific
#ifdef __GNUC__
    // GCC-specific code
#endif

#ifdef _MSC_VER
    // Microsoft Visual C++ specific code
#endif
```

---

## 6. Predefined Macros

| Macro | Description | Example Value |
|-------|-------------|---------------|
| `__FILE__` | Current filename | "main.c" |
| `__LINE__` | Current line number | 42 |
| `__DATE__` | Compilation date | "Feb 10 2024" |
| `__TIME__` | Compilation time | "14:30:25" |
| `__STDC__` | 1 if standard conforming | 1 |
| `__func__` | Current function name | "main" |

```c
#include <stdio.h>

#define LOG_ERROR(msg) \
    fprintf(stderr, "ERROR [%s:%d] %s(): %s\n", \
            __FILE__, __LINE__, __func__, msg)

void processData() {
    LOG_ERROR("Invalid data");
    // Output: ERROR [main.c:10] processData(): Invalid data
}

int main() {
    printf("Compiled on %s at %s\n", __DATE__, __TIME__);
    processData();
    return 0;
}
```

---

## 7. #error and #warning

```c
// Generate compilation error
#if !defined(CONFIG_FILE)
    #error "CONFIG_FILE must be defined!"
#endif

// Generate warning (GCC extension)
#if BUFFER_SIZE < 256
    #warning "Buffer size is small, consider increasing"
#endif

// Version check
#if __STDC_VERSION__ < 199901L
    #error "C99 or later required"
#endif
```

---

## 8. #pragma Directive

```c
// #pragma - Implementation-specific directives

// Disable specific warning (MSVC)
#pragma warning(disable: 4996)

// Pack structure without padding
#pragma pack(push, 1)
struct PackedStruct {
    char a;
    int b;
};
#pragma pack(pop)

// Prevent multiple inclusion (widely supported)
#pragma once

// GCC-specific: optimize function
#pragma GCC optimize("O3")

// Mark code region (for IDE)
#pragma region MyCode
// ... code ...
#pragma endregion
```

---

## 9. Macro vs Function Comparison

```
MACRO vs FUNCTION
==================

+------------------+------------------+
|      MACRO       |     FUNCTION     |
+------------------+------------------+
| Text substitution| Actual code call |
| No type checking | Type checking    |
| Faster (inline)  | Call overhead    |
| Code size grows  | Code reused      |
| No recursion     | Supports recursion|
| Side effects     | Safe evaluation  |
+------------------+------------------+

SIDE EFFECT EXAMPLE:
#define SQUARE(x) ((x) * (x))

int i = 5;
int s = SQUARE(i++);  // ((i++) * (i++)) = 5 * 6 = 30 (undefined behavior!)

// Function is safer:
int square(int x) { return x * x; }
int s = square(i++);  // 25, then i becomes 6
```

### When to Use Macros vs Functions

| Use Macros For | Use Functions For |
|----------------|-------------------|
| Simple constants | Complex logic |
| Type-generic code | Type-specific code |
| Debug/logging | Recursive operations |
| Conditional compilation | Large code blocks |
| Inline performance-critical | Code that needs debugging |

---

## 10. Complete Example

```c
// config.h
#ifndef CONFIG_H
#define CONFIG_H

// Platform detection
#if defined(_WIN32)
    #define PLATFORM_WINDOWS
    #define PATH_SEPARATOR '\\'
#else
    #define PLATFORM_UNIX
    #define PATH_SEPARATOR '/'
#endif

// Build configuration
#ifndef DEBUG
    #define DEBUG 0
#endif

// Version info
#define VERSION_MAJOR 1
#define VERSION_MINOR 2
#define VERSION_PATCH 3
#define VERSION_STRING "1.2.3"

// Utility macros
#define ARRAY_SIZE(arr) (sizeof(arr) / sizeof((arr)[0]))
#define UNUSED(x) (void)(x)

// Debug macros
#if DEBUG
    #define DEBUG_PRINT(fmt, ...) \
        fprintf(stderr, "[DEBUG %s:%d] " fmt "\n", \
                __FILE__, __LINE__, ##__VA_ARGS__)
    #define ASSERT(cond) \
        do { \
            if (!(cond)) { \
                fprintf(stderr, "Assertion failed: %s\n", #cond); \
                abort(); \
            } \
        } while(0)
#else
    #define DEBUG_PRINT(fmt, ...)
    #define ASSERT(cond)
#endif

#endif // CONFIG_H
```

```c
// main.c
#include <stdio.h>
#include <stdlib.h>
#include "config.h"

int main() {
    printf("Platform: ");
    #ifdef PLATFORM_WINDOWS
        printf("Windows\n");
    #else
        printf("Unix-like\n");
    #endif

    printf("Version: %s\n", VERSION_STRING);
    printf("Compiled: %s %s\n", __DATE__, __TIME__);

    int numbers[] = {1, 2, 3, 4, 5};
    printf("Array size: %zu\n", ARRAY_SIZE(numbers));

    DEBUG_PRINT("This is a debug message");
    ASSERT(1 == 1);

    return 0;
}
```

---

## Quick Reference Table

| Directive | Purpose |
|-----------|---------|
| `#include <file>` | Include system header |
| `#include "file"` | Include user header |
| `#define NAME value` | Define constant |
| `#define NAME(x) expr` | Define function macro |
| `#undef NAME` | Undefine macro |
| `#if expr` | Conditional if expression true |
| `#ifdef NAME` | If macro is defined |
| `#ifndef NAME` | If macro is not defined |
| `#elif expr` | Else if |
| `#else` | Else |
| `#endif` | End conditional |
| `#error msg` | Generate error |
| `#warning msg` | Generate warning |
| `#pragma` | Implementation-specific |
| `#` | Stringification |
| `##` | Token concatenation |

---

## Exam Tips

1. **Preprocessing vs Compilation**: Preprocessor runs BEFORE compilation. It does text substitution.

2. **#include Difference**:
   - `<header>`: System directories only
   - `"header"`: Current directory first, then system

3. **Macro Parentheses**: ALWAYS use parentheses around parameters and entire expression to avoid operator precedence issues.

4. **Side Effects in Macros**: Arguments may be evaluated multiple times. Avoid `i++` in macro arguments.

5. **Header Guards**: Use `#ifndef/#define/#endif` to prevent multiple inclusion. Know the pattern.

6. **Predefined Macros**: `__FILE__`, `__LINE__`, `__DATE__`, `__TIME__` are commonly tested.

7. **Conditional Compilation**:
   - `#ifdef X` is equivalent to `#if defined(X)`
   - `#ifndef X` is equivalent to `#if !defined(X)`

8. **Token Operators**:
   - `#x` converts x to string "x"
   - `a##b` concatenates to `ab`

9. **Macro vs Function**:
   - Macro: No type checking, inline expansion, potential side effects
   - Function: Type safe, single evaluation, debugging support

10. **Common Pitfall**: Forgetting semicolon behavior in macros. The do-while(0) trick handles this.
