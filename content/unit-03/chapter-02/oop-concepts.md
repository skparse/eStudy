---
title: OOP Concepts
lastUpdated: 2026-02-10
---

# Object-Oriented Programming Concepts

Object-Oriented Programming (OOP) is a programming paradigm that organizes code around "objects" that contain data and behavior. It models real-world entities and their relationships to create maintainable, reusable, and scalable software.

---

## Core Concepts Overview

```
             OBJECT-ORIENTED PROGRAMMING
                        |
    +-------------------+-------------------+
    |         |         |         |         |
 CLASSES   OBJECTS   ENCAP-   INHERIT-  POLYMOR-
    |         |       SULATION    ANCE    PHISM
    |         |         |         |         |
Blueprint  Instances  Data     Code      Many
for        of a      hiding   reuse     forms
objects    class
```

---

## 1. Classes and Objects

### What is a Class?

A **class** is a blueprint or template that defines the structure and behavior of objects. It specifies:
- **Attributes** (data/properties)
- **Methods** (functions/behaviors)

```
CLASS: Car (Blueprint)
+----------------------------------+
|          ATTRIBUTES              |
|  - brand: String                 |
|  - model: String                 |
|  - year: int                     |
|  - speed: double                 |
+----------------------------------+
|           METHODS                |
|  + start(): void                 |
|  + stop(): void                  |
|  + accelerate(amount): void      |
|  + getInfo(): String             |
+----------------------------------+
```

### What is an Object?

An **object** is an instance of a class - a concrete entity created from the class blueprint.

```
From CLASS "Car":

OBJECT 1: myCar              OBJECT 2: yourCar
+---------------------+      +---------------------+
| brand: "Toyota"     |      | brand: "Honda"      |
| model: "Camry"      |      | model: "Accord"     |
| year: 2023          |      | year: 2022          |
| speed: 0.0          |      | speed: 0.0          |
+---------------------+      +---------------------+
```

### Code Example: Class and Object

```java
// Class definition
public class Car {
    // Attributes (instance variables)
    private String brand;
    private String model;
    private int year;
    private double speed;

    // Constructor
    public Car(String brand, String model, int year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.speed = 0.0;
    }

    // Methods
    public void start() {
        System.out.println(brand + " " + model + " started.");
    }

    public void accelerate(double amount) {
        speed += amount;
        System.out.println("Speed: " + speed + " mph");
    }

    public void stop() {
        speed = 0;
        System.out.println("Car stopped.");
    }

    public String getInfo() {
        return year + " " + brand + " " + model;
    }
}

// Creating objects
public class Main {
    public static void main(String[] args) {
        // Object instantiation
        Car myCar = new Car("Toyota", "Camry", 2023);
        Car yourCar = new Car("Honda", "Accord", 2022);

        // Using objects
        myCar.start();           // Toyota Camry started.
        myCar.accelerate(30);    // Speed: 30.0 mph
        myCar.accelerate(20);    // Speed: 50.0 mph
        myCar.stop();            // Car stopped.

        System.out.println(yourCar.getInfo()); // 2022 Honda Accord
    }
}
```

### Memory Model

```
STACK MEMORY                    HEAP MEMORY
+----------------+              +---------------------------+
| myCar (ref)    | -----------> | Car Object                |
| [0x100]        |              | brand: "Toyota"           |
+----------------+              | model: "Camry"            |
| yourCar (ref)  | ----+        | year: 2023                |
| [0x200]        |     |        | speed: 0.0                |
+----------------+     |        +---------------------------+
                       |
                       +------> +---------------------------+
                                | Car Object                |
                                | brand: "Honda"            |
                                | model: "Accord"           |
                                | year: 2022                |
                                | speed: 0.0                |
                                +---------------------------+
```

---

## 2. Encapsulation

**Encapsulation** is the bundling of data (attributes) and methods that operate on that data into a single unit (class), while restricting direct access to some of the object's components.

### Access Modifiers

