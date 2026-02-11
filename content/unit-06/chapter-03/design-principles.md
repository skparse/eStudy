---
title: "Design Principles"
lastUpdated: "2026-02-10"
---

# Software Design Principles

Software design principles are fundamental guidelines that help developers create maintainable, flexible, and robust software systems. Understanding and applying these principles leads to better code quality and reduced technical debt.

---

## What is Software Design?

Software design is the process of defining the architecture, components, interfaces, and data flow of a system to satisfy specified requirements.

### Design Levels

```
+------------------------------------------------------------------+
|                      DESIGN LEVELS                                |
+------------------------------------------------------------------+
|                                                                   |
|  +--------------------+                                           |
|  | Architectural      |  System structure, major components      |
|  | Design             |  Subsystem interactions, data flow       |
|  +--------------------+                                           |
|           |                                                       |
|           v                                                       |
|  +--------------------+                                           |
|  | High-Level         |  Module structure, interfaces            |
|  | Design             |  Component relationships                 |
|  +--------------------+                                           |
|           |                                                       |
|           v                                                       |
|  +--------------------+                                           |
|  | Detailed/Low-Level |  Class design, algorithms                |
|  | Design             |  Data structures, method signatures      |
|  +--------------------+                                           |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Cohesion

Cohesion measures how closely related the responsibilities within a single module are. High cohesion is desirable - each module should do one thing well.

### Types of Cohesion (Worst to Best)

```
+------------------------------------------------------------------+
|                    TYPES OF COHESION                              |
+------------------------------------------------------------------+
|                                                                   |
| COINCIDENTAL (Worst)                                              |
| +------------------+    Elements have no meaningful relationship  |
| | Module A         |                                              |
| | - printReport()  |    Example: Utility class with random       |
| | - calculateTax() |    unrelated functions                      |
| | - sendEmail()    |                                              |
| +------------------+                                              |
|                                                                   |
| LOGICAL                                                           |
| +------------------+    Elements do similar things but            |
| | InputHandler     |    are selected by a flag                   |
| | - handleInput(   |                                              |
| |     type)        |    Example: One method handles all input    |
| +------------------+    types with if-else                        |
|                                                                   |
| TEMPORAL                                                          |
| +------------------+    Elements executed at same time            |
| | Initializer      |                                              |
| | - initDB()       |    Example: All initialization code         |
| | - initCache()    |    in one module                            |
| | - initLogger()   |                                              |
| +------------------+                                              |
|                                                                   |
| PROCEDURAL                                                        |
| +------------------+    Elements follow a specific sequence       |
| | OrderProcessor   |                                              |
| | - validate()     |    Example: Steps in a procedure            |
| | - calculate()    |    grouped together                         |
| | - persist()      |                                              |
| +------------------+                                              |
|                                                                   |
| COMMUNICATIONAL                                                   |
| +------------------+    Elements operate on same data             |
| | CustomerManager  |                                              |
| | - getName()      |    Example: All operations on               |
| | - getAddress()   |    customer record                          |
| | - getBalance()   |                                              |
| +------------------+                                              |
|                                                                   |
| SEQUENTIAL                                                        |
| +------------------+    Output of one is input to another         |
| | DataProcessor    |                                              |
| | - readFile()     |    Example: Pipeline processing             |
| | - parseData()    |    read -> parse -> transform               |
| | - transform()    |                                              |
| +------------------+                                              |
|                                                                   |
| FUNCTIONAL (Best)                                                 |
| +------------------+    All elements contribute to single task    |
| | PasswordValidator|                                              |
| | - checkLength()  |    Example: All methods work together       |
| | - checkSpecial() |    to validate password                     |
| | - validate()     |                                              |
| +------------------+                                              |
|                                                                   |
+------------------------------------------------------------------+
```

### Cohesion Comparison Table

| Type | Strength | Description | Example |
|------|----------|-------------|---------|
| Coincidental | Lowest | No relationship | Utility class |
| Logical | Low | Similar operations | Generic handler |
| Temporal | Low | Same execution time | Init/Shutdown |
| Procedural | Medium | Sequential steps | Workflow steps |
| Communicational | Medium | Same data | Data operations |
| Sequential | High | Data pipeline | Transform chain |
| Functional | Highest | Single purpose | Validator class |

---

## Coupling

Coupling measures the degree of interdependence between modules. Low coupling is desirable - modules should be as independent as possible.

### Types of Coupling (Best to Worst)

```
+------------------------------------------------------------------+
|                     TYPES OF COUPLING                             |
+------------------------------------------------------------------+
|                                                                   |
| DATA COUPLING (Best)                                              |
| +----------+    +----------+                                      |
| | Module A |    | Module B |    Modules share only necessary     |
| |          |--->|          |    data through parameters           |
| | calc(x,y)|    | result   |                                      |
| +----------+    +----------+                                      |
|                                                                   |
| STAMP COUPLING                                                    |
| +----------+    +----------+                                      |
| | Module A |    | Module B |    Modules share a data structure   |
| |          |--->|          |    but may not use all fields       |
| | Customer |    | getName()|                                      |
| +----------+    +----------+                                      |
|                                                                   |
| CONTROL COUPLING                                                  |
| +----------+    +----------+                                      |
| | Module A |    | Module B |    One module passes control        |
| |          |--->|          |    information (flag) to another    |
| | flag=true|    | if(flag) |                                      |
| +----------+    +----------+                                      |
|                                                                   |
| COMMON COUPLING                                                   |
| +----------+    +----------+                                      |
| | Module A |    | Module B |    Modules share global data        |
| |    ^     |    |    ^     |                                      |
| +----+-----+    +----+-----+                                      |
|      |              |                                             |
|      +--> GLOBAL <--+                                             |
|                                                                   |
| CONTENT COUPLING (Worst)                                          |
| +----------+    +----------+                                      |
| | Module A |====| Module B |    One module directly accesses     |
| | modifies |    | internal |    or modifies another's internals  |
| | B.data   |    | data     |                                      |
| +----------+    +----------+                                      |
|                                                                   |
+------------------------------------------------------------------+
```

### Coupling Comparison Table

| Type | Level | Description | Should Avoid? |
|------|-------|-------------|---------------|
| Data | Lowest | Parameters only | No |
| Stamp | Low | Data structures | Minimize |
| Control | Medium | Control flags | Yes |
| Common | High | Global data | Yes |
| Content | Highest | Direct access | Always |

---

## SOLID Principles

SOLID is an acronym for five design principles that make software more maintainable and extensible.

### S - Single Responsibility Principle (SRP)

A class should have only one reason to change.

```
+------------------------------------------------------------------+
|              SINGLE RESPONSIBILITY PRINCIPLE                      |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Multiple responsibilities                                    |
| +---------------------------+                                     |
| |       Employee            |                                     |
| +---------------------------+                                     |
| | - name                    |                                     |
| | - salary                  |                                     |
| +---------------------------+                                     |
| | + calculatePay()          | <-- Payroll logic                  |
| | + save()                  | <-- Database logic                 |
| | + generateReport()        | <-- Report logic                   |
| +---------------------------+                                     |
|                                                                   |
| GOOD: Single responsibility each                                  |
| +---------------+  +---------------+  +---------------+           |
| |   Employee    |  | PayCalculator |  | EmployeeRepo  |           |
| +---------------+  +---------------+  +---------------+           |
| | - name        |  |               |  |               |           |
| | - salary      |  | + calculate() |  | + save()      |           |
| +---------------+  +---------------+  | + find()      |           |
|                                       +---------------+           |
|                                                                   |
+------------------------------------------------------------------+
```

### O - Open/Closed Principle (OCP)

Software entities should be open for extension but closed for modification.

```
+------------------------------------------------------------------+
|                  OPEN/CLOSED PRINCIPLE                            |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Need to modify existing code for new shapes                  |
|                                                                   |
| class AreaCalculator {                                            |
|     calculateArea(shape) {                                        |
|         if (shape.type == "circle")                               |
|             return PI * shape.radius^2;                           |
|         else if (shape.type == "rectangle")                       |
|             return shape.width * shape.height;                    |
|         // Must add new else-if for each new shape!               |
|     }                                                             |
| }                                                                 |
|                                                                   |
| GOOD: Extend without modifying                                    |
|                                                                   |
|              +----------------+                                   |
|              |    <<Shape>>   |                                   |
|              +----------------+                                   |
|              | + area()       |  (abstract)                       |
|              +-------+--------+                                   |
|                      |                                            |
|        +-------------+-------------+                              |
|        |             |             |                              |
|        v             v             v                              |
| +-----------+  +-----------+  +-----------+                       |
| |  Circle   |  | Rectangle |  | Triangle  |  <-- New shapes      |
| +-----------+  +-----------+  +-----------+      added without    |
| | + area()  |  | + area()  |  | + area()  |      modifying        |
| +-----------+  +-----------+  +-----------+      existing code    |
|                                                                   |
+------------------------------------------------------------------+
```

### L - Liskov Substitution Principle (LSP)

Objects of a superclass should be replaceable with objects of its subclasses without breaking the application.

```
+------------------------------------------------------------------+
|              LISKOV SUBSTITUTION PRINCIPLE                        |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Square violates LSP when substituted for Rectangle           |
|                                                                   |
| class Rectangle {                                                 |
|     setWidth(w) { this.width = w; }                               |
|     setHeight(h) { this.height = h; }                             |
| }                                                                 |
|                                                                   |
| class Square extends Rectangle {                                  |
|     setWidth(w) { this.width = w; this.height = w; }  // Problem! |
|     setHeight(h) { this.width = h; this.height = h; } // Problem! |
| }                                                                 |
|                                                                   |
| // This breaks with Square:                                       |
| function resize(rect) {                                           |
|     rect.setWidth(5);                                             |
|     rect.setHeight(10);                                           |
|     assert(rect.area() == 50); // Fails for Square!               |
| }                                                                 |
|                                                                   |
| GOOD: Use composition or separate hierarchy                       |
|                                                                   |
|              +----------------+                                   |
|              |    <<Shape>>   |                                   |
|              +----------------+                                   |
|              | + area()       |                                   |
|              +-------+--------+                                   |
|                      |                                            |
|        +-------------+-------------+                              |
|        |                           |                              |
| +-----------+               +-----------+                         |
| | Rectangle |               |  Square   |                         |
| +-----------+               +-----------+                         |
| | + area()  |               | + area()  |                         |
| +-----------+               +-----------+                         |
|                                                                   |
+------------------------------------------------------------------+
```

### I - Interface Segregation Principle (ISP)

Clients should not be forced to depend on interfaces they do not use.

```
+------------------------------------------------------------------+
|              INTERFACE SEGREGATION PRINCIPLE                      |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Fat interface forces unnecessary implementations             |
|                                                                   |
| +---------------------------+                                     |
| |      <<IWorker>>          |                                     |
| +---------------------------+                                     |
| | + work()                  |                                     |
| | + eat()                   |   Robot can't eat!                  |
| | + sleep()                 |   Robot can't sleep!                |
| +---------------------------+                                     |
|                                                                   |
| GOOD: Segregated interfaces                                       |
|                                                                   |
| +------------+   +------------+   +------------+                  |
| |<<IWorkable>>|  | <<IEatable>>|  |<<ISleepable>>|                |
| +------------+   +------------+   +------------+                  |
| | + work()   |   | + eat()    |   | + sleep()  |                  |
| +------+-----+   +------+-----+   +------+-----+                  |
|        |                |                |                        |
|        v                v                v                        |
| +------+----------------+----------------+-----+                  |
| |              Human                           |                  |
| | implements IWorkable, IEatable, ISleepable   |                  |
| +----------------------------------------------+                  |
|                                                                   |
| +------------------+                                              |
| |      Robot       |                                              |
| | implements       |   Only implements what it needs              |
| | IWorkable        |                                              |
| +------------------+                                              |
|                                                                   |
+------------------------------------------------------------------+
```

### D - Dependency Inversion Principle (DIP)

High-level modules should not depend on low-level modules. Both should depend on abstractions.

```
+------------------------------------------------------------------+
|              DEPENDENCY INVERSION PRINCIPLE                       |
+------------------------------------------------------------------+
|                                                                   |
| BAD: High-level depends on low-level                              |
|                                                                   |
| +----------------+         +------------------+                   |
| | OrderService   |-------->| MySQLDatabase    |                   |
| | (High-level)   |         | (Low-level)      |                   |
| +----------------+         +------------------+                   |
|                                                                   |
| GOOD: Both depend on abstraction                                  |
|                                                                   |
| +----------------+         +------------------+                   |
| | OrderService   |         |  <<IDatabase>>   |                   |
| | (High-level)   |-------->|  (Abstraction)   |                   |
| +----------------+         +--------+---------+                   |
|                                     ^                             |
|                                     |                             |
|                     +---------------+---------------+             |
|                     |                               |             |
|           +---------+--------+           +---------+--------+    |
|           | MySQLDatabase    |           | MongoDatabase    |    |
|           | (implements)     |           | (implements)     |    |
|           +------------------+           +------------------+    |
|                                                                   |
+------------------------------------------------------------------+
```

### SOLID Summary Table

| Principle | Focus | Benefit |
|-----------|-------|---------|
| **SRP** | One responsibility | Easier maintenance |
| **OCP** | Extension over modification | Reduced risk |
| **LSP** | Substitutability | Reliable inheritance |
| **ISP** | Small interfaces | Reduced dependencies |
| **DIP** | Depend on abstractions | Loose coupling |

---

## Other Important Principles

### DRY (Don't Repeat Yourself)

Every piece of knowledge should have a single, unambiguous representation in a system.

```
+------------------------------------------------------------------+
|                      DRY PRINCIPLE                                |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Repeated validation logic                                    |
|                                                                   |
| class UserRegistration {                                          |
|     register(email) {                                             |
|         if (!email.includes('@')) throw Error('Invalid');         |
|     }                                                             |
| }                                                                 |
|                                                                   |
| class UserUpdate {                                                |
|     update(email) {                                               |
|         if (!email.includes('@')) throw Error('Invalid');         |
|     }                                                             |
| }                                                                 |
|                                                                   |
| GOOD: Single validation function                                  |
|                                                                   |
| class EmailValidator {                                            |
|     static validate(email) {                                      |
|         if (!email.includes('@')) throw Error('Invalid');         |
|     }                                                             |
| }                                                                 |
|                                                                   |
| // Both classes use EmailValidator.validate(email)                |
|                                                                   |
+------------------------------------------------------------------+
```

### KISS (Keep It Simple, Stupid)

The simplest solution is usually the best. Avoid unnecessary complexity.

```
+------------------------------------------------------------------+
|                      KISS PRINCIPLE                               |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Overcomplicated                                              |
|                                                                   |
| function isEven(num) {                                            |
|     return new Promise((resolve) => {                             |
|         setTimeout(() => {                                        |
|             resolve(Math.abs(num) % 2 === 0);                     |
|         }, 0);                                                    |
|     });                                                           |
| }                                                                 |
|                                                                   |
| GOOD: Simple and clear                                            |
|                                                                   |
| function isEven(num) {                                            |
|     return num % 2 === 0;                                         |
| }                                                                 |
|                                                                   |
+------------------------------------------------------------------+
```

### YAGNI (You Aren't Gonna Need It)

Don't implement functionality until it is necessary.

```
+------------------------------------------------------------------+
|                      YAGNI PRINCIPLE                              |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Building features "just in case"                             |
|                                                                   |
| class User {                                                      |
|     // Current requirement: name and email                        |
|     name;                                                         |
|     email;                                                        |
|     // "Future" features never requested:                         |
|     alternateEmail;                                               |
|     faxNumber;                                                    |
|     timezone;                                                     |
|     preferredLanguage;                                            |
|     // ... 20 more unused fields                                  |
| }                                                                 |
|                                                                   |
| GOOD: Only what's needed now                                      |
|                                                                   |
| class User {                                                      |
|     name;                                                         |
|     email;                                                        |
| }                                                                 |
|                                                                   |
+------------------------------------------------------------------+
```

### Law of Demeter (Principle of Least Knowledge)

A module should only communicate with its immediate friends, not with strangers.

```
+------------------------------------------------------------------+
|                    LAW OF DEMETER                                 |
+------------------------------------------------------------------+
|                                                                   |
| BAD: Reaching through objects (train wreck)                       |
|                                                                   |
| customer.getWallet().getMoney().getAmount()                       |
|     ^        ^          ^          ^                              |
|     |        |          |          |                              |
|   Friend   Stranger   Stranger   Stranger                         |
|                                                                   |
| GOOD: Ask, don't reach                                            |
|                                                                   |
| customer.getPaymentAmount()                                       |
|     ^                                                             |
|     |                                                             |
|   Friend (Customer handles internal details)                      |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Modularity

