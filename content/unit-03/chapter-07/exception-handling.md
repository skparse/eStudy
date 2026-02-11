---
title: Exception Handling
lastUpdated: 2024-02-10
---

# Exception Handling in C++

**Exception handling** in C++ provides a mechanism to handle runtime errors gracefully, separating error-handling code from normal program logic. It uses `try`, `catch`, and `throw` keywords to detect, signal, and handle exceptional conditions.

---

## Exception Handling Concept

```
EXCEPTION HANDLING FLOW
========================

Normal Flow:                     With Exception:
+--------+                       +--------+
| Code   |                       | try    |
|   |    |                       |   |    |
|   v    |                       |   v    |
| Code   |                       | throw  |---> Exception object
|   |    |                       |        |          |
|   v    |                       +--------+          |
| Code   |                                           v
+--------+                       +--------+    +--------+
                                 | catch  |<---|  match |
                                 | handler|    +--------+
                                 +--------+
                                      |
                                      v
                                 +--------+
                                 |Continue|
                                 +--------+
```

---

## 1. Basic Syntax

```cpp
#include <iostream>
using namespace std;

int main() {
    try {
        // Code that might throw an exception
        int age;
        cout << "Enter age: ";
        cin >> age;

        if (age < 0) {
            throw "Age cannot be negative!";  // Throw C-string
        }
        if (age > 150) {
            throw age;  // Throw integer
        }

        cout << "Valid age: " << age << endl;
    }
    catch (const char* msg) {
        // Handle C-string exceptions
        cerr << "Error: " << msg << endl;
    }
    catch (int value) {
        // Handle integer exceptions
        cerr << "Error: Invalid age value " << value << endl;
    }

    cout << "Program continues after exception handling" << endl;
    return 0;
}
```

---

## 2. Throwing Exceptions

```cpp
#include <iostream>
#include <string>
using namespace std;

// Function that throws exception
double divide(double a, double b) {
    if (b == 0) {
        throw "Division by zero!";  // Throw C-string
    }
    return a / b;
}

// Function that throws different types
void validateInput(int value) {
    if (value < 0) {
        throw -1;  // Throw integer error code
    }
    if (value > 100) {
        throw string("Value out of range");  // Throw string object
    }
    if (value == 0) {
        throw 0.0;  // Throw double
    }
}

int main() {
    try {
        cout << divide(10, 2) << endl;   // 5
        cout << divide(10, 0) << endl;   // Throws exception
    }
    catch (const char* e) {
        cerr << "Exception: " << e << endl;
    }

    return 0;
}
```

---

## 3. Catching Exceptions

### Multiple Catch Blocks

```cpp
#include <iostream>
using namespace std;

void process(int type) {
    switch (type) {
        case 1: throw 100;                    // int
        case 2: throw 3.14;                   // double
        case 3: throw "Error occurred";       // const char*
        case 4: throw 'E';                    // char
    }
}

int main() {
    for (int i = 1; i <= 4; i++) {
        try {
            process(i);
        }
        catch (int e) {
            cout << "Caught int: " << e << endl;
        }
        catch (double e) {
            cout << "Caught double: " << e << endl;
        }
        catch (const char* e) {
            cout << "Caught string: " << e << endl;
        }
        catch (char e) {
            cout << "Caught char: " << e << endl;
        }
    }

    return 0;
}
```

### Catch-All Handler

```cpp
#include <iostream>
using namespace std;

int main() {
    try {
        throw "Unknown exception";
    }
    catch (int e) {
        cout << "Caught int" << endl;
    }
    catch (...) {  // Catch-all handler
        cout << "Caught unknown exception type" << endl;
    }

    return 0;
}
```

---

## 4. Standard Exception Classes

```
STANDARD EXCEPTION HIERARCHY
=============================

                exception
                    |
    +-------+-------+-------+-------+
    |       |       |       |       |
logic_error runtime_error bad_alloc bad_cast bad_typeid
    |           |
    +---+---+   +---+---+
    |   |   |   |   |   |
domain  invalid out_of  overflow underflow range
_error  argument range    _error  _error   _error
```

### Using Standard Exceptions

```cpp
#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

double safeDivide(double a, double b) {
    if (b == 0) {
        throw invalid_argument("Divisor cannot be zero");
    }
    return a / b;
}

int getElement(int arr[], int size, int index) {
    if (index < 0 || index >= size) {
        throw out_of_range("Index " + to_string(index) + " is out of range");
    }
    return arr[index];
}

int main() {
    try {
        cout << safeDivide(10, 0) << endl;
    }
    catch (const invalid_argument& e) {
        cerr << "Invalid argument: " << e.what() << endl;
    }

    try {
        int arr[] = {1, 2, 3, 4, 5};
        cout << getElement(arr, 5, 10) << endl;
    }
    catch (const out_of_range& e) {
        cerr << "Out of range: " << e.what() << endl;
    }

    return 0;
}
```

