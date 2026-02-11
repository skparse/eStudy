---
title: "Design Patterns"
lastUpdated: "2026-02-10"
---

# Design Patterns

Design patterns are reusable solutions to common software design problems. They represent best practices evolved over time by experienced software developers.

---

## What are Design Patterns?

Design patterns are templates for solving recurring design problems. They are not finished code but descriptions or templates for how to solve problems that can be used in many different situations.

### Categories of Design Patterns

```
+------------------------------------------------------------------+
|                    DESIGN PATTERN CATEGORIES                      |
+------------------------------------------------------------------+
|                                                                   |
|  +------------------+                                             |
|  | CREATIONAL       |  Concerned with object creation             |
|  |                  |                                             |
|  | - Singleton      |  Mechanisms that increase flexibility      |
|  | - Factory Method |  and reuse of existing code                |
|  | - Abstract Factory|                                            |
|  | - Builder        |                                             |
|  | - Prototype      |                                             |
|  +------------------+                                             |
|                                                                   |
|  +------------------+                                             |
|  | STRUCTURAL       |  Concerned with class composition           |
|  |                  |                                             |
|  | - Adapter        |  How classes and objects are composed      |
|  | - Bridge         |  to form larger structures                 |
|  | - Composite      |                                             |
|  | - Decorator      |                                             |
|  | - Facade         |                                             |
|  | - Flyweight      |                                             |
|  | - Proxy          |                                             |
|  +------------------+                                             |
|                                                                   |
|  +------------------+                                             |
|  | BEHAVIORAL       |  Concerned with communication               |
|  |                  |                                             |
|  | - Chain of Resp. |  Algorithms and assignment of              |
|  | - Command        |  responsibilities between objects          |
|  | - Iterator       |                                             |
|  | - Mediator       |                                             |
|  | - Observer       |                                             |
|  | - State          |                                             |
|  | - Strategy       |                                             |
|  | - Template Method|                                             |
|  | - Visitor        |                                             |
|  +------------------+                                             |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Creational Patterns

### 1. Singleton Pattern

Ensures a class has only one instance and provides a global point of access to it.

```
+------------------------------------------------------------------+
|                     SINGLETON PATTERN                             |
+------------------------------------------------------------------+
|                                                                   |
|  Structure:                                                       |
|  +-------------------------------+                                |
|  |         Singleton             |                                |
|  +-------------------------------+                                |
|  | - instance: Singleton         |  (private static)              |
|  +-------------------------------+                                |
|  | - Singleton()                 |  (private constructor)         |
|  | + getInstance(): Singleton    |  (public static)               |
|  | + operation()                 |                                |
|  +-------------------------------+                                |
|                                                                   |
|  Flow:                                                            |
|                                                                   |
|    Client 1              Singleton                Client 2        |
|       |                      |                       |            |
|       |--getInstance()------>|                       |            |
|       |<----instance---------|                       |            |
|       |                      |<------getInstance()---|            |
|       |                      |-------same instance-->|            |
|       |                      |                       |            |
|                                                                   |
+------------------------------------------------------------------+

Implementation Example (Java):

public class DatabaseConnection {
    private static DatabaseConnection instance;

    private DatabaseConnection() {
        // Private constructor
    }

    public static synchronized DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }

    public void query(String sql) {
        // Execute query
    }
}

// Usage:
DatabaseConnection db = DatabaseConnection.getInstance();
db.query("SELECT * FROM users");
```

**Use Cases:**
- Database connections
- Configuration managers
- Logger classes
- Thread pools

---

### 2. Factory Method Pattern

Defines an interface for creating an object but lets subclasses decide which class to instantiate.

```
+------------------------------------------------------------------+
|                   FACTORY METHOD PATTERN                          |
+------------------------------------------------------------------+
|                                                                   |
|  Structure:                                                       |
|                                                                   |
|        +-------------------+           +-------------------+      |
|        |    <<Creator>>    |           |   <<Product>>     |      |
|        +-------------------+           +-------------------+      |
|        | + factoryMethod() |---------->|                   |      |
|        | + operation()     |           +-------------------+      |
|        +--------+----------+                    ^                 |
|                 ^                               |                 |
|                 |                    +----------+----------+      |
|    +------------+------------+       |                    |       |
|    |                         |       |                    |       |
|  +-+-----------+   +---------+-+   +-+---------+   +------+----+ |
|  |ConcreteCreatorA| |ConcreteCreatorB| |ProductA  | | ProductB  | |
|  +--------------+  +--------------+  +----------+   +----------+ |
|  |factoryMethod()| |factoryMethod()|                             |
|  |return new     | |return new     |                             |
|  |ProductA()     | |ProductB()     |                             |
|  +--------------+  +--------------+                              |
|                                                                   |
+------------------------------------------------------------------+

