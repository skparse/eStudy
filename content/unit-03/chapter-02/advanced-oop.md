---
title: Advanced OOP
lastUpdated: 2026-02-10
---

# Advanced Object-Oriented Programming

Building upon the foundational OOP concepts, this chapter covers advanced topics including abstraction, interfaces, composition, and design patterns that enable robust and maintainable software design.

---

## 1. Abstraction

**Abstraction** is the process of hiding implementation details and showing only essential features. It focuses on "what" an object does rather than "how" it does it.

```
ABSTRACTION LEVELS:
+----------------------------------------+
|            USER INTERFACE              |  High-level abstraction
|         (What you interact with)       |
+----------------------------------------+
                    |
+----------------------------------------+
|          APPLICATION LOGIC             |  Medium-level abstraction
|        (Business rules/methods)        |
+----------------------------------------+
                    |
+----------------------------------------+
|         IMPLEMENTATION DETAILS         |  Low-level abstraction
|    (Algorithms, data structures)       |
+----------------------------------------+
```

### Abstract Classes

An abstract class cannot be instantiated and may contain abstract methods (without implementation).

```java
// Abstract class
public abstract class Vehicle {
    protected String brand;
    protected String model;

    public Vehicle(String brand, String model) {
        this.brand = brand;
        this.model = model;
    }

    // Concrete method
    public void displayInfo() {
        System.out.println(brand + " " + model);
    }

    // Abstract methods - must be implemented by subclasses
    public abstract void start();
    public abstract void stop();
    public abstract double calculateFuelEfficiency();
}

// Concrete subclass
public class Car extends Vehicle {
    private double fuelCapacity;
    private double mileage;

    public Car(String brand, String model, double fuelCapacity, double mileage) {
        super(brand, model);
        this.fuelCapacity = fuelCapacity;
        this.mileage = mileage;
    }

    @Override
    public void start() {
        System.out.println("Car engine starting...");
    }

    @Override
    public void stop() {
        System.out.println("Car engine stopped.");
    }

    @Override
    public double calculateFuelEfficiency() {
        return mileage / fuelCapacity;
    }
}

// Electric vehicle with different implementation
public class ElectricCar extends Vehicle {
    private double batteryCapacity;
    private double range;

    public ElectricCar(String brand, String model, double battery, double range) {
        super(brand, model);
        this.batteryCapacity = battery;
        this.range = range;
    }

    @Override
    public void start() {
        System.out.println("Electric motor initializing...");
    }

    @Override
    public void stop() {
        System.out.println("Electric motor powered down.");
    }

    @Override
    public double calculateFuelEfficiency() {
        return range / batteryCapacity;  // Miles per kWh
    }
}
```

---

## 2. Interfaces

An **interface** defines a contract that classes must follow. It specifies what methods a class must implement.

```
INTERFACE STRUCTURE:
+----------------------------------+
|         <<interface>>            |
|           Drawable               |
+----------------------------------+
| + draw(): void                   |
| + resize(factor: double): void   |
| + getColor(): String             |
+----------------------------------+
         ^         ^
         |         |
    +----+----+----+----+
    |              |
+---+---+     +----+---+
| Circle |    | Rectangle|
+--------+    +----------+
```

### Interface Example

```java
// Interface definition
public interface Drawable {
    void draw();
    void resize(double factor);
    String getColor();

    // Default method (Java 8+)
    default void display() {
        System.out.println("Displaying: " + getColor() + " shape");
        draw();
    }

    // Static method
    static void printInfo() {
        System.out.println("Drawable interface for 2D graphics");
    }
}

// Interface for calculations
public interface Measurable {
    double getArea();
    double getPerimeter();
}

// Class implementing multiple interfaces
public class Circle implements Drawable, Measurable {
    private double radius;
    private String color;

    public Circle(double radius, String color) {
        this.radius = radius;
        this.color = color;
    }

    // Implementing Drawable
    @Override
    public void draw() {
        System.out.println("Drawing circle with radius " + radius);
    }

    @Override
    public void resize(double factor) {
        radius *= factor;
    }

    @Override
    public String getColor() {
        return color;
    }

    // Implementing Measurable
    @Override
    public double getArea() {
        return Math.PI * radius * radius;
    }

    @Override
    public double getPerimeter() {
        return 2 * Math.PI * radius;
    }
}

// Usage
public class Main {
    public static void main(String[] args) {
        Circle circle = new Circle(5, "Red");

        // Using as Drawable
        Drawable drawable = circle;
        drawable.draw();
        drawable.display();

        // Using as Measurable
        Measurable measurable = circle;
        System.out.println("Area: " + measurable.getArea());

        // Static method call
        Drawable.printInfo();
    }
}
```