### Common Standard Exceptions

| Exception | Header | Usage |
|-----------|--------|-------|
| `exception` | `<exception>` | Base class for all exceptions |
| `runtime_error` | `<stdexcept>` | Runtime errors |
| `logic_error` | `<stdexcept>` | Logic errors (programming mistakes) |
| `invalid_argument` | `<stdexcept>` | Invalid function argument |
| `out_of_range` | `<stdexcept>` | Argument out of valid range |
| `overflow_error` | `<stdexcept>` | Arithmetic overflow |
| `underflow_error` | `<stdexcept>` | Arithmetic underflow |
| `bad_alloc` | `<new>` | Memory allocation failure |
| `bad_cast` | `<typeinfo>` | Invalid dynamic_cast |

---

## 5. Custom Exception Classes

```cpp
#include <iostream>
#include <exception>
#include <string>
using namespace std;

// Custom exception class
class MyException : public exception {
private:
    string message;
    int errorCode;

public:
    MyException(const string& msg, int code)
        : message(msg), errorCode(code) {}

    // Override what() method
    const char* what() const noexcept override {
        return message.c_str();
    }

    int getErrorCode() const {
        return errorCode;
    }
};

// More specific exception
class DatabaseException : public MyException {
public:
    DatabaseException(const string& msg)
        : MyException(msg, 500) {}
};

class NetworkException : public MyException {
public:
    NetworkException(const string& msg)
        : MyException(msg, 600) {}
};

void connectToDatabase() {
    throw DatabaseException("Cannot connect to database server");
}

void fetchData() {
    throw NetworkException("Network timeout");
}

int main() {
    try {
        connectToDatabase();
    }
    catch (const DatabaseException& e) {
        cerr << "Database Error [" << e.getErrorCode() << "]: "
             << e.what() << endl;
    }
    catch (const MyException& e) {
        cerr << "Error [" << e.getErrorCode() << "]: "
             << e.what() << endl;
    }

    try {
        fetchData();
    }
    catch (const NetworkException& e) {
        cerr << "Network Error [" << e.getErrorCode() << "]: "
             << e.what() << endl;
    }

    return 0;
}
```

---

## 6. Exception Specifications (noexcept)

```cpp
#include <iostream>
using namespace std;

// Function that doesn't throw exceptions
void safeFunction() noexcept {
    // This function promises not to throw
    cout << "Safe function" << endl;
}

// noexcept with condition
template <typename T>
void process(T value) noexcept(noexcept(value.process())) {
    value.process();
}

// Check if function is noexcept
void mayThrow() {
    throw 1;
}

void willNotThrow() noexcept {
    // ...
}

int main() {
    cout << "safeFunction is noexcept: "
         << noexcept(safeFunction()) << endl;  // 1 (true)

    cout << "mayThrow is noexcept: "
         << noexcept(mayThrow()) << endl;      // 0 (false)

    cout << "willNotThrow is noexcept: "
         << noexcept(willNotThrow()) << endl;  // 1 (true)

    return 0;
}
```

---

## 7. Stack Unwinding

```
STACK UNWINDING
================

When an exception is thrown:
1. Destructor of local objects are called
2. Stack frames are popped
3. Control transfers to matching catch block

void func3() {
    Object c;
    throw exception();  // c's destructor called
}

void func2() {
    Object b;
    func3();            // b's destructor called
}

void func1() {
    Object a;
    func2();            // a's destructor called
}

try {
    func1();
}
catch (...) {
    // Destructors called in order: c, b, a
}
```

```cpp
#include <iostream>
using namespace std;

class Resource {
private:
    string name;

public:
    Resource(const string& n) : name(n) {
        cout << "Resource " << name << " acquired" << endl;
    }

    ~Resource() {
        cout << "Resource " << name << " released" << endl;
    }
};

void level3() {
    Resource r3("C");
    cout << "In level3, about to throw" << endl;
    throw runtime_error("Error in level3");
}

void level2() {
    Resource r2("B");
    cout << "In level2, calling level3" << endl;
    level3();
    cout << "This won't print" << endl;
}

void level1() {
    Resource r1("A");
    cout << "In level1, calling level2" << endl;
    level2();
    cout << "This won't print" << endl;
}

int main() {
    try {
        level1();
    }
    catch (const exception& e) {
        cout << "Caught: " << e.what() << endl;
    }

    cout << "Program continues" << endl;
    return 0;
}

/* Output:
Resource A acquired
In level1, calling level2
Resource B acquired
In level2, calling level3
Resource C acquired
In level3, about to throw
Resource C released
Resource B released
Resource A released
Caught: Error in level3
Program continues
*/
```

---

## 8. Re-throwing Exceptions