Implementation Example:

// Product Interface
interface Document {
    void open();
    void save();
}

// Concrete Products
class PDFDocument implements Document {
    public void open() { System.out.println("Opening PDF"); }
    public void save() { System.out.println("Saving PDF"); }
}

class WordDocument implements Document {
    public void open() { System.out.println("Opening Word"); }
    public void save() { System.out.println("Saving Word"); }
}

// Creator
abstract class Application {
    abstract Document createDocument();

    void openDocument() {
        Document doc = createDocument();  // Factory Method
        doc.open();
    }
}

// Concrete Creators
class PDFApplication extends Application {
    Document createDocument() {
        return new PDFDocument();
    }
}

class WordApplication extends Application {
    Document createDocument() {
        return new WordDocument();
    }
}
```

**Use Cases:**
- UI toolkits (creating different button types)
- Document processing applications
- Database access layers

---

### 3. Abstract Factory Pattern

Provides an interface for creating families of related objects without specifying their concrete classes.

```
+------------------------------------------------------------------+
|                  ABSTRACT FACTORY PATTERN                         |
+------------------------------------------------------------------+
|                                                                   |
|                +------------------------+                         |
|                |  <<AbstractFactory>>   |                         |
|                +------------------------+                         |
|                | + createProductA()     |                         |
|                | + createProductB()     |                         |
|                +----------+-------------+                         |
|                           ^                                       |
|            +--------------+---------------+                       |
|            |                              |                        |
|  +---------+----------+       +-----------+---------+             |
|  | ConcreteFactory1   |       | ConcreteFactory2    |             |
|  +--------------------+       +---------------------+             |
|  | + createProductA() |       | + createProductA()  |             |
|  | + createProductB() |       | + createProductB()  |             |
|  +--------------------+       +---------------------+             |
|            |                              |                        |
|            v                              v                        |
|  +-----------------+            +------------------+               |
|  | ProductA1       |            | ProductA2        |               |
|  | ProductB1       |            | ProductB2        |               |
|  +-----------------+            +------------------+               |
|                                                                   |
+------------------------------------------------------------------+

Example: GUI Framework

// Abstract Products
interface Button { void render(); }
interface Checkbox { void render(); }

// Concrete Products - Windows Family
class WindowsButton implements Button {
    public void render() { System.out.println("Windows Button"); }
}
class WindowsCheckbox implements Checkbox {
    public void render() { System.out.println("Windows Checkbox"); }
}

// Concrete Products - Mac Family
class MacButton implements Button {
    public void render() { System.out.println("Mac Button"); }
}
class MacCheckbox implements Checkbox {
    public void render() { System.out.println("Mac Checkbox"); }
}

// Abstract Factory
interface GUIFactory {
    Button createButton();
    Checkbox createCheckbox();
}

// Concrete Factories
class WindowsFactory implements GUIFactory {
    public Button createButton() { return new WindowsButton(); }
    public Checkbox createCheckbox() { return new WindowsCheckbox(); }
}