### Abstract Class vs Interface

```
+-------------------+-------------------+-------------------+
|     Feature       |  Abstract Class   |    Interface      |
+-------------------+-------------------+-------------------+
| Methods           | Abstract &        | Abstract, default |
|                   | concrete          | & static          |
+-------------------+-------------------+-------------------+
| Variables         | Any type          | public static     |
|                   |                   | final only        |
+-------------------+-------------------+-------------------+
| Constructors      | Yes               | No                |
+-------------------+-------------------+-------------------+
| Multiple inherit  | No (single only)  | Yes               |
+-------------------+-------------------+-------------------+
| Access modifiers  | Any               | public (implicit) |
+-------------------+-------------------+-------------------+
| Use case          | IS-A relationship | CAN-DO capability |
|                   | Common base       | Contract/behavior |
+-------------------+-------------------+-------------------+

WHEN TO USE:
+------------------------------------------+
| Abstract Class: Vehicle, Animal, Shape   |
| (things with shared characteristics)     |
+------------------------------------------+
| Interface: Comparable, Serializable,     |
| Runnable (capabilities/behaviors)        |
+------------------------------------------+
```

---

## 3. Composition vs Inheritance

### Composition (HAS-A Relationship)

**Composition** creates complex objects by combining simpler objects.

```
COMPOSITION DIAGRAM:
+----------------+        +-----------+
|     Car        |------->|  Engine   |
+----------------+  has   +-----------+
| - engine       |
| - wheels[]     |------->+-----------+
| - transmission |  has   |   Wheel   |
+----------------+        +-----------+
        |
        +---------------->+--------------+
                    has   | Transmission |
                          +--------------+
```

```java
// Component classes
public class Engine {
    private String type;
    private int horsepower;

    public Engine(String type, int horsepower) {
        this.type = type;
        this.horsepower = horsepower;
    }

    public void start() {
        System.out.println(type + " engine started. " + horsepower + " HP");
    }

    public void stop() {
        System.out.println(type + " engine stopped.");
    }
}

public class Wheel {
    private int size;
    private String brand;

    public Wheel(int size, String brand) {
        this.size = size;
        this.brand = brand;
    }

    public void rotate() {
        System.out.println(size + "\" " + brand + " wheel rotating");
    }
}

public class Transmission {
    private String type;  // "manual" or "automatic"
    private int currentGear;

    public Transmission(String type) {
        this.type = type;
        this.currentGear = 0;
    }

    public void shiftUp() {
        currentGear++;
        System.out.println(type + " transmission: Gear " + currentGear);
    }

    public void shiftDown() {
        if (currentGear > 0) currentGear--;
        System.out.println(type + " transmission: Gear " + currentGear);
    }
}

// Composed class
public class Car {
    private Engine engine;
    private Wheel[] wheels;
    private Transmission transmission;
    private String brand;

    public Car(String brand, Engine engine, Transmission transmission) {
        this.brand = brand;
        this.engine = engine;
        this.transmission = transmission;
        this.wheels = new Wheel[4];
    }

    public void setWheels(Wheel wheel) {
        for (int i = 0; i < 4; i++) {
            wheels[i] = wheel;
        }
    }

    public void start() {
        System.out.println("Starting " + brand);
        engine.start();
    }

    public void drive() {
        transmission.shiftUp();
        for (Wheel w : wheels) {
            w.rotate();
        }
    }

    public void stop() {
        transmission.shiftDown();
        engine.stop();
    }
}

// Usage
public class Main {
    public static void main(String[] args) {
        Engine v8 = new Engine("V8", 450);
        Transmission auto = new Transmission("automatic");
        Wheel alloy = new Wheel(18, "Michelin");

        Car mustang = new Car("Ford Mustang", v8, auto);
        mustang.setWheels(alloy);

        mustang.start();
        mustang.drive();
        mustang.stop();
    }
}
```