### Characteristics of Good Modules

```
+------------------------------------------------------------------+
|                    MODULE CHARACTERISTICS                         |
+------------------------------------------------------------------+
|                                                                   |
|  +------------------+                                             |
|  |     MODULE       |                                             |
|  +------------------+                                             |
|  |                  |                                             |
|  | High Cohesion    |  All elements work toward same goal        |
|  |                  |                                             |
|  | Low Coupling     |  Minimal dependencies on other modules     |
|  |                  |                                             |
|  | Well-Defined     |  Clear contract/API                        |
|  | Interface        |                                             |
|  |                  |                                             |
|  | Information      |  Internal details hidden                   |
|  | Hiding           |                                             |
|  |                  |                                             |
|  +------------------+                                             |
|                                                                   |
+------------------------------------------------------------------+
```

### Information Hiding

```
+------------------------------------------------------------------+
|                   INFORMATION HIDING                              |
+------------------------------------------------------------------+
|                                                                   |
| +---------------------------+                                     |
| |      BankAccount          |                                     |
| +---------------------------+                                     |
| |                           |                                     |
| | PRIVATE (Hidden):         |                                     |
| | - balance                 |                                     |
| | - transactions[]          |                                     |
| | - calculateInterest()     |                                     |
| |                           |                                     |
| +---------------------------+                                     |
| |                           |                                     |
| | PUBLIC (Exposed):         |                                     |
| | + getBalance()            |                                     |
| | + deposit(amount)         |                                     |
| | + withdraw(amount)        |                                     |
| |                           |                                     |
| +---------------------------+                                     |
|                                                                   |
| Benefits:                                                         |
| - Internal changes don't affect clients                           |
| - Protects data integrity                                         |
| - Simplifies the interface                                        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Design Principles Summary Table

| Principle | Description | Key Benefit |
|-----------|-------------|-------------|
| **High Cohesion** | Related things together | Maintainability |
| **Low Coupling** | Minimize dependencies | Flexibility |
| **SRP** | One reason to change | Focused classes |
| **OCP** | Extend, don't modify | Stability |
| **LSP** | Substitutable subclasses | Reliable inheritance |
| **ISP** | Small, specific interfaces | Clean contracts |
| **DIP** | Depend on abstractions | Loose coupling |
| **DRY** | No duplication | Single source of truth |
| **KISS** | Keep it simple | Understandability |
| **YAGNI** | Build only what's needed | Efficiency |
| **Law of Demeter** | Talk to friends only | Reduced coupling |

---

## Practical Example: Applying Principles

### Before: Violating Principles

```
class OrderProcessor {
    mysqlConnection;