class MacFactory implements GUIFactory {
    public Button createButton() { return new MacButton(); }
    public Checkbox createCheckbox() { return new MacCheckbox(); }
}
```

---

### 4. Builder Pattern

Separates the construction of a complex object from its representation.

```
+------------------------------------------------------------------+
|                      BUILDER PATTERN                              |
+------------------------------------------------------------------+
|                                                                   |
|  +----------+        +---------------+        +--------------+   |
|  | Director |------->|  <<Builder>>  |<-------|   Product    |   |
|  +----------+        +---------------+        +--------------+   |
|  | construct()|      | + buildPartA()|        | - partA      |   |
|  +----------+        | + buildPartB()|        | - partB      |   |
|                      | + getResult() |        | - partC      |   |
|                      +-------+-------+        +--------------+   |
|                              ^                                    |
|                              |                                    |
|                   +----------+----------+                         |
|                   |                     |                         |
|          +--------+------+    +---------+-----+                   |
|          |ConcreteBuilder1|  |ConcreteBuilder2|                   |
|          +---------------+   +----------------+                   |
|                                                                   |
+------------------------------------------------------------------+

Example: Building a Complex Object

class Computer {
    String CPU;
    String RAM;
    String storage;
    String GPU;

    public String toString() {
        return "CPU: " + CPU + ", RAM: " + RAM +
               ", Storage: " + storage + ", GPU: " + GPU;
    }
}

class ComputerBuilder {
    private Computer computer = new Computer();

    ComputerBuilder setCPU(String cpu) {
        computer.CPU = cpu;
        return this;
    }

    ComputerBuilder setRAM(String ram) {
        computer.RAM = ram;
        return this;
    }

    ComputerBuilder setStorage(String storage) {
        computer.storage = storage;
        return this;
    }

    ComputerBuilder setGPU(String gpu) {
        computer.GPU = gpu;
        return this;
    }

    Computer build() {
        return computer;
    }
}

// Usage:
Computer gaming = new ComputerBuilder()
    .setCPU("Intel i9")
    .setRAM("32GB")
    .setStorage("1TB SSD")
    .setGPU("RTX 4080")
    .build();
```

---

## Structural Patterns

### 1. Adapter Pattern

Converts the interface of a class into another interface clients expect.

```
+------------------------------------------------------------------+
|                      ADAPTER PATTERN                              |
+------------------------------------------------------------------+
|                                                                   |
|  +---------+      +------------+      +------------------+        |
|  | Client  |----->|  Target    |      |    Adaptee       |        |
|  +---------+      +------------+      +------------------+        |
|                   | + request()|      | + specificReq()  |        |
|                   +-----+------+      +--------+---------+        |
|                         ^                      ^                  |
|                         |                      |                  |
|                   +-----+------+               |                  |
|                   |  Adapter   |---------------+                  |
|                   +------------+                                  |
|                   | + request()|  // calls adaptee.specificReq() |
|                   +------------+                                  |
|                                                                   |
+------------------------------------------------------------------+

Example: Power Adapter Analogy

// Existing interface (European outlet)
class EuropeanSocket {
    String provideElectricity() {
        return "230V from European socket";
    }
}

// Target interface (what US device expects)
interface USSocket {
    String provide110V();
}

// Adapter
class SocketAdapter implements USSocket {
    private EuropeanSocket europeanSocket;

    SocketAdapter(EuropeanSocket socket) {
        this.europeanSocket = socket;
    }

    public String provide110V() {
        String power = europeanSocket.provideElectricity();
        // Convert 230V to 110V
        return "110V (converted from " + power + ")";
    }
}

// Usage:
EuropeanSocket euroSocket = new EuropeanSocket();
USSocket adapter = new SocketAdapter(euroSocket);
String power = adapter.provide110V();
```

---

### 2. Decorator Pattern

Attaches additional responsibilities to an object dynamically.

```
+------------------------------------------------------------------+
|                     DECORATOR PATTERN                             |
+------------------------------------------------------------------+
|                                                                   |
|                    +-----------------+                            |
|                    |  <<Component>>  |                            |
|                    +-----------------+                            |
|                    | + operation()   |                            |
|                    +--------+--------+                            |
|                             ^                                     |
|              +--------------+--------------+                      |
|              |                             |                      |
|   +----------+----------+       +----------+----------+           |
|   | ConcreteComponent   |       |  <<Decorator>>      |           |
|   +---------------------+       +---------------------+           |
|   | + operation()       |       | - component         |           |
|   +---------------------+       | + operation()       |           |
|                                 +----------+----------+           |
|                                            ^                      |
|                             +--------------+--------------+       |
|                             |                             |       |
|                  +----------+----------+       +----------+----+  |
|                  | ConcreteDecoratorA  |       |ConcreteDecoratorB|
|                  +---------------------+       +----------------+ |
|                  | + operation()       |       | + operation()  | |
|                  +---------------------+       +----------------+ |
|                                                                   |
+------------------------------------------------------------------+

