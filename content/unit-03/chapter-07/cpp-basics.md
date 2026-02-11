---
title: C++ Basics
lastUpdated: 2024-02-10
---

# C++ Basics

**C++** is a powerful, general-purpose programming language developed by Bjarne Stroustrup at Bell Labs starting in 1979. It extends C with object-oriented features and has become one of the most widely used languages for system programming, game development, and performance-critical applications.

---

## C++ vs C

```
C++ EXTENSIONS OVER C
======================

+------------------+     +------------------+
|        C         |     |       C++        |
+------------------+     +------------------+
| Procedural       |     | Multi-paradigm   |
| Functions        |     | Classes/Objects  |
| Structs (data)   |     | Encapsulation    |
| Manual memory    |     | Constructors/    |
|                  |     | Destructors      |
| printf/scanf     |     | cout/cin         |
+------------------+     +------------------+

C++ adds:
- Classes and Objects
- Inheritance and Polymorphism
- Function/Operator Overloading
- References
- Exception Handling
- Templates (Generic Programming)
- Namespaces
- Standard Template Library (STL)
```

---

## 1. Basic Program Structure

```cpp
// Standard C++ headers (no .h extension)
#include <iostream>   // Input/Output
#include <string>     // String class
#include <vector>     // Dynamic array

using namespace std;  // Use standard namespace

// Class declaration
class MyClass {
    // Class members
};

// Function declarations
void myFunction();

// Main function
int main() {
    cout << "Hello, C++!" << endl;
    return 0;
}
```

### Input/Output

```cpp
#include <iostream>
using namespace std;

int main() {
    // Output
    cout << "Enter your name: ";

    // Input
    string name;
    cin >> name;  // Reads until whitespace

    // getline for full line
    cin.ignore();  // Clear newline from buffer
    string fullName;
    getline(cin, fullName);

    // Output with formatting
    int age = 25;
    cout << "Name: " << name << ", Age: " << age << endl;

    // cerr for error messages
    cerr << "Error message" << endl;

    return 0;
}
```

---

## 2. Classes and Objects

```
CLASS STRUCTURE
================

+----------------------------------+
|           class Name             |
+----------------------------------+
| private:                         |  <- Default access
|   Data members (attributes)      |
|   Private helper functions       |
+----------------------------------+
| protected:                       |  <- Accessible by derived
|   Protected members              |
+----------------------------------+
| public:                          |  <- Accessible by all
|   Constructor(s)                 |
|   Destructor                     |
|   Public methods (interface)     |
+----------------------------------+
```

### Class Definition Example

```cpp
#include <iostream>
#include <string>
using namespace std;

class Student {
private:
    // Data members (attributes)
    int rollNo;
    string name;
    float marks;

public:
    // Default constructor
    Student() {
        rollNo = 0;
        name = "Unknown";
        marks = 0.0;
    }

    // Parameterized constructor
    Student(int r, string n, float m) {
        rollNo = r;
        name = n;
        marks = m;
    }

    // Member functions (methods)
    void display() {
        cout << "Roll No: " << rollNo << endl;
        cout << "Name: " << name << endl;
        cout << "Marks: " << marks << endl;
    }

    // Getter and Setter
    int getRollNo() { return rollNo; }
    void setRollNo(int r) { rollNo = r; }

    // Destructor
    ~Student() {
        cout << "Destructor called for " << name << endl;
    }
};

int main() {
    // Creating objects
    Student s1;                           // Default constructor
    Student s2(101, "Alice", 85.5);       // Parameterized constructor
    Student s3 = Student(102, "Bob", 90); // Another way

    s1.display();
    s2.display();

    // Using setter
    s1.setRollNo(100);
    cout << "Roll No: " << s1.getRollNo() << endl;

    return 0;
}
```

---

## 3. Access Specifiers

```
ACCESS SPECIFIERS
==================

+----------+----------+----------+----------+
| Specifier| Class    | Derived  | Outside  |
+----------+----------+----------+----------+
| private  |   Yes    |    No    |    No    |
| protected|   Yes    |   Yes    |    No    |
| public   |   Yes    |   Yes    |   Yes    |
+----------+----------+----------+----------+

Default access:
- class: private
- struct: public
```

```cpp
class Example {
private:
    int privateVar;    // Only accessible within class

protected:
    int protectedVar;  // Accessible in class and derived classes

public:
    int publicVar;     // Accessible everywhere

    void accessDemo() {
        privateVar = 1;    // OK - same class
        protectedVar = 2;  // OK - same class
        publicVar = 3;     // OK - same class
    }
};

int main() {
    Example obj;
    // obj.privateVar = 1;   // ERROR - private
    // obj.protectedVar = 2; // ERROR - protected
    obj.publicVar = 3;       // OK - public
    return 0;
}
```

---

## 4. Constructors