    processOrder(order) {
        // SRP violation: Too many responsibilities

        // Validation
        if (!order.items || order.items.length === 0) {
            throw new Error("No items");
        }

        // Price calculation
        let total = 0;
        for (let item of order.items) {
            total += item.price * item.quantity;
        }

        // Tax calculation
        total += total * 0.18;

        // Database save (coupling to MySQL)
        this.mysqlConnection.query(
            "INSERT INTO orders VALUES (" + total + ")"
        );

        // Email notification
        sendEmail(order.customerEmail, "Order placed: " + total);

        return total;
    }
}
```

### After: Following Principles

```
// SRP: Each class has one responsibility

class OrderValidator {
    validate(order) {
        if (!order.items || order.items.length === 0) {
            throw new ValidationError("No items");
        }
    }
}

class PriceCalculator {
    calculate(items) {
        return items.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );
    }
}

class TaxCalculator {
    calculate(amount, rate = 0.18) {
        return amount * rate;
    }
}

// DIP: Depend on abstraction
interface IOrderRepository {
    save(order);
}

class OrderRepository implements IOrderRepository {
    save(order) {
        // Database implementation
    }
}

interface INotificationService {
    notify(recipient, message);
}

class EmailNotificationService implements INotificationService {
    notify(recipient, message) {
        // Email implementation
    }
}