Example: Coffee Shop

interface Coffee {
    String getDescription();
    double getCost();
}

class SimpleCoffee implements Coffee {
    public String getDescription() { return "Simple Coffee"; }
    public double getCost() { return 2.00; }
}

abstract class CoffeeDecorator implements Coffee {
    protected Coffee coffee;
    CoffeeDecorator(Coffee coffee) { this.coffee = coffee; }
}

class MilkDecorator extends CoffeeDecorator {
    MilkDecorator(Coffee coffee) { super(coffee); }
    public String getDescription() {
        return coffee.getDescription() + ", Milk";
    }
    public double getCost() { return coffee.getCost() + 0.50; }
}

class SugarDecorator extends CoffeeDecorator {
    SugarDecorator(Coffee coffee) { super(coffee); }
    public String getDescription() {
        return coffee.getDescription() + ", Sugar";
    }
    public double getCost() { return coffee.getCost() + 0.25; }
}

// Usage:
Coffee order = new SimpleCoffee();          // $2.00
order = new MilkDecorator(order);           // $2.50
order = new SugarDecorator(order);          // $2.75
// Output: "Simple Coffee, Milk, Sugar" - $2.75
```

---

### 3. Facade Pattern

Provides a unified interface to a set of interfaces in a subsystem.

```
+------------------------------------------------------------------+
|                       FACADE PATTERN                              |
+------------------------------------------------------------------+
|                                                                   |
|  Client                                                           |
|    |                                                              |
|    v                                                              |
|  +-------------------+                                            |
|  |      Facade       |                                            |
|  +-------------------+                                            |
|  | + operation()     |                                            |
|  +--------+----------+                                            |
|           |                                                       |
|           |   +-------------+-------------+                       |
|           |   |             |             |                       |
|           v   v             v             v                       |
|  +----------+ +----------+ +----------+ +----------+              |
|  | Subsystem| | Subsystem| | Subsystem| | Subsystem|              |
|  |    A     | |    B     | |    C     | |    D     |              |
|  +----------+ +----------+ +----------+ +----------+              |
|                                                                   |
+------------------------------------------------------------------+

Example: Home Theater System

// Complex subsystem classes
class DVDPlayer {
    void on() { System.out.println("DVD Player on"); }
    void play(String movie) { System.out.println("Playing: " + movie); }
    void off() { System.out.println("DVD Player off"); }
}

class Projector {
    void on() { System.out.println("Projector on"); }
    void setInput(String input) { System.out.println("Input: " + input); }
    void off() { System.out.println("Projector off"); }
}

class SoundSystem {
    void on() { System.out.println("Sound on"); }
    void setVolume(int level) { System.out.println("Volume: " + level); }
    void off() { System.out.println("Sound off"); }
}

class Lights {
    void dim(int level) { System.out.println("Lights at " + level + "%"); }
}

// Facade
class HomeTheaterFacade {
    private DVDPlayer dvd;
    private Projector projector;
    private SoundSystem sound;
    private Lights lights;

    public HomeTheaterFacade(DVDPlayer d, Projector p,
                             SoundSystem s, Lights l) {
        this.dvd = d;
        this.projector = p;
        this.sound = s;
        this.lights = l;
    }

    void watchMovie(String movie) {
        System.out.println("Getting ready to watch movie...");
        lights.dim(10);
        projector.on();
        projector.setInput("DVD");
        sound.on();
        sound.setVolume(5);
        dvd.on();
        dvd.play(movie);
    }