```
TYPES OF CONSTRUCTORS
======================

1. DEFAULT CONSTRUCTOR
   - No parameters
   - Initializes with default values

2. PARAMETERIZED CONSTRUCTOR
   - Takes parameters
   - Initializes with given values

3. COPY CONSTRUCTOR
   - Takes reference to same class object
   - Creates copy of existing object

4. MOVE CONSTRUCTOR (C++11)
   - Takes rvalue reference
   - Transfers ownership of resources
```

```cpp
#include <iostream>
#include <cstring>
using namespace std;

class MyString {
private:
    char* str;
    int length;

public:
    // Default constructor
    MyString() {
        length = 0;
        str = new char[1];
        str[0] = '\0';
        cout << "Default constructor called" << endl;
    }

    // Parameterized constructor
    MyString(const char* s) {
        length = strlen(s);
        str = new char[length + 1];
        strcpy(str, s);
        cout << "Parameterized constructor called" << endl;
    }

    // Copy constructor (deep copy)
    MyString(const MyString& other) {
        length = other.length;
        str = new char[length + 1];
        strcpy(str, other.str);
        cout << "Copy constructor called" << endl;
    }

    // Destructor
    ~MyString() {
        delete[] str;
        cout << "Destructor called" << endl;
    }

    void display() {
        cout << "String: " << str << ", Length: " << length << endl;
    }
};

int main() {
    MyString s1;                // Default constructor
    MyString s2("Hello");       // Parameterized constructor
    MyString s3 = s2;           // Copy constructor
    MyString s4(s2);            // Copy constructor (another syntax)

    s1.display();
    s2.display();
    s3.display();

    return 0;
}
```

### Constructor Initialization List

```cpp
class Rectangle {
private:
    int length;
    int width;
    const int id;        // Must be initialized in init list
    int& ref;            // References must be initialized in init list

public:
    // Constructor with initialization list
    Rectangle(int l, int w, int i, int& r)
        : length(l), width(w), id(i), ref(r)  // Initialization list
    {
        // Constructor body (if needed)
        cout << "Rectangle created with id: " << id << endl;
    }

    // Initialization list is REQUIRED for:
    // - const members
    // - reference members
    // - base class constructors
    // - member objects without default constructors
};
```

---

## 5. Destructors

```cpp
class Resource {
private:
    int* data;
    int size;

public:
    // Constructor - allocate resource
    Resource(int s) : size(s) {
        data = new int[size];
        cout << "Resource allocated: " << size << " integers" << endl;
    }

    // Destructor - release resource
    ~Resource() {
        delete[] data;
        cout << "Resource deallocated" << endl;
    }

    // Rule of Three: If you define any one of these,
    // you should probably define all three:
    // 1. Destructor
    // 2. Copy constructor
    // 3. Copy assignment operator
};

int main() {
    {
        Resource r(100);  // Constructor called
        // ... use r ...
    }  // Destructor called when r goes out of scope

    Resource* ptr = new Resource(50);
    delete ptr;  // Destructor called explicitly

    return 0;
}
```

---

## 6. this Pointer

```cpp
class Counter {
private:
    int count;

public:
    Counter() : count(0) {}

    // 'this' is a pointer to the current object
    Counter& increment() {
        this->count++;    // Same as: count++;
        return *this;     // Return reference to current object
    }

    // Method chaining using this
    Counter& add(int n) {
        count += n;
        return *this;
    }

    void display() {
        cout << "Count: " << this->count << endl;
        cout << "Address of object: " << this << endl;
    }
};

int main() {
    Counter c;

    // Method chaining
    c.increment().add(5).increment().add(10);

    c.display();  // Count: 17

    return 0;
}
```

---

## 7. Static Members

```cpp
#include <iostream>
using namespace std;

class Student {
private:
    int rollNo;
    string name;

    static int totalStudents;  // Shared by all objects

public:
    Student(int r, string n) : rollNo(r), name(n) {
        totalStudents++;  // Increment for each object created
    }

    ~Student() {
        totalStudents--;  // Decrement when object destroyed
    }

    // Static member function
    static int getTotalStudents() {
        // Can only access static members
        // Cannot use 'this' pointer
        return totalStudents;
    }

    void display() {
        cout << "Roll: " << rollNo << ", Name: " << name << endl;
    }
};

// Static member must be defined outside class
int Student::totalStudents = 0;

int main() {
    cout << "Total: " << Student::getTotalStudents() << endl;  // 0

    Student s1(101, "Alice");
    Student s2(102, "Bob");
    cout << "Total: " << Student::getTotalStudents() << endl;  // 2

    {
        Student s3(103, "Charlie");
        cout << "Total: " << Student::getTotalStudents() << endl;  // 3
    }  // s3 destroyed

    cout << "Total: " << Student::getTotalStudents() << endl;  // 2

    return 0;
}
```