// OCP: Open for extension
class OrderProcessor {
    constructor(
        validator,
        priceCalculator,
        taxCalculator,
        repository,
        notificationService
    ) {
        // Dependency injection
    }

    process(order) {
        this.validator.validate(order);
        const subtotal = this.priceCalculator.calculate(order.items);
        const tax = this.taxCalculator.calculate(subtotal);
        const total = subtotal + tax;

        order.total = total;
        this.repository.save(order);
        this.notificationService.notify(
            order.customerEmail,
            `Order placed: ${total}`
        );

        return total;
    }
}
```

---

## Summary

- Cohesion measures how related elements within a module are (higher is better)
- Coupling measures dependencies between modules (lower is better)
- SOLID principles guide object-oriented design
- DRY, KISS, and YAGNI help avoid common pitfalls
- Information hiding protects internal implementation details
- Good modular design makes software easier to maintain and extend

---

## Key Terms

| Term | Definition |
|------|------------|
| **Cohesion** | Degree to which elements in a module belong together |
| **Coupling** | Degree of interdependence between modules |
| **SOLID** | Five principles for OO design |
| **Abstraction** | Hiding complex details behind simple interface |
| **Encapsulation** | Bundling data and methods, hiding internals |
| **Modularity** | Dividing system into independent modules |