### Composition vs Inheritance

```
INHERITANCE (IS-A):                COMPOSITION (HAS-A):
+-----------+                      +------------+
|   Bird    |                      |    Bird    |
+-----------+                      +------------+
| + fly()   |                      | - wings    |-------> Wing
+-----------+                      | - beak     |-------> Beak
      ^                            +------------+
      |
+-----------+                      More flexible!
|  Penguin  |  <-- Problem!        Penguin can have wings
+-----------+      Can't fly       but Wing.fly() returns false
| + fly()?  |
+-----------+

FAVOR COMPOSITION OVER INHERITANCE WHEN:
- You need to change behavior at runtime
- The relationship is "has-a" not "is-a"
- You want to avoid tight coupling
- The inheritance hierarchy becomes complex
```

---

## 4. Design Patterns

Design patterns are proven solutions to common software design problems.

### Singleton Pattern

Ensures only one instance of a class exists.

```java
public class DatabaseConnection {
    // Private static instance
    private static DatabaseConnection instance;

    // Private constructor prevents external instantiation
    private DatabaseConnection() {
        System.out.println("Database connection created");
    }

    // Public static method to get the instance
    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }

    // Thread-safe version
    public static synchronized DatabaseConnection getInstanceThreadSafe() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }

    public void query(String sql) {
        System.out.println("Executing: " + sql);
    }
}

// Usage
DatabaseConnection db1 = DatabaseConnection.getInstance();
DatabaseConnection db2 = DatabaseConnection.getInstance();
System.out.println(db1 == db2);  // true - same instance
```

```
SINGLETON PATTERN:
+---------------------------+
|    DatabaseConnection     |
+---------------------------+
| - instance: static        |
+---------------------------+
| - DatabaseConnection()    | <-- private constructor
| + getInstance(): static   |
| + query(sql): void        |
+---------------------------+
            |
            v
    Only ONE instance exists
```

### Factory Pattern

Creates objects without specifying the exact class.

```java
// Product interface
public interface Animal {
    void speak();
    void move();
}

// Concrete products
public class Dog implements Animal {
    @Override
    public void speak() { System.out.println("Woof!"); }
    @Override
    public void move() { System.out.println("Running on 4 legs"); }
}

public class Cat implements Animal {
    @Override
    public void speak() { System.out.println("Meow!"); }
    @Override
    public void move() { System.out.println("Prowling silently"); }
}

public class Bird implements Animal {
    @Override
    public void speak() { System.out.println("Chirp!"); }
    @Override
    public void move() { System.out.println("Flying"); }
}

// Factory class
public class AnimalFactory {
    public static Animal createAnimal(String type) {
        switch (type.toLowerCase()) {
            case "dog":
                return new Dog();
            case "cat":
                return new Cat();
            case "bird":
                return new Bird();
            default:
                throw new IllegalArgumentException("Unknown animal: " + type);
        }
    }
}

// Usage
Animal myPet = AnimalFactory.createAnimal("dog");
myPet.speak();  // Woof!
myPet.move();   // Running on 4 legs
```

```
FACTORY PATTERN:
                 +---------------+
                 | AnimalFactory |
                 +-------+-------+
                         |
                         | creates
                         v
                  +------+------+
                  |   Animal    | <<interface>>
                  +------+------+
                         ^
           +-------------+-------------+
           |             |             |
       +---+---+     +---+---+     +---+---+
       |  Dog  |     |  Cat  |     | Bird  |
       +-------+     +-------+     +-------+
```

### Observer Pattern

Defines a one-to-many dependency where observers are notified of state changes.