```
+-------------+--------+---------+----------+---------+
|  Modifier   | Class  | Package | Subclass | World   |
+-------------+--------+---------+----------+---------+
| private     |   Yes  |   No    |    No    |   No    |
| (default)   |   Yes  |   Yes   |    No    |   No    |
| protected   |   Yes  |   Yes   |    Yes   |   No    |
| public      |   Yes  |   Yes   |    Yes   |   Yes   |
+-------------+--------+---------+----------+---------+

VISIBILITY DIAGRAM:
+--------------------------------------------------+
|                     WORLD                         |
|  +--------------------------------------------+  |
|  |               PACKAGE                      |  |
|  |  +--------------------------------------+  |  |
|  |  |            SUBCLASS                  |  |  |
|  |  |  +--------------------------------+  |  |  |
|  |  |  |           CLASS                |  |  |  |
|  |  |  |        [private]               |  |  |  |
|  |  |  +--------------------------------+  |  |  |
|  |  |              [protected]              |  |  |
|  |  +--------------------------------------+  |  |
|  |              [default/package]             |  |
|  +--------------------------------------------+  |
|                    [public]                       |
+--------------------------------------------------+
```

### Encapsulation Example

```java
public class BankAccount {
    // Private data - hidden from outside
    private String accountNumber;
    private double balance;
    private String ownerName;

    // Constructor
    public BankAccount(String accountNumber, String ownerName) {
        this.accountNumber = accountNumber;
        this.ownerName = ownerName;
        this.balance = 0.0;
    }

    // Getter methods (read access)
    public double getBalance() {
        return balance;
    }

    public String getOwnerName() {
        return ownerName;
    }

    // Setter methods (controlled write access)
    public void setOwnerName(String newName) {
        if (newName != null && !newName.trim().isEmpty()) {
            this.ownerName = newName;
        }
    }

    // Business methods with validation
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited: $" + amount);
        } else {
            System.out.println("Invalid deposit amount");
        }
    }

    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            System.out.println("Withdrew: $" + amount);
            return true;
        } else {
            System.out.println("Insufficient funds or invalid amount");
            return false;
        }
    }
}

// Usage
public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount("123456", "John Doe");

        // Cannot access: account.balance = 1000000; // ERROR!

        // Must use methods
        account.deposit(500);          // Deposited: $500
        account.withdraw(200);         // Withdrew: $200
        System.out.println(account.getBalance()); // 300.0
    }
}
```

### Benefits of Encapsulation

```
WITHOUT ENCAPSULATION:          WITH ENCAPSULATION:
+----------------------+        +----------------------+
| Direct access        |        | Controlled access    |
| balance = -1000;     |        | deposit(amount)      |
| No validation!       |        | Validates input      |
+----------------------+        +----------------------+
         |                               |
         v                               v
  Data corruption            Data integrity maintained
```

---

## 3. Inheritance

**Inheritance** allows a class (subclass/child) to inherit attributes and methods from another class (superclass/parent), promoting code reuse.

### Inheritance Hierarchy

```
                    +----------+
                    |  Animal  |  (Superclass)
                    +----+-----+
                         |
         +---------------+---------------+
         |               |               |
    +----v----+     +----v----+     +----v----+
    |   Dog   |     |   Cat   |     |  Bird   | (Subclasses)
    +---------+     +---------+     +---------+
         |
    +----v----+
    | Bulldog |  (Sub-subclass)
    +---------+
```

### Inheritance Example