    void endMovie() {
        System.out.println("Shutting down...");
        dvd.off();
        sound.off();
        projector.off();
        lights.dim(100);
    }
}

// Simple client code
HomeTheaterFacade theater = new HomeTheaterFacade(dvd, proj, sound, lights);
theater.watchMovie("Inception");
theater.endMovie();
```

---

## Behavioral Patterns

### 1. Observer Pattern

Defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified.

```
+------------------------------------------------------------------+
|                      OBSERVER PATTERN                             |
+------------------------------------------------------------------+
|                                                                   |
|  +-------------------+           +-------------------+            |
|  |    <<Subject>>    |           |   <<Observer>>    |            |
|  +-------------------+           +-------------------+            |
|  | + attach(observer)|<>-------->| + update()        |            |
|  | + detach(observer)|           +--------+----------+            |
|  | + notify()        |                    ^                       |
|  +--------+----------+                    |                       |
|           ^                    +----------+----------+            |
|           |                    |                     |            |
|  +--------+----------+   +-----+------+    +---------+----+       |
|  | ConcreteSubject   |   |ConcreteObsA|    |ConcreteObsB  |       |
|  +-------------------+   +------------+    +--------------+       |
|  | - state           |   | + update() |    | + update()   |       |
|  | + getState()      |   +------------+    +--------------+       |
|  | + setState()      |                                            |
|  +-------------------+                                            |
|                                                                   |
+------------------------------------------------------------------+

Example: News Publisher

import java.util.*;

interface Observer {
    void update(String news);
}

interface Subject {
    void subscribe(Observer o);
    void unsubscribe(Observer o);
    void notifyObservers();
}

class NewsPublisher implements Subject {
    private List<Observer> subscribers = new ArrayList<>();
    private String latestNews;

    public void subscribe(Observer o) { subscribers.add(o); }
    public void unsubscribe(Observer o) { subscribers.remove(o); }

    public void notifyObservers() {
        for (Observer o : subscribers) {
            o.update(latestNews);
        }
    }

    public void publishNews(String news) {
        this.latestNews = news;
        notifyObservers();
    }
}

class EmailSubscriber implements Observer {
    private String email;
    EmailSubscriber(String email) { this.email = email; }

    public void update(String news) {
        System.out.println("Email to " + email + ": " + news);
    }
}

class SMSSubscriber implements Observer {
    private String phone;
    SMSSubscriber(String phone) { this.phone = phone; }

    public void update(String news) {
        System.out.println("SMS to " + phone + ": " + news);
    }
}

// Usage:
NewsPublisher publisher = new NewsPublisher();
publisher.subscribe(new EmailSubscriber("john@example.com"));
publisher.subscribe(new SMSSubscriber("+1234567890"));
publisher.publishNews("Breaking: Design Patterns are awesome!");
```

---

### 2. Strategy Pattern

Defines a family of algorithms, encapsulates each one, and makes them interchangeable.

```
+------------------------------------------------------------------+
|                      STRATEGY PATTERN                             |
+------------------------------------------------------------------+
|                                                                   |
|  +------------------+         +--------------------+              |
|  |     Context      |-------->|   <<Strategy>>     |              |
|  +------------------+         +--------------------+              |
|  | - strategy       |         | + execute()        |              |
|  | + setStrategy()  |         +---------+----------+              |
|  | + doOperation()  |                   ^                         |
|  +------------------+                   |                         |
|                              +----------+----------+              |
|                              |          |          |              |
|                    +---------+--+ +-----+------+ +-+----------+   |
|                    | StrategyA  | | StrategyB  | | StrategyC  |   |
|                    +------------+ +------------+ +------------+   |
|                    | + execute() | | + execute()| | + execute()|   |
|                    +------------+ +------------+ +------------+   |
|                                                                   |
+------------------------------------------------------------------+

Example: Payment System

interface PaymentStrategy {
    void pay(double amount);
}

class CreditCardPayment implements PaymentStrategy {
    private String cardNumber;

    CreditCardPayment(String cardNumber) {
        this.cardNumber = cardNumber;
    }