```java
import java.util.ArrayList;
import java.util.List;

// Observer interface
public interface Observer {
    void update(String message);
}

// Subject (Observable)
public class NewsAgency {
    private List<Observer> observers = new ArrayList<>();
    private String news;

    public void addObserver(Observer observer) {
        observers.add(observer);
    }

    public void removeObserver(Observer observer) {
        observers.remove(observer);
    }

    public void setNews(String news) {
        this.news = news;
        notifyObservers();
    }

    private void notifyObservers() {
        for (Observer observer : observers) {
            observer.update(news);
        }
    }
}

// Concrete observers
public class NewsChannel implements Observer {
    private String name;

    public NewsChannel(String name) {
        this.name = name;
    }

    @Override
    public void update(String news) {
        System.out.println(name + " received news: " + news);
    }
}

// Usage
NewsAgency agency = new NewsAgency();
NewsChannel cnn = new NewsChannel("CNN");
NewsChannel bbc = new NewsChannel("BBC");

agency.addObserver(cnn);
agency.addObserver(bbc);

agency.setNews("Breaking: New discovery!");
// CNN received news: Breaking: New discovery!
// BBC received news: Breaking: New discovery!
```

```
OBSERVER PATTERN:
+-------------+         +-------------+
|   Subject   |<--------|  Observer   | <<interface>>
+-------------+         +-------------+
| + attach()  |                ^
| + detach()  |                |
| + notify()  |        +-------+-------+
+-------------+        |               |
      |            +---+---+       +---+---+
      |            |Channel1|     |Channel2|
      |            +--------+     +--------+
      |                 ^             ^
      +-----------------+-------------+
              notifies all observers
```

### Strategy Pattern

Defines a family of algorithms and makes them interchangeable.

```java
// Strategy interface
public interface PaymentStrategy {
    void pay(double amount);
}

// Concrete strategies
public class CreditCardPayment implements PaymentStrategy {
    private String cardNumber;

    public CreditCardPayment(String cardNumber) {
        this.cardNumber = cardNumber;
    }

    @Override
    public void pay(double amount) {
        System.out.println("Paid $" + amount + " using credit card: " +
            cardNumber.substring(cardNumber.length() - 4));
    }
}

public class PayPalPayment implements PaymentStrategy {
    private String email;

    public PayPalPayment(String email) {
        this.email = email;
    }

    @Override
    public void pay(double amount) {
        System.out.println("Paid $" + amount + " using PayPal: " + email);
    }
}

public class CryptoPayment implements PaymentStrategy {
    private String walletAddress;

    public CryptoPayment(String walletAddress) {
        this.walletAddress = walletAddress;
    }

    @Override
    public void pay(double amount) {
        System.out.println("Paid $" + amount + " using crypto wallet");
    }
}

// Context class
public class ShoppingCart {
    private PaymentStrategy paymentStrategy;

    public void setPaymentStrategy(PaymentStrategy strategy) {
        this.paymentStrategy = strategy;
    }

    public void checkout(double total) {
        if (paymentStrategy == null) {
            System.out.println("Please select a payment method");
            return;
        }
        paymentStrategy.pay(total);
    }
}

// Usage
ShoppingCart cart = new ShoppingCart();

// Pay with credit card
cart.setPaymentStrategy(new CreditCardPayment("1234-5678-9012-3456"));
cart.checkout(99.99);

// Change strategy at runtime
cart.setPaymentStrategy(new PayPalPayment("user@email.com"));
cart.checkout(149.99);
```

---

## 5. SOLID Principles

SOLID is an acronym for five design principles that make software more maintainable.

```
S - Single Responsibility Principle
O - Open/Closed Principle
L - Liskov Substitution Principle
I - Interface Segregation Principle
D - Dependency Inversion Principle
```

### Single Responsibility Principle (SRP)

A class should have only one reason to change.

