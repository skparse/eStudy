---
title: Templates
lastUpdated: 2024-02-10
---

# Templates in C++

**Templates** enable generic programming in C++, allowing functions and classes to operate with different data types without rewriting code for each type. Templates are a powerful compile-time feature that provides type safety while maintaining code reusability.

---

## Template Concept

```
TEMPLATES - GENERIC PROGRAMMING
================================

WITHOUT TEMPLATES:
int maxInt(int a, int b) { return (a > b) ? a : b; }
float maxFloat(float a, float b) { return (a > b) ? a : b; }
double maxDouble(double a, double b) { return (a > b) ? a : b; }

WITH TEMPLATES:
template<typename T>
T max(T a, T b) { return (a > b) ? a : b; }

// Works with any type!
max(10, 20);        // int
max(3.14, 2.71);    // double
max('a', 'z');      // char
```

---

## 1. Function Templates

### Basic Syntax

```cpp
#include <iostream>
using namespace std;

// Function template declaration
template <typename T>    // or: template <class T>
T maximum(T a, T b) {
    return (a > b) ? a : b;
}

// Template with multiple type parameters
template <typename T1, typename T2>
void display(T1 a, T2 b) {
    cout << "First: " << a << ", Second: " << b << endl;
}

int main() {
    // Implicit type deduction
    cout << maximum(10, 20) << endl;        // int, outputs 20
    cout << maximum(3.5, 2.1) << endl;      // double, outputs 3.5
    cout << maximum('x', 'a') << endl;      // char, outputs x

    // Explicit type specification
    cout << maximum<int>(10, 20) << endl;
    cout << maximum<double>(3.5, 2.1) << endl;

    // Mixed types
    display(10, 3.14);           // T1=int, T2=double
    display("Hello", 100);       // T1=const char*, T2=int

    return 0;
}
```

### Function Template with Multiple Parameters

```cpp
#include <iostream>
using namespace std;

// Swap function template
template <typename T>
void swap(T& a, T& b) {
    T temp = a;
    a = b;
    b = temp;
}

// Array operations template
template <typename T, int SIZE>
T arraySum(T (&arr)[SIZE]) {
    T sum = 0;
    for (int i = 0; i < SIZE; i++) {
        sum += arr[i];
    }
    return sum;
}

// Template with default type
template <typename T = int>
T add(T a, T b) {
    return a + b;
}

int main() {
    int x = 10, y = 20;
    swap(x, y);
    cout << "x = " << x << ", y = " << y << endl;  // x = 20, y = 10

    int arr[] = {1, 2, 3, 4, 5};
    cout << "Sum: " << arraySum(arr) << endl;  // 15

    cout << add(5, 3) << endl;        // Uses default int
    cout << add<double>(5.5, 3.2) << endl;  // Explicit double

    return 0;
}
```

---

## 2. Class Templates

```cpp
#include <iostream>
using namespace std;

// Class template
template <typename T>
class Box {
private:
    T value;

public:
    Box(T v) : value(v) {}

    T getValue() const { return value; }
    void setValue(T v) { value = v; }

    void display() const {
        cout << "Value: " << value << endl;
    }
};

int main() {
    // Create objects of different types
    Box<int> intBox(100);
    Box<double> doubleBox(3.14);
    Box<string> stringBox("Hello");

    intBox.display();      // Value: 100
    doubleBox.display();   // Value: 3.14
    stringBox.display();   // Value: Hello

    return 0;
}
```

### Class Template with Multiple Parameters

```cpp
#include <iostream>
using namespace std;

// Template with multiple type parameters
template <typename T1, typename T2>
class Pair {
private:
    T1 first;
    T2 second;

public:
    Pair(T1 f, T2 s) : first(f), second(s) {}

    T1 getFirst() const { return first; }
    T2 getSecond() const { return second; }

    void display() const {
        cout << "(" << first << ", " << second << ")" << endl;
    }
};

// Template with non-type parameter
template <typename T, int SIZE>
class Array {
private:
    T arr[SIZE];

public:
    void set(int index, T value) {
        if (index >= 0 && index < SIZE)
            arr[index] = value;
    }

    T get(int index) const {
        return (index >= 0 && index < SIZE) ? arr[index] : T();
    }

    int size() const { return SIZE; }
};

int main() {
    Pair<string, int> student("Alice", 101);
    student.display();  // (Alice, 101)

    Pair<int, double> point(10, 20.5);
    point.display();    // (10, 20.5)

    Array<int, 5> arr;
    for (int i = 0; i < 5; i++) {
        arr.set(i, i * 10);
    }
    for (int i = 0; i < arr.size(); i++) {
        cout << arr.get(i) << " ";  // 0 10 20 30 40
    }
    cout << endl;

    return 0;
}
```