```cpp
#include <iostream>
#include <stdexcept>
using namespace std;

void innerFunction() {
    throw runtime_error("Original error");
}

void middleFunction() {
    try {
        innerFunction();
    }
    catch (const exception& e) {
        cout << "middleFunction caught: " << e.what() << endl;
        cout << "Re-throwing..." << endl;
        throw;  // Re-throw the same exception
    }
}

void outerFunction() {
    try {
        middleFunction();
    }
    catch (const exception& e) {
        cout << "outerFunction caught: " << e.what() << endl;
    }
}

int main() {
    outerFunction();
    return 0;
}

/* Output:
middleFunction caught: Original error
Re-throwing...
outerFunction caught: Original error
*/
```

---

## 9. Exception Safety Guarantees

```
EXCEPTION SAFETY LEVELS
========================

1. NO-THROW GUARANTEE (noexcept)
   - Operation will never throw
   - Required for destructors, swap, move

2. STRONG GUARANTEE (Commit or Rollback)
   - If exception thrown, state is unchanged
   - Like database transactions

3. BASIC GUARANTEE (No Leaks)
   - If exception thrown, no resource leaks
   - Objects remain in valid (but unspecified) state

4. NO GUARANTEE
   - Resources may leak
   - Objects may be in invalid state
```

### RAII for Exception Safety

```cpp
#include <iostream>
#include <memory>
using namespace std;

// RAII - Resource Acquisition Is Initialization
class FileHandle {
private:
    FILE* file;

public:
    FileHandle(const char* filename, const char* mode) {
        file = fopen(filename, mode);
        if (!file) {
            throw runtime_error("Cannot open file");
        }
        cout << "File opened" << endl;
    }

    ~FileHandle() {
        if (file) {
            fclose(file);
            cout << "File closed" << endl;
        }
    }

    // Prevent copying
    FileHandle(const FileHandle&) = delete;
    FileHandle& operator=(const FileHandle&) = delete;
};

void processFile() {
    FileHandle fh("data.txt", "r");  // File opened
    // Even if exception thrown here, destructor will close file
    throw runtime_error("Processing error");
}

int main() {
    try {
        processFile();
    }
    catch (const exception& e) {
        cout << "Caught: " << e.what() << endl;
    }

    return 0;
}
```

---

## 10. Best Practices

```cpp
#include <iostream>
#include <stdexcept>
#include <memory>
using namespace std;

// 1. Catch by const reference
void good1() {
    try {
        throw runtime_error("Error");
    }
    catch (const exception& e) {  // Good: catch by const reference
        cerr << e.what() << endl;
    }
}

// 2. Order catch blocks from specific to general
void good2() {
    try {
        throw out_of_range("Out of range");
    }
    catch (const out_of_range& e) {    // Specific first
        cerr << "Out of range: " << e.what() << endl;
    }
    catch (const logic_error& e) {      // More general
        cerr << "Logic error: " << e.what() << endl;
    }
    catch (const exception& e) {        // Most general
        cerr << "Exception: " << e.what() << endl;
    }
    catch (...) {                       // Catch-all last
        cerr << "Unknown exception" << endl;
    }
}

// 3. Use RAII for resource management
void good3() {
    auto ptr = make_unique<int>(42);  // Automatically deleted
    // Even if exception thrown, memory is freed
}

// 4. Don't throw in destructors
class Good {
public:
    ~Good() noexcept {  // Destructors should be noexcept
        try {
            // Cleanup that might throw
        }
        catch (...) {
            // Handle internally, don't rethrow
        }
    }
};
```

---

## Quick Reference Table

| Keyword | Purpose |
|---------|---------|
| `try` | Begin block that may throw |
| `catch` | Handle exception |
| `throw` | Signal an exception |
| `throw;` | Re-throw current exception |
| `noexcept` | Specify function won't throw |
| `what()` | Get exception message |
| `catch (...)` | Catch all exceptions |

---

## Exam Tips

1. **Exception Flow**: When exception is thrown, control transfers to nearest matching catch block. If no match in current function, stack unwinding occurs.

2. **Catch Order**: More derived exception types must be caught before base types. Put `catch (...)` last.

3. **Stack Unwinding**: Destructors of all local objects are called in reverse order of construction.

4. **Standard Exceptions**: Know the hierarchy - `exception` is the base, `logic_error` and `runtime_error` are common bases.

5. **what() Method**: Returns `const char*` describing the exception. Override in custom exceptions.

6. **noexcept**: Modern replacement for deprecated throw specifications. Destructors are implicitly `noexcept`.

7. **Re-throwing**: Use `throw;` (without operand) to re-throw current exception, preserving its type.

8. **RAII Pattern**: Use objects with destructors to manage resources - ensures cleanup even when exceptions occur.

9. **Best Practices**:
   - Catch by const reference
   - Never throw from destructors
   - Use standard exception classes when possible
   - Prefer RAII over manual resource management

10. **Exception vs Error Codes**:
    - Exceptions: For exceptional conditions, cleaner code
    - Error codes: For expected failures, no overhead