```java
// BAD: Multiple responsibilities
public class Employee {
    public void calculatePay() { /* ... */ }
    public void saveToDatabase() { /* ... */ }
    public void generateReport() { /* ... */ }
}

// GOOD: Single responsibility
public class Employee {
    private String name;
    private double salary;
    // Only employee data and behavior
}

public class PayrollCalculator {
    public double calculatePay(Employee emp) { /* ... */ }
}

public class EmployeeRepository {
    public void save(Employee emp) { /* ... */ }
}

public class ReportGenerator {
    public void generateReport(Employee emp) { /* ... */ }
}
```

### Open/Closed Principle (OCP)

Classes should be open for extension but closed for modification.

```java
// BAD: Must modify class to add new shapes
public class AreaCalculator {
    public double calculate(Object shape) {
        if (shape instanceof Circle) {
            // calculate circle area
        } else if (shape instanceof Rectangle) {
            // calculate rectangle area
        }
        // Must add new else-if for each shape!
    }
}

// GOOD: Extend without modifying
public interface Shape {
    double calculateArea();
}

public class Circle implements Shape {
    @Override
    public double calculateArea() {
        return Math.PI * radius * radius;
    }
}

public class Rectangle implements Shape {
    @Override
    public double calculateArea() {
        return width * height;
    }
}

// Add new shapes without changing AreaCalculator
public class Triangle implements Shape {
    @Override
    public double calculateArea() {
        return 0.5 * base * height;
    }
}
```

### Liskov Substitution Principle (LSP)

Subtypes must be substitutable for their base types.

```java
// BAD: Square violates LSP when extending Rectangle
public class Rectangle {
    protected int width, height;

    public void setWidth(int w) { width = w; }
    public void setHeight(int h) { height = h; }
}

public class Square extends Rectangle {
    @Override
    public void setWidth(int w) {
        width = w;
        height = w;  // Violates expected behavior!
    }
}

// GOOD: Use interface or separate hierarchy
public interface Shape {
    double getArea();
}

public class Rectangle implements Shape {
    private int width, height;
    // ...
}

public class Square implements Shape {
    private int side;
    // ...
}
```

---

## 6. Dependency Injection

**Dependency Injection** is a technique where dependencies are provided to a class rather than created within it.

```java
// BAD: Tight coupling
public class EmailService {
    public void sendEmail(String message) {
        System.out.println("Sending email: " + message);
    }
}

public class NotificationManager {
    private EmailService emailService = new EmailService(); // Tightly coupled

    public void notify(String message) {
        emailService.sendEmail(message);
    }
}

// GOOD: Dependency injection
public interface MessageService {
    void sendMessage(String message);
}

public class EmailService implements MessageService {
    @Override
    public void sendMessage(String message) {
        System.out.println("Sending email: " + message);
    }
}

public class SMSService implements MessageService {
    @Override
    public void sendMessage(String message) {
        System.out.println("Sending SMS: " + message);
    }
}

public class NotificationManager {
    private MessageService messageService;

    // Constructor injection
    public NotificationManager(MessageService service) {
        this.messageService = service;
    }

    public void notify(String message) {
        messageService.sendMessage(message);
    }
}

// Usage - easily switch implementations
NotificationManager emailNotifier = new NotificationManager(new EmailService());
NotificationManager smsNotifier = new NotificationManager(new SMSService());
```

```
DEPENDENCY INJECTION:
+-------------------+
| NotificationMgr   |
+-------------------+       +-----------------+
| - messageService  |------>| MessageService  | <<interface>>
+-------------------+       +-----------------+
                                    ^
                         +----------+----------+
                         |                     |
                  +------+------+       +------+------+
                  | EmailService|       |  SMSService |
                  +-------------+       +-------------+

The dependency is INJECTED, not created internally
```

---

## Key Takeaways

1. **Abstraction** hides complexity and shows essential features
2. **Interfaces** define contracts for capabilities
3. **Composition** is often preferred over inheritance for flexibility
4. **Design patterns** provide proven solutions to common problems
5. **SOLID principles** guide maintainable design
6. **Dependency injection** reduces coupling and improves testability

Mastering these advanced concepts enables you to design robust, maintainable, and scalable object-oriented systems.