```java
// Superclass (Parent)
public class Animal {
    protected String name;
    protected int age;

    public Animal(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public void eat() {
        System.out.println(name + " is eating.");
    }

    public void sleep() {
        System.out.println(name + " is sleeping.");
    }

    public String getInfo() {
        return "Name: " + name + ", Age: " + age;
    }
}

// Subclass (Child)
public class Dog extends Animal {
    private String breed;

    public Dog(String name, int age, String breed) {
        super(name, age);  // Call parent constructor
        this.breed = breed;
    }

    // Additional method specific to Dog
    public void bark() {
        System.out.println(name + " says: Woof!");
    }

    // Override parent method
    @Override
    public String getInfo() {
        return super.getInfo() + ", Breed: " + breed;
    }
}

// Another subclass
public class Cat extends Animal {
    private boolean isIndoor;

    public Cat(String name, int age, boolean isIndoor) {
        super(name, age);
        this.isIndoor = isIndoor;
    }

    public void meow() {
        System.out.println(name + " says: Meow!");
    }

    public void purr() {
        System.out.println(name + " is purring.");
    }
}

// Usage
public class Main {
    public static void main(String[] args) {
        Dog myDog = new Dog("Buddy", 3, "Labrador");
        Cat myCat = new Cat("Whiskers", 2, true);

        // Inherited methods
        myDog.eat();    // Buddy is eating.
        myDog.sleep();  // Buddy is sleeping.
        myCat.eat();    // Whiskers is eating.

        // Class-specific methods
        myDog.bark();   // Buddy says: Woof!
        myCat.meow();   // Whiskers says: Meow!

        // Overridden method
        System.out.println(myDog.getInfo());
        // Name: Buddy, Age: 3, Breed: Labrador
    }
}
```

### Types of Inheritance

```
SINGLE INHERITANCE:              MULTILEVEL INHERITANCE:
      +-------+                        +-------+
      |   A   |                        |   A   |
      +---+---+                        +---+---+
          |                                |
      +---v---+                        +---v---+
      |   B   |                        |   B   |
      +-------+                        +---+---+
                                           |
                                       +---v---+
                                       |   C   |
                                       +-------+

HIERARCHICAL INHERITANCE:        MULTIPLE INHERITANCE (Interface):
      +-------+                   +-------+     +-------+
      |   A   |                   |   A   |     |   B   |
      +---+---+                   +---+---+     +---+---+
          |                           \           /
    +-----+-----+                      \         /
    |     |     |                    +--v-------v--+
+---v-+ +-v-+ +-v---+                |      C      |
|  B  | | C | |  D  |                +-------------+
+-----+ +---+ +-----+                (via interfaces)
```

---

## 4. Polymorphism

**Polymorphism** means "many forms" - it allows objects of different classes to be treated as objects of a common parent class.

### Types of Polymorphism

```
POLYMORPHISM
     |
     +-- Compile-time (Static)
     |        |
     |        +-- Method Overloading
     |        +-- Operator Overloading
     |
     +-- Runtime (Dynamic)
              |
              +-- Method Overriding
```

### Method Overloading (Compile-time)

Same method name, different parameters.

```java
public class Calculator {
    // Method overloading - same name, different parameters
    public int add(int a, int b) {
        return a + b;
    }

    public int add(int a, int b, int c) {
        return a + b + c;
    }

    public double add(double a, double b) {
        return a + b;
    }

    public String add(String a, String b) {
        return a + b;  // String concatenation
    }
}

// Usage
Calculator calc = new Calculator();
System.out.println(calc.add(5, 3));         // 8
System.out.println(calc.add(5, 3, 2));      // 10
System.out.println(calc.add(5.5, 3.3));     // 8.8
System.out.println(calc.add("Hello", " World")); // Hello World
```

### Method Overriding (Runtime)

Subclass provides specific implementation of a method defined in superclass.

```java
// Base class
public class Shape {
    public double calculateArea() {
        return 0;
    }

    public void draw() {
        System.out.println("Drawing a shape");
    }
}

// Derived classes
public class Circle extends Shape {
    private double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double calculateArea() {
        return Math.PI * radius * radius;
    }

    @Override
    public void draw() {
        System.out.println("Drawing a circle with radius " + radius);
    }
}

public class Rectangle extends Shape {
    private double width, height;

    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    @Override
    public double calculateArea() {
        return width * height;
    }

    @Override
    public void draw() {
        System.out.println("Drawing a rectangle " + width + "x" + height);
    }
}

// Polymorphic behavior
public class Main {
    public static void main(String[] args) {
        // Parent reference, child objects
        Shape shape1 = new Circle(5);
        Shape shape2 = new Rectangle(4, 6);

        // Runtime polymorphism
        shape1.draw();  // Drawing a circle with radius 5
        shape2.draw();  // Drawing a rectangle 4x6

        System.out.println("Circle area: " + shape1.calculateArea());
        System.out.println("Rectangle area: " + shape2.calculateArea());

        // Array of shapes
        Shape[] shapes = {
            new Circle(3),
            new Rectangle(2, 5),
            new Circle(7)
        };

        // Process all shapes uniformly
        for (Shape s : shapes) {
            s.draw();
            System.out.println("Area: " + s.calculateArea());
        }
    }
}
```