---

## 3. Template Specialization

```
TEMPLATE SPECIALIZATION
========================

Generic Template:
template<typename T> class Container { ... };

Full Specialization (specific type):
template<> class Container<char*> { ... };

Partial Specialization (pointer types):
template<typename T> class Container<T*> { ... };
```

### Full Specialization

```cpp
#include <iostream>
#include <cstring>
using namespace std;

// Generic template
template <typename T>
class Printer {
public:
    void print(T value) {
        cout << "Generic: " << value << endl;
    }
};

// Full specialization for char*
template <>
class Printer<char*> {
public:
    void print(char* value) {
        cout << "C-String: " << value << " (length: " << strlen(value) << ")" << endl;
    }
};

// Full specialization for bool
template <>
class Printer<bool> {
public:
    void print(bool value) {
        cout << "Boolean: " << (value ? "true" : "false") << endl;
    }
};

int main() {
    Printer<int> p1;
    Printer<char*> p2;
    Printer<bool> p3;

    p1.print(42);           // Generic: 42
    p2.print("Hello");      // C-String: Hello (length: 5)
    p3.print(true);         // Boolean: true

    return 0;
}
```

### Partial Specialization

```cpp
#include <iostream>
using namespace std;

// Primary template
template <typename T1, typename T2>
class Pair {
public:
    void info() {
        cout << "Generic Pair<T1, T2>" << endl;
    }
};

// Partial specialization: both types are same
template <typename T>
class Pair<T, T> {
public:
    void info() {
        cout << "Partial specialization: Pair<T, T>" << endl;
    }
};

// Partial specialization: second type is int
template <typename T>
class Pair<T, int> {
public:
    void info() {
        cout << "Partial specialization: Pair<T, int>" << endl;
    }
};

// Partial specialization: both are pointers
template <typename T1, typename T2>
class Pair<T1*, T2*> {
public:
    void info() {
        cout << "Partial specialization: Pair<T1*, T2*>" << endl;
    }
};

int main() {
    Pair<char, double> p1;
    Pair<int, int> p2;
    Pair<double, int> p3;
    Pair<int*, char*> p4;

    p1.info();  // Generic Pair<T1, T2>
    p2.info();  // Partial specialization: Pair<T, T>
    p3.info();  // Partial specialization: Pair<T, int>
    p4.info();  // Partial specialization: Pair<T1*, T2*>

    return 0;
}
```

---

## 4. Member Function Templates

```cpp
#include <iostream>
using namespace std;

class Converter {
public:
    // Member function template
    template <typename T>
    T convert(double value) {
        return static_cast<T>(value);
    }
};

// Class with template member function
template <typename T>
class Container {
private:
    T value;

public:
    Container(T v) : value(v) {}

    // Template member function (different from class template parameter)
    template <typename U>
    void assignFrom(const Container<U>& other) {
        value = static_cast<T>(other.getValue());
    }

    T getValue() const { return value; }
};

int main() {
    Converter conv;
    cout << conv.convert<int>(3.14) << endl;     // 3
    cout << conv.convert<float>(3.14) << endl;   // 3.14

    Container<double> dc(3.14);
    Container<int> ic(0);
    ic.assignFrom(dc);
    cout << ic.getValue() << endl;  // 3

    return 0;
}
```

---

## 5. Template Stack Example

```cpp
#include <iostream>
using namespace std;

template <typename T, int MAX_SIZE = 100>
class Stack {
private:
    T data[MAX_SIZE];
    int top;

public:
    Stack() : top(-1) {}

    bool isEmpty() const { return top == -1; }
    bool isFull() const { return top == MAX_SIZE - 1; }

    void push(T value) {
        if (isFull()) {
            cout << "Stack Overflow!" << endl;
            return;
        }
        data[++top] = value;
    }

    T pop() {
        if (isEmpty()) {
            cout << "Stack Underflow!" << endl;
            return T();  // Return default value
        }
        return data[top--];
    }

    T peek() const {
        if (isEmpty()) {
            cout << "Stack is empty!" << endl;
            return T();
        }
        return data[top];
    }

    int size() const { return top + 1; }
};

int main() {
    // Integer stack
    Stack<int, 10> intStack;
    intStack.push(10);
    intStack.push(20);
    intStack.push(30);

    cout << "Int Stack - Top: " << intStack.peek() << endl;  // 30
    cout << "Popped: " << intStack.pop() << endl;            // 30
    cout << "Size: " << intStack.size() << endl;             // 2

    // String stack with default size
    Stack<string> stringStack;
    stringStack.push("Hello");
    stringStack.push("World");

    while (!stringStack.isEmpty()) {
        cout << stringStack.pop() << " ";  // World Hello
    }
    cout << endl;

    return 0;
}
```