    public void pay(double amount) {
        System.out.println("Paid $" + amount + " with credit card " +
                          cardNumber.substring(12));
    }
}

class PayPalPayment implements PaymentStrategy {
    private String email;

    PayPalPayment(String email) {
        this.email = email;
    }

    public void pay(double amount) {
        System.out.println("Paid $" + amount + " via PayPal: " + email);
    }
}

class UPIPayment implements PaymentStrategy {
    private String upiId;

    UPIPayment(String upiId) {
        this.upiId = upiId;
    }

    public void pay(double amount) {
        System.out.println("Paid $" + amount + " via UPI: " + upiId);
    }
}

class ShoppingCart {
    private PaymentStrategy paymentStrategy;

    void setPaymentStrategy(PaymentStrategy strategy) {
        this.paymentStrategy = strategy;
    }

    void checkout(double amount) {
        paymentStrategy.pay(amount);
    }
}

// Usage:
ShoppingCart cart = new ShoppingCart();
cart.setPaymentStrategy(new CreditCardPayment("1234567890123456"));
cart.checkout(100.00);

cart.setPaymentStrategy(new UPIPayment("user@upi"));
cart.checkout(50.00);
```

---

### 3. Command Pattern

Encapsulates a request as an object, allowing parameterization of clients with different requests.

```
+------------------------------------------------------------------+
|                      COMMAND PATTERN                              |
+------------------------------------------------------------------+
|                                                                   |
|                  +---------------+                                |
|                  |    Invoker    |                                |
|                  +---------------+                                |
|                  | - command     |                                |
|                  | + setCommand()|                                |
|                  | + execute()   |                                |
|                  +-------+-------+                                |
|                          |                                        |
|                          v                                        |
|                  +-------+-------+                                |
|                  | <<Command>>   |                                |
|                  +---------------+                                |
|                  | + execute()   |                                |
|                  | + undo()      |                                |
|                  +-------+-------+                                |
|                          ^                                        |
|            +-------------+-------------+                          |
|            |                           |                          |
|  +---------+---------+     +-----------+---------+                |
|  | ConcreteCommandA  |     | ConcreteCommandB    |                |
|  +-------------------+     +---------------------+                |
|  | - receiver        |     | - receiver          |                |
|  | + execute()       |     | + execute()         |                |
|  | + undo()          |     | + undo()            |                |
|  +-------------------+     +---------------------+                |
|            |                           |                          |
|            v                           v                          |
|  +-------------------+     +---------------------+                |
|  |    ReceiverA      |     |     ReceiverB       |                |
|  +-------------------+     +---------------------+                |
|                                                                   |
+------------------------------------------------------------------+

Example: Remote Control

interface Command {
    void execute();
    void undo();
}

class Light {
    void on() { System.out.println("Light is ON"); }
    void off() { System.out.println("Light is OFF"); }
}

class LightOnCommand implements Command {
    private Light light;

    LightOnCommand(Light light) { this.light = light; }

    public void execute() { light.on(); }
    public void undo() { light.off(); }
}

class LightOffCommand implements Command {
    private Light light;

    LightOffCommand(Light light) { this.light = light; }

    public void execute() { light.off(); }
    public void undo() { light.on(); }
}

class RemoteControl {
    private Command command;
    private Command lastCommand;

    void setCommand(Command command) {
        this.command = command;
    }

    void pressButton() {
        command.execute();
        lastCommand = command;
    }

    void pressUndo() {
        lastCommand.undo();
    }
}

// Usage:
Light light = new Light();
Command lightOn = new LightOnCommand(light);
Command lightOff = new LightOffCommand(light);