### Static Member Properties

| Property | Instance Member | Static Member |
|----------|-----------------|---------------|
| Storage | Each object | Single copy |
| Access | Through object | Through class or object |
| this pointer | Available | Not available |
| Access instance | Yes | No |
| Access static | Yes | Yes |

---

## 8. Friend Functions and Classes

```cpp
#include <iostream>
using namespace std;

class Box {
private:
    double length;
    double width;
    double height;

public:
    Box(double l, double w, double h)
        : length(l), width(w), height(h) {}

    // Friend function declaration
    friend double calculateVolume(const Box& b);

    // Friend class declaration
    friend class BoxHelper;
};

// Friend function - can access private members
double calculateVolume(const Box& b) {
    return b.length * b.width * b.height;  // Can access private
}

// Friend class - all members can access Box's private members
class BoxHelper {
public:
    static void displayDimensions(const Box& b) {
        cout << "L: " << b.length
             << ", W: " << b.width
             << ", H: " << b.height << endl;
    }
};

int main() {
    Box box(3, 4, 5);

    cout << "Volume: " << calculateVolume(box) << endl;  // 60
    BoxHelper::displayDimensions(box);  // L: 3, W: 4, H: 5

    return 0;
}
```

---

## 9. Inline Functions

```cpp
#include <iostream>
using namespace std;

// Inline function - request to compiler to expand code
inline int square(int x) {
    return x * x;
}

// Inline suggestion for small, frequently called functions
inline int max(int a, int b) {
    return (a > b) ? a : b;
}

class Math {
public:
    // Functions defined inside class are implicitly inline
    int cube(int x) {
        return x * x * x;
    }
};

int main() {
    cout << "Square of 5: " << square(5) << endl;
    cout << "Max(10, 20): " << max(10, 20) << endl;

    Math m;
    cout << "Cube of 3: " << m.cube(3) << endl;

    return 0;
}
```

---

## 10. Reference Variables

```cpp
#include <iostream>
using namespace std;

void swapByReference(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int& getElement(int arr[], int index) {
    return arr[index];  // Return reference
}

int main() {
    // Basic reference
    int x = 10;
    int& ref = x;  // ref is an alias for x

    cout << "x = " << x << ", ref = " << ref << endl;

    ref = 20;  // Changes x
    cout << "After ref = 20: x = " << x << endl;

    // Reference in function
    int a = 5, b = 10;
    cout << "Before swap: a = " << a << ", b = " << b << endl;
    swapByReference(a, b);
    cout << "After swap: a = " << a << ", b = " << b << endl;

    // Return reference
    int arr[] = {1, 2, 3, 4, 5};
    getElement(arr, 2) = 100;  // Modify array element
    cout << "arr[2] = " << arr[2] << endl;  // 100

    return 0;
}
```

### Reference vs Pointer

| Feature | Reference | Pointer |
|---------|-----------|---------|
| Null value | Cannot be null | Can be null |
| Reassignment | Cannot reassign | Can reassign |
| Initialization | Must initialize | Can leave uninitialized |
| Syntax | Cleaner (no * or &) | Requires * and & |
| Memory address | Has own address? | Has own address |
| Dereferencing | Automatic | Manual (*ptr) |

---

## Quick Reference Table

| Concept | Syntax |
|---------|--------|
| Class definition | `class Name { };` |
| Object creation | `ClassName obj;` |
| Constructor | `ClassName() { }` |
| Destructor | `~ClassName() { }` |
| Access specifier | `public:`, `private:`, `protected:` |
| Static member | `static int count;` |
| this pointer | `this->member` |
| Friend function | `friend void func();` |
| Friend class | `friend class Name;` |
| Inline function | `inline int func() { }` |
| Reference | `int& ref = x;` |

---

## Exam Tips

1. **Default Access**: Class members are private by default; struct members are public by default.

2. **Constructor Types**:
   - Default: No parameters
   - Parameterized: With parameters
   - Copy: `ClassName(const ClassName& obj)`

3. **Destructor**: Only one per class, no parameters, no return type, called automatically when object goes out of scope.

4. **Copy Constructor Called When**:
   - Object initialized with another object
   - Object passed by value to function
   - Object returned by value from function

5. **Static Members**:
   - Shared across all objects
   - Initialized outside class
   - Can be accessed using class name: `Class::staticMember`

6. **this Pointer**: Available in all non-static member functions; points to the object that invoked the function.

7. **Friend Access**: Friends can access private members but are NOT member functions of the class.

8. **Initialization List**: Required for const members, reference members, and base class constructors.

9. **Reference Rules**:
   - Must be initialized when declared
   - Cannot be null
   - Cannot be reassigned to refer to different variable

10. **Common Mistake**: Forgetting to define static members outside the class results in linker error.