---

## 6. Template Type Traits (Advanced)

```cpp
#include <iostream>
#include <type_traits>
using namespace std;

// Custom type trait
template <typename T>
struct IsPointer {
    static const bool value = false;
};

template <typename T>
struct IsPointer<T*> {
    static const bool value = true;
};

// Using type traits
template <typename T>
void processValue(T value) {
    if (is_integral<T>::value) {
        cout << "Integral type: " << value << endl;
    } else if (is_floating_point<T>::value) {
        cout << "Floating point: " << value << endl;
    } else {
        cout << "Other type" << endl;
    }
}

int main() {
    cout << "IsPointer<int>: " << IsPointer<int>::value << endl;    // 0
    cout << "IsPointer<int*>: " << IsPointer<int*>::value << endl;  // 1

    processValue(42);      // Integral type: 42
    processValue(3.14);    // Floating point: 3.14
    processValue("hello"); // Other type

    return 0;
}
```

---

## 7. Variadic Templates (C++11)

```cpp
#include <iostream>
using namespace std;

// Base case: no arguments
void print() {
    cout << endl;
}

// Recursive variadic template
template <typename T, typename... Args>
void print(T first, Args... rest) {
    cout << first << " ";
    print(rest...);  // Recursive call with remaining arguments
}

// Sum of arbitrary number of arguments
template <typename T>
T sum(T value) {
    return value;
}

template <typename T, typename... Args>
T sum(T first, Args... rest) {
    return first + sum(rest...);
}

int main() {
    print(1, 2.5, "hello", 'A');  // 1 2.5 hello A

    cout << "Sum: " << sum(1, 2, 3, 4, 5) << endl;     // 15
    cout << "Sum: " << sum(1.5, 2.5, 3.5) << endl;     // 7.5

    return 0;
}
```

---

## Template Compilation Model

```
TEMPLATE INSTANTIATION
=======================

SOURCE CODE:
template<typename T>
T add(T a, T b) { return a + b; }

int main() {
    add(1, 2);      // Instantiate: int add(int, int)
    add(1.5, 2.5);  // Instantiate: double add(double, double)
}

COMPILER GENERATES:
int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }

NOTE:
- Templates are compiled when instantiated
- Definition must be visible at point of use
- Usually placed in header files
```

---

## Quick Reference Table

| Concept | Syntax |
|---------|--------|
| Function template | `template<typename T> T func(T a)` |
| Class template | `template<typename T> class Name { }` |
| Multiple parameters | `template<typename T1, typename T2>` |
| Non-type parameter | `template<typename T, int N>` |
| Default parameter | `template<typename T = int>` |
| Full specialization | `template<> class Name<int> { }` |
| Partial specialization | `template<typename T> class Name<T*> { }` |
| Member template | `template<typename U> void func(U val)` |
| Variadic template | `template<typename... Args>` |

---

## Exam Tips

1. **Template Syntax**: Use either `typename` or `class` for type parameters - they are interchangeable in template declarations.

2. **Type Deduction**: Compiler can deduce template arguments from function arguments. For class templates (before C++17), explicit specification is required.

3. **Template Specialization**:
   - Full specialization: `template<>` for specific type
   - Partial specialization: Only for class templates, not function templates

4. **Template Instantiation**: Templates are compiled only when used. Each unique type creates a separate instantiation.

5. **Where to Put Templates**: Template definitions should be in header files because the compiler needs the full definition at the point of instantiation.

6. **Non-type Parameters**: Can be integral types, pointers, references, or enumerations. Cannot be floating-point or class types (until C++20).

7. **Default Template Arguments**: Allowed for both function templates (C++11) and class templates.

8. **SFINAE**: "Substitution Failure Is Not An Error" - if template argument substitution fails, compiler tries other overloads.

9. **Common Use Cases**:
   - Container classes (vector, list, stack)
   - Smart pointers
   - Function wrappers
   - Mathematical operations on different types

10. **STL**: Standard Template Library is built entirely on templates - vector<T>, map<K,V>, algorithms like sort(), etc.