RemoteControl remote = new RemoteControl();
remote.setCommand(lightOn);
remote.pressButton();  // Light is ON
remote.pressUndo();    // Light is OFF
```

---

## MVC Architecture Pattern

Model-View-Controller is an architectural pattern that separates application concerns.

```
+------------------------------------------------------------------+
|                    MVC ARCHITECTURE                               |
+------------------------------------------------------------------+
|                                                                   |
|                     +------------+                                |
|         +---------->|    VIEW    |<-----------+                   |
|         |           +------------+            |                   |
|         |           | - Display  |            |                   |
|         |           | - UI Logic |            |                   |
|         |           +-----+------+            |                   |
|         |                 |                   |                   |
|         |            User |                   | Updates           |
|         |            Input |                   |                   |
|         |                 v                   |                   |
|    +----+----+      +-----+------+       +----+----+              |
|    |  MODEL  |<-----|  CONTROLLER|------>|  MODEL  |              |
|    +---------+      +------------+       +---------+              |
|    | - Data  |      | - Logic    |       | - Data  |              |
|    | - State |      | - Routing  |       | - State |              |
|    | - Rules |      | - Updates  |       | - Rules |              |
|    +---------+      +------------+       +---------+              |
|         |                                     |                   |
|         +---------------- Notifies -----------+                   |
|                                                                   |
+------------------------------------------------------------------+

Flow:
1. User interacts with View
2. View sends user action to Controller
3. Controller processes request, updates Model
4. Model notifies View of changes
5. View updates display

Example Components:

MODEL (Student.java):
class Student {
    private String name;
    private String rollNo;
    // getters and setters
}

VIEW (StudentView.java):
class StudentView {
    void printStudentDetails(String name, String rollNo) {
        System.out.println("Student:");
        System.out.println("Name: " + name);
        System.out.println("Roll No: " + rollNo);
    }
}

CONTROLLER (StudentController.java):
class StudentController {
    private Student model;
    private StudentView view;

    StudentController(Student model, StudentView view) {
        this.model = model;
        this.view = view;
    }

    void setStudentName(String name) {
        model.setName(name);
    }

    String getStudentName() {
        return model.getName();
    }

    void updateView() {
        view.printStudentDetails(model.getName(), model.getRollNo());
    }
}
```

---

## Design Patterns Comparison

| Pattern | Category | Purpose | When to Use |
|---------|----------|---------|-------------|
| **Singleton** | Creational | Single instance | Database connections, Logging |
| **Factory** | Creational | Create objects | Object creation based on input |
| **Builder** | Creational | Complex construction | Multi-step object creation |
| **Adapter** | Structural | Interface compatibility | Legacy system integration |
| **Decorator** | Structural | Add functionality | Dynamic feature addition |
| **Facade** | Structural | Simplify interface | Complex subsystems |
| **Observer** | Behavioral | Event notification | Event-driven systems |
| **Strategy** | Behavioral | Algorithm selection | Multiple algorithms |
| **Command** | Behavioral | Encapsulate actions | Undo/redo, Queuing |
| **MVC** | Architectural | Separation of concerns | Web applications, GUIs |

---

## When to Use Design Patterns

```
+------------------------------------------------------------------+
|               PATTERN SELECTION GUIDE                             |
+------------------------------------------------------------------+
|                                                                   |
| Need single instance?              --> Singleton                  |
| Need to create objects flexibly?   --> Factory / Abstract Factory |
| Need to build complex objects?     --> Builder                    |
| Need interface compatibility?      --> Adapter                    |
| Need dynamic features?             --> Decorator                  |
| Need to simplify complex system?   --> Facade                     |
| Need event notification?           --> Observer                   |
| Need interchangeable algorithms?   --> Strategy                   |
| Need to queue/undo operations?     --> Command                    |
| Need separation of concerns?       --> MVC                        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- Design patterns are proven solutions to common problems
- Creational patterns handle object creation mechanisms
- Structural patterns deal with class composition
- Behavioral patterns manage object communication
- MVC separates data, presentation, and control logic
- Choose patterns based on specific problem requirements
- Don't overuse patterns - apply only when beneficial

---

## Key Terms

| Term | Definition |
|------|------------|
| **Singleton** | Ensures single instance of a class |
| **Factory** | Creates objects without specifying exact class |
| **Observer** | Publish-subscribe notification mechanism |
| **Strategy** | Encapsulates interchangeable algorithms |
| **Decorator** | Adds responsibilities dynamically |
| **Facade** | Provides unified interface to subsystem |
| **MVC** | Model-View-Controller architecture |