### Polymorphism Visualization

```
                    Shape reference
                         |
                         v
              +----------+----------+
              |                     |
        +-----v-----+         +-----v-----+
        |  Circle   |         | Rectangle |
        | Object    |         | Object    |
        +-----------+         +-----------+

At compile time: Shape type
At runtime: Actual object type determines method

shape.draw() --> Which draw()?
                     |
            +--------+--------+
            |                 |
     Circle.draw()     Rectangle.draw()
   (if Circle obj)    (if Rectangle obj)
```

---

## 5. Constructors

Constructors are special methods that initialize objects when they are created.

```java
public class Student {
    private String name;
    private int age;
    private String major;

    // Default constructor
    public Student() {
        this.name = "Unknown";
        this.age = 0;
        this.major = "Undeclared";
    }

    // Parameterized constructor
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
        this.major = "Undeclared";
    }

    // Full constructor
    public Student(String name, int age, String major) {
        this.name = name;
        this.age = age;
        this.major = major;
    }

    // Copy constructor
    public Student(Student other) {
        this.name = other.name;
        this.age = other.age;
        this.major = other.major;
    }

    // Constructor chaining using this()
    public Student(String name) {
        this(name, 18, "Undeclared");  // Calls full constructor
    }
}

// Usage
Student s1 = new Student();                     // Default
Student s2 = new Student("Alice", 20);          // Parameterized
Student s3 = new Student("Bob", 21, "CS");      // Full
Student s4 = new Student(s3);                   // Copy
```

---

## 6. Static Members

Static members belong to the class, not to individual objects.

```java
public class Counter {
    // Static variable - shared by all instances
    private static int count = 0;

    // Instance variable - unique to each instance
    private int instanceId;

    public Counter() {
        count++;
        instanceId = count;
    }

    // Static method - can be called without object
    public static int getCount() {
        return count;
    }

    public int getInstanceId() {
        return instanceId;
    }
}

// Usage
System.out.println(Counter.getCount());  // 0

Counter c1 = new Counter();
Counter c2 = new Counter();
Counter c3 = new Counter();

System.out.println(Counter.getCount());  // 3
System.out.println(c1.getInstanceId());  // 1
System.out.println(c2.getInstanceId());  // 2
System.out.println(c3.getInstanceId());  // 3
```

### Static vs Instance Members

```
+-------------------+------------------+------------------+
|     Aspect        |     Static       |    Instance      |
+-------------------+------------------+------------------+
| Belongs to        | Class            | Object           |
| Memory allocation | Once per class   | Once per object  |
| Access            | ClassName.member | object.member    |
| Can access        | Static only      | Both static and  |
|                   |                  | instance         |
+-------------------+------------------+------------------+

MEMORY LAYOUT:
+------------------------+
|    CLASS MEMORY        |
|  +------------------+  |
|  | static count = 3 |  |
|  +------------------+  |
+------------------------+

+------------+  +------------+  +------------+
|  Object 1  |  |  Object 2  |  |  Object 3  |
| id = 1     |  | id = 2     |  | id = 3     |
+------------+  +------------+  +------------+
```

---

## Key Takeaways

1. **Classes** are blueprints; **Objects** are instances
2. **Encapsulation** hides data and provides controlled access
3. **Inheritance** enables code reuse through class hierarchies
4. **Polymorphism** allows objects to take many forms
5. **Constructors** initialize objects when created
6. **Static members** belong to the class, not individual objects

These four pillars (plus abstraction covered in Advanced OOP) form the foundation of object-oriented design.
