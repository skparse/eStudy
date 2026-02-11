---
title: "UML Diagrams"
lastUpdated: "2026-02-10"
---

# UML Diagrams

Unified Modeling Language (UML) is a standardized visual modeling language used to specify, visualize, construct, and document software systems. UML provides a way to communicate system design among stakeholders.

---

## What is UML?

UML (Unified Modeling Language) is a general-purpose modeling language that provides a standard way to visualize the design of a system.

### UML Diagram Categories

```
+------------------------------------------------------------------+
|                      UML DIAGRAM TYPES                            |
+------------------------------------------------------------------+
|                                                                   |
|                        UML Diagrams                               |
|                             |                                     |
|            +----------------+----------------+                    |
|            |                                 |                    |
|     STRUCTURAL                        BEHAVIORAL                  |
|     (Static View)                     (Dynamic View)              |
|            |                                 |                    |
|  +-------------------+          +------------------------+        |
|  | - Class Diagram   |          | - Use Case Diagram     |        |
|  | - Object Diagram  |          | - Sequence Diagram     |        |
|  | - Component Diagram|         | - Activity Diagram     |        |
|  | - Deployment Diagram|        | - State Machine Diagram|        |
|  | - Package Diagram |          | - Communication Diagram|        |
|  | - Composite Struct.|         | - Timing Diagram       |        |
|  +-------------------+          +------------------------+        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 1. Class Diagram

Class diagrams show the static structure of a system, including classes, their attributes, methods, and relationships.

### Class Notation

```
+------------------------------------------------------------------+
|                     CLASS NOTATION                                |
+------------------------------------------------------------------+
|                                                                   |
|  +--------------------------------+                               |
|  |         ClassName              |  <-- Class Name               |
|  +--------------------------------+                               |
|  | - privateAttribute: Type       |  <-- Attributes               |
|  | # protectedAttribute: Type     |      - private                |
|  | + publicAttribute: Type        |      # protected              |
|  | ~ packageAttribute: Type       |      + public                 |
|  +--------------------------------+      ~ package                |
|  | + publicMethod(): ReturnType   |  <-- Methods                  |
|  | - privateMethod(param: Type)   |                               |
|  | # protectedMethod(): void      |                               |
|  +--------------------------------+                               |
|                                                                   |
|  Visibility Modifiers:                                            |
|  + Public    : Accessible from anywhere                           |
|  - Private   : Accessible only within class                       |
|  # Protected : Accessible within class and subclasses             |
|  ~ Package   : Accessible within same package                     |
|                                                                   |
+------------------------------------------------------------------+
```

### Class Relationships

```
+------------------------------------------------------------------+
|                   CLASS RELATIONSHIPS                             |
+------------------------------------------------------------------+
|                                                                   |
| 1. ASSOCIATION (uses/knows about)                                 |
|    +--------+                    +--------+                       |
|    | ClassA |--------------------| ClassB |                       |
|    +--------+                    +--------+                       |
|                                                                   |
| 2. AGGREGATION (has-a, weak ownership)                           |
|    +----------+                  +--------+                       |
|    |Department|<>----------------| Employee|                      |
|    +----------+                  +--------+                       |
|    (Department has Employees, Employees can exist independently)  |
|                                                                   |
| 3. COMPOSITION (has-a, strong ownership)                         |
|    +-------+                     +--------+                       |
|    | House |<*>------------------| Room   |                       |
|    +-------+                     +--------+                       |
|    (House contains Rooms, Rooms cannot exist without House)       |
|                                                                   |
| 4. INHERITANCE / GENERALIZATION (is-a)                           |
|    +---------+                                                    |
|    |  Animal |                                                    |
|    +----+----+                                                    |
|         ^                                                         |
|         |                                                         |
|    +----+----+                                                    |
|    |   Dog   |                                                    |
|    +---------+                                                    |
|                                                                   |
| 5. REALIZATION / IMPLEMENTATION                                   |
|    +------------+                                                 |
|    |<<interface>>|                                                |
|    |  Flyable   |                                                 |
|    +-----+------+                                                 |
|          ^                                                        |
|          :                                                        |
|    +-----+------+                                                 |
|    |   Bird     |                                                 |
|    +------------+                                                 |
|                                                                   |
| 6. DEPENDENCY (uses)                                              |
|    +--------+                    +--------+                       |
|    | ClassA |- - - - - - - - - ->| ClassB |                       |
|    +--------+                    +--------+                       |
|                                                                   |
+------------------------------------------------------------------+
```

### Multiplicity in Relationships

```
+------------------------------------------------------------------+
|                     MULTIPLICITY                                  |
+------------------------------------------------------------------+
|                                                                   |
|  Notation    Meaning                                              |
|  --------    -------                                              |
|     1        Exactly one                                          |
|     0..1     Zero or one                                          |
|     *        Zero or more                                         |
|     1..*     One or more                                          |
|     n        Exactly n                                            |
|     n..m     Between n and m                                      |
|                                                                   |
|  Examples:                                                        |
|                                                                   |
|  +---------+  1      *  +----------+                              |
|  | Company |------------|  Employee|                              |
|  +---------+            +----------+                              |
|  (1 Company has many Employees)                                   |
|                                                                   |
|  +----------+  1      0..1  +----------+                          |
|  | Employee |--------------| ParkingSpot|                         |
|  +----------+              +----------+                           |
|  (1 Employee has 0 or 1 ParkingSpot)                             |
|                                                                   |
+------------------------------------------------------------------+
```

### Complete Class Diagram Example

```
+------------------------------------------------------------------+
|            LIBRARY MANAGEMENT SYSTEM - CLASS DIAGRAM              |
+------------------------------------------------------------------+
|                                                                   |
|                        +------------------+                       |
|                        |      Person      |                       |
|                        +------------------+                       |
|                        | - name: String   |                       |
|                        | - email: String  |                       |
|                        | - phone: String  |                       |
|                        +------------------+                       |
|                        | + getDetails()   |                       |
|                        +--------+---------+                       |
|                                 ^                                 |
|                +----------------+----------------+                |
|                |                                 |                |
|    +-----------+----------+         +-----------+----------+      |
|    |       Member         |         |      Librarian       |      |
|    +----------------------+         +----------------------+      |
|    | - memberId: String   |         | - employeeId: String |      |
|    | - memberSince: Date  |         | - department: String |      |
|    +----------------------+         +----------------------+      |
|    | + borrowBook()       |         | + addBook()          |      |
|    | + returnBook()       |         | + removeBook()       |      |
|    | + payFine()          |         | + issueFine()        |      |
|    +----------+-----------+         +----------------------+      |
|               |                                                   |
|               | borrows                                           |
|               |  *                                                |
|    +----------+-----------+                                       |
|    |    BorrowRecord      |                                       |
|    +----------------------+        +----------------------+       |
|    | - borrowDate: Date   |        |        Book          |       |
|    | - dueDate: Date      |        +----------------------+       |
|    | - returnDate: Date   | 1    * | - isbn: String       |       |
|    | - fineAmount: float  |--------| - title: String      |       |
|    +----------------------+        | - author: String     |       |
|    | + calculateFine()    |        | - publisher: String  |       |
|    +----------------------+        | - available: boolean |       |
|                                    +----------------------+       |
|                                    | + getDetails()       |       |
|                                    | + checkAvailability()|       |
|                                    +----------------------+       |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 2. Use Case Diagram

Use case diagrams show the functional requirements of a system from the user's perspective.

### Use Case Notation

```
+------------------------------------------------------------------+
|                   USE CASE NOTATION                               |
+------------------------------------------------------------------+
|                                                                   |
|  Actor (Stick Figure):        Use Case (Oval):                    |
|                                                                   |
|       O                       +------------------+                |
|      /|\                      |    Use Case      |                |
|      / \                      |     Name         |                |
|    Actor Name                 +------------------+                |
|                                                                   |
|  System Boundary (Rectangle):                                     |
|  +------------------------------------------+                     |
|  |              System Name                 |                     |
|  |                                          |                     |
|  |    +------------+    +------------+      |                     |
|  |    | Use Case 1 |    | Use Case 2 |      |                     |
|  |    +------------+    +------------+      |                     |
|  |                                          |                     |
|  +------------------------------------------+                     |
|                                                                   |
+------------------------------------------------------------------+
```

### Use Case Relationships

```
+------------------------------------------------------------------+
|                USE CASE RELATIONSHIPS                             |
+------------------------------------------------------------------+
|                                                                   |
| 1. INCLUDE (Required behavior)                                    |
|                                                                   |
|    +-----------+    <<include>>     +-----------+                 |
|    | Place     |------------------>>|  Login    |                 |
|    | Order     |                    |           |                 |
|    +-----------+                    +-----------+                 |
|    (Placing order ALWAYS requires login)                          |
|                                                                   |
| 2. EXTEND (Optional behavior)                                     |
|                                                                   |
|    +-----------+    <<extend>>      +-----------+                 |
|    | Apply     |<<------------------| Purchase  |                 |
|    | Coupon    |                    | Item      |                 |
|    +-----------+                    +-----------+                 |
|    (Applying coupon is OPTIONAL during purchase)                  |
|                                                                   |
| 3. GENERALIZATION (Inheritance)                                   |
|                                                                   |
|              +-----------+                                        |
|              |   Pay     |                                        |
|              +-----------+                                        |
|                    ^                                              |
|          +---------+---------+                                    |
|          |                   |                                    |
|    +-----------+       +-----------+                              |
|    | Pay by    |       | Pay by    |                              |
|    | Card      |       | UPI       |                              |
|    +-----------+       +-----------+                              |
|                                                                   |
+------------------------------------------------------------------+
```

### Complete Use Case Diagram Example

```
+------------------------------------------------------------------+
|           ONLINE SHOPPING SYSTEM - USE CASE DIAGRAM               |
+------------------------------------------------------------------+
|                                                                   |
|                                                                   |
|    +----------------------------------------------------+         |
|    |              Online Shopping System                |         |
|    |                                                    |         |
|    |                                                    |         |
|    |    +------------+         +----------------+       |         |
|  O |    |   Browse   |         |  Search        |       |         |
| /|\|--->|  Products  |         |  Products      |       |         |
| / \|    +------------+         +--------+-------+       |         |
|    |                                    |               |         |
|Customer                                 |               |         |
|    |    +------------+    <<include>>   |               |         |
|    |--->| Add to     |<-----------------+               |         |
|    |    | Cart       |                                  |         |
|    |    +-----+------+                                  |         |
|    |          |                                         |         |
|    |          |<<include>>                              |         |
|    |          v                                         |         |
|    |    +-----+------+         +----------------+       |         |
|    |--->|  Checkout  |-------->|    Login       |       |         |
|    |    +-----+------+ <<incl>>+----------------+       |         |
|    |          |                                         |         |
|    |          |<<extend>>                               |         |
|    |          v                                         |         |
|    |    +-----+------+                                  |         |
|    |    |Apply Coupon|                                  |         |
|    |    +------------+                                  |         |
|    |                                                    |         |
|    |    +------------+                                  |         |
|    |--->|  Pay       |                                  |    O    |
|    |    +-----+------+                                  |   /|\   |
|    |          ^                                         |   / \   |
|    |    +-----+------+                                  |  Admin  |
|    |    |            |                                  |         |
|    |  +-+----+   +---+-----+    +----------------+      |         |
|    |  |Card  |   | UPI     |   | Manage Products|<-----|         |
|    |  +------+   +---------+   +----------------+      |         |
|    |                           +----------------+      |         |
|    |                           | Manage Orders  |<-----|         |
|    |                           +----------------+      |         |
|    |                           +----------------+      |         |
|    |                           | View Reports   |<-----|         |
|    |                           +----------------+      |         |
|    +----------------------------------------------------+         |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 3. Sequence Diagram

Sequence diagrams show object interactions arranged in time sequence, depicting the messages exchanged between objects.

### Sequence Diagram Notation

```
+------------------------------------------------------------------+
|                SEQUENCE DIAGRAM NOTATION                          |
+------------------------------------------------------------------+
|                                                                   |
|  Object/Actor       Lifeline           Message Types              |
|  +--------+         +--------+                                    |
|  | Object |         | Object |         -------->  Synchronous     |
|  +---+----+         +---+----+         - - - - >  Asynchronous    |
|      |                  |              <--------  Return          |
|      |                  |                                         |
|   Lifeline           Lifeline          Activation Box:            |
|      |                  |              +--+                       |
|      |                  |              |  | (Processing)          |
|      |                  |              +--+                       |
|                                                                   |
|  Combined Fragments:                                              |
|  +----------------+                                               |
|  | opt | [condition]|  Optional (if)                              |
|  +----------------+                                               |
|  | alt | [cond1]  |    Alternative (if-else)                      |
|  |     |----------|                                               |
|  |     | [cond2]  |                                               |
|  +----------------+                                               |
|  | loop| [condition]|  Loop (while)                               |
|  +----------------+                                               |
|                                                                   |
+------------------------------------------------------------------+
```

### Complete Sequence Diagram Example

```
+------------------------------------------------------------------+
|            ONLINE PURCHASE - SEQUENCE DIAGRAM                     |
+------------------------------------------------------------------+
|                                                                   |
|  Customer      WebUI      OrderService   PaymentService  Database |
|     |            |              |              |             |    |
|     |  browse()  |              |              |             |    |
|     |----------->|              |              |             |    |
|     |            |              |              |             |    |
|     |  products  |              |              |             |    |
|     |<-----------|              |              |             |    |
|     |            |              |              |             |    |
|     | addToCart()|              |              |             |    |
|     |----------->|              |              |             |    |
|     |            |              |              |             |    |
|     |  checkout()|              |              |             |    |
|     |----------->|              |              |             |    |
|     |            |              |              |             |    |
|     |            |createOrder() |              |             |    |
|     |            |------------->|              |             |    |
|     |            |              |              |             |    |
|     |            |              |validateCart()|             |    |
|     |            |              |------------->|             |    |
|     |            |              |<-------------|             |    |
|     |            |              |              |             |    |
|     |            |              |processPayment()            |    |
|     |            |              |------------->|             |    |
|     |            |              |              |             |    |
|     |            |              |              |  charge()   |    |
|     |            |              |              |------------>|    |
|     |            |              |              |<------------|    |
|     |            |              |              |             |    |
|     |            |              |<-------------|             |    |
|     |            |              |  payment OK  |             |    |
|     |            |              |              |             |    |
|     |            |              |  saveOrder() |             |    |
|     |            |              |---------------------------->|   |
|     |            |              |<----------------------------|   |
|     |            |              |              |             |    |
|     |            |<-------------|              |             |    |
|     |            |  order ID    |              |             |    |
|     |            |              |              |             |    |
|     |<-----------|              |              |             |    |
|     |  confirmation             |              |             |    |
|     |            |              |              |             |    |
|                                                                   |
+------------------------------------------------------------------+
```

### Sequence Diagram with Fragments

```
+------------------------------------------------------------------+
|          ATM WITHDRAWAL - SEQUENCE DIAGRAM WITH FRAGMENTS         |
+------------------------------------------------------------------+
|                                                                   |
|    User          ATM         BankServer      Account              |
|     |             |               |              |                |
|     | insertCard()|               |              |                |
|     |------------>|               |              |                |
|     |             |               |              |                |
|     | enterPIN()  |               |              |                |
|     |------------>|               |              |                |
|     |             |               |              |                |
|     |             | validatePIN() |              |                |
|     |             |-------------->|              |                |
|     |             |               |              |                |
|     |             |               | checkPIN()   |                |
|     |             |               |------------->|                |
|     |             |               |<-------------|                |
|     |             |               |              |                |
|   +-+-------------+---------------+--------------+-+              |
|   | alt | [PIN valid]             |              | |              |
|   |     |             |<----------|              | |              |
|   |     |             |  valid    |              | |              |
|   |     |             |           |              | |              |
|   |     | enterAmount()|          |              | |              |
|   |     |------------>|           |              | |              |
|   |     |             |           |              | |              |
|   |     |             |withdraw() |              | |              |
|   |     |             |---------->|              | |              |
|   |     |             |           |              | |              |
|   |     |             |           | debit()      | |              |
|   |     |             |           |------------->| |              |
|   |     |             |           |<-------------| |              |
|   |     |             |           |              | |              |
|   |     |             |<----------|              | |              |
|   |     |             |   OK      |              | |              |
|   |     |             |           |              | |              |
|   |     |<------------|           |              | |              |
|   |     | dispenseCash|           |              | |              |
|   |-----|-------------|-----------|--------------|--              |
|   |     | [PIN invalid]           |              | |              |
|   |     |             |<----------|              | |              |
|   |     |             |  invalid  |              | |              |
|   |     |<------------|           |              | |              |
|   |     | error msg   |           |              | |              |
|   +-+---+-------------+-----------+--------------+-+              |
|     |             |               |              |                |
|     |             |               |              |                |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 4. Activity Diagram

Activity diagrams show the workflow from one activity to another, similar to flowcharts but with support for parallel processing.

### Activity Diagram Notation

```
+------------------------------------------------------------------+
|               ACTIVITY DIAGRAM NOTATION                           |
+------------------------------------------------------------------+
|                                                                   |
|  Initial Node:        Final Node:         Activity:               |
|       (*)               (O)             +----------+              |
|       (filled)          (filled         | Activity |              |
|                         with border)    +----------+              |
|                                                                   |
|  Decision Node:       Merge Node:       Fork/Join:                |
|       <>                 <>              ========                  |
|   (diamond)           (diamond)         (thick bar)               |
|                                                                   |
|  Control Flow:        Swimlane:                                   |
|      ---->          +--------+--------+                           |
|                     | Lane1  | Lane2  |                           |
|                     |        |        |                           |
|                     +--------+--------+                           |
|                                                                   |
+------------------------------------------------------------------+
```

### Complete Activity Diagram Example

```
+------------------------------------------------------------------+
|              ORDER PROCESSING - ACTIVITY DIAGRAM                  |
+------------------------------------------------------------------+
|                                                                   |
|    Customer              System               Warehouse           |
|  +-----------+      +-------------+        +-------------+        |
|  |           |      |             |        |             |        |
|  |    (*)    |      |             |        |             |        |
|  |     |     |      |             |        |             |        |
|  |     v     |      |             |        |             |        |
|  | +-------+ |      |             |        |             |        |
|  | |Browse | |      |             |        |             |        |
|  | |Products| |     |             |        |             |        |
|  | +---+---+ |      |             |        |             |        |
|  |     |     |      |             |        |             |        |
|  |     v     |      |             |        |             |        |
|  | +-------+ |      |             |        |             |        |
|  | |Add to | |      |             |        |             |        |
|  | |Cart   | |      |             |        |             |        |
|  | +---+---+ |      |             |        |             |        |
|  |     |     |      |             |        |             |        |
|  |     v     |      |             |        |             |        |
|  | +-------+ |      |             |        |             |        |
|  | |Checkout| |     |             |        |             |        |
|  | +---+---+ |      |             |        |             |        |
|  |     |     |      |             |        |             |        |
|  |     +-----|----->| +--------+  |        |             |        |
|  |           |      | |Validate|  |        |             |        |
|  |           |      | |Order   |  |        |             |        |
|  |           |      | +---+----+  |        |             |        |
|  |           |      |     |       |        |             |        |
|  |           |      |    <>       |        |             |        |
|  |           |      |   /  \      |        |             |        |
|  |           |      |  /    \     |        |             |        |
|  |           |      | Valid? Invalid       |             |        |
|  |           |      |  |      \   |        |             |        |
|  |           |      |  v       \  |        |             |        |
|  |           |      | ========  | |        |             |        |
|  |           |      | (fork)    | |        |             |        |
|  |           |      |  |    |   | |        |             |        |
|  |           |      |  |    +---|--------->| +--------+  |        |
|  |           |      |  |        | |        | |Check   |  |        |
|  |           |      |  v        | |        | |Stock   |  |        |
|  |           |      |+-------+  | |        | +---+----+  |        |
|  |           |      ||Process|  | |        |     |       |        |
|  |           |      ||Payment|  | |        |     v       |        |
|  |           |      |+---+---+  | |        | +--------+  |        |
|  |           |      |    |      | |        | |Pack    |  |        |
|  |           |      |    |      | |        | |Order   |  |        |
|  |           |      |    |      | |        | +---+----+  |        |
|  |           |      |    v      | |        |     |       |        |
|  |           |      | ========  | |        |     |       |        |
|  |           |      | (join)    |<|--------+-----+       |        |
|  |           |      |    |      | |        |             |        |
|  |           |      |    v      | |        |             |        |
|  |           |      |+-------+  | |        | +--------+  |        |
|  |           |      ||Send   |  | |        | |Ship    |  |        |
|  |           |      ||Confirm|  | |--------|>|Order   |  |        |
|  |           |      |+---+---+  | |        | +---+----+  |        |
|  |           |      |    |      | |        |     |       |        |
|  |     +-----|<-----+    v      | |        |     v       |        |
|  | +-------+ |      |   (O)     | |        |    (O)      |        |
|  | |Receive| |      |  Error    | |        |             |        |
|  | |Confirm| |      |   (O)     | |        |             |        |
|  | +---+---+ |      |           | |        |             |        |
|  |     |     |      |           | |        |             |        |
|  |     v     |      |           | |        |             |        |
|  |    (O)    |      |           | |        |             |        |
|  |           |      |           | |        |             |        |
|  +-----------+      +-----------+ |        +-------------+        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 5. State Machine Diagram

State machine diagrams show the different states of an object and the transitions between those states.

### State Machine Notation

```
+------------------------------------------------------------------+
|              STATE MACHINE NOTATION                               |
+------------------------------------------------------------------+
|                                                                   |
|  Initial State:     Final State:       State:                     |
|       (*)              (O)           +----------+                 |
|                     (bull's eye)     |  State   |                 |
|                                      |----------|                 |
|                                      | entry/   |                 |
|                                      | do/      |                 |
|                                      | exit/    |                 |
|                                      +----------+                 |
|                                                                   |
|  Transition:                                                      |
|  +-------+  event[guard]/action  +-------+                        |
|  | State1|---------------------->| State2|                        |
|  +-------+                       +-------+                        |
|                                                                   |
|  Composite State:                                                 |
|  +-----------------------------+                                  |
|  | Composite State             |                                  |
|  |  +-------+     +-------+    |                                  |
|  |  |SubState1|-->|SubState2|  |                                  |
|  |  +-------+     +-------+    |                                  |
|  +-----------------------------+                                  |
|                                                                   |
+------------------------------------------------------------------+
```

### Complete State Machine Diagram Example

```
+------------------------------------------------------------------+
|               ORDER STATE MACHINE DIAGRAM                         |
+------------------------------------------------------------------+
|                                                                   |
|                          (*)                                      |
|                           |                                       |
|                           | createOrder()                         |
|                           v                                       |
|                    +-------------+                                |
|                    |   Created   |                                |
|                    |-------------|                                |
|                    | entry/      |                                |
|                    |  initOrder()|                                |
|                    +------+------+                                |
|                           |                                       |
|                           | submitOrder()                         |
|                           v                                       |
|                    +-------------+                                |
|                    |   Pending   |                                |
|                    |-------------|                                |
|                    | entry/      |                                |
|                    | notifyAdmin()|                               |
|                    +------+------+                                |
|                           |                                       |
|            +--------------+--------------+                        |
|            | approve()                   | reject()               |
|            v                             v                        |
|     +-------------+              +-------------+                  |
|     |  Approved   |              |  Rejected   |                  |
|     |-------------|              |-------------|                  |
|     | entry/      |              | entry/      |                  |
|     | notifyUser()|              | notifyUser()|                  |
|     +------+------+              +------+------+                  |
|            |                            |                         |
|            | pay()                      |                         |
|            v                            |                         |
|     +-------------+                     |                         |
|     |    Paid     |                     |                         |
|     |-------------|                     |                         |
|     | entry/      |                     |                         |
|     | processPayment()                  |                         |
|     +------+------+                     |                         |
|            |                            |                         |
|            | ship()                     |                         |
|            v                            |                         |
|     +-------------+                     |                         |
|     |   Shipped   |                     |                         |
|     |-------------|                     |                         |
|     | entry/      |                     |                         |
|     | updateTracking()                  |                         |
|     +------+------+                     |                         |
|            |                            |                         |
|            | deliver()                  |                         |
|            v                            |                         |
|     +-------------+                     |                         |
|     |  Delivered  |                     |                         |
|     +------+------+                     |                         |
|            |                            |                         |
|            +------------+---------------+                         |
|                         |                                         |
|                         v                                         |
|                       (O)                                         |
|                    (Final State)                                  |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 6. Component Diagram

Component diagrams show the organization and dependencies among components in a system.

```
+------------------------------------------------------------------+
|                    COMPONENT DIAGRAM                              |
+------------------------------------------------------------------+
|                                                                   |
|  +-----------------------------+                                  |
|  |     <<component>>           |                                  |
|  |     Web Application         |                                  |
|  +-----------------------------+                                  |
|              |                                                    |
|              | uses                                               |
|              v                                                    |
|  +-----------------------------+     +-------------------------+  |
|  |     <<component>>           |     |    <<component>>        |  |
|  |     API Gateway             |---->|    Auth Service         |  |
|  +-----------------------------+     +-------------------------+  |
|              |                                                    |
|              | routes                                             |
|              v                                                    |
|  +-------------+---------------+                                  |
|  |             |               |                                  |
|  v             v               v                                  |
|+------------+ +------------+ +------------+                       |
||<<component>>| |<<component>>| |<<component>>|                    |
|| User       | | Order      | | Product    |                       |
|| Service    | | Service    | | Service    |                       |
|+-----+------+ +-----+------+ +-----+------+                       |
|      |              |              |                              |
|      v              v              v                              |
|+------------+ +------------+ +------------+                       |
||<<component>>| |<<component>>| |<<component>>|                    |
|| User DB    | | Order DB   | | Product DB |                       |
|+------------+ +------------+ +------------+                       |
|                                                                   |
+------------------------------------------------------------------+
```

---

## 7. Deployment Diagram

Deployment diagrams show the physical deployment of software components on hardware nodes.

```
+------------------------------------------------------------------+
|                   DEPLOYMENT DIAGRAM                              |
+------------------------------------------------------------------+
|                                                                   |
|  +----------------------------+                                   |
|  |   <<device>>               |                                   |
|  |   Client Machine           |                                   |
|  | +------------------------+ |                                   |
|  | |  <<artifact>>          | |                                   |
|  | |  Web Browser           | |                                   |
|  | +------------------------+ |                                   |
|  +------------+---------------+                                   |
|               |                                                   |
|               | HTTP/HTTPS                                        |
|               v                                                   |
|  +------------+---------------+                                   |
|  |   <<device>>               |                                   |
|  |   Web Server               |                                   |
|  | +------------------------+ |                                   |
|  | |  <<artifact>>          | |                                   |
|  | |  nginx                 | |                                   |
|  | +------------------------+ |                                   |
|  | +------------------------+ |                                   |
|  | |  <<artifact>>          | |                                   |
|  | |  app.jar               | |                                   |
|  | +------------------------+ |                                   |
|  +------------+---------------+                                   |
|               |                                                   |
|               | TCP/IP                                            |
|               v                                                   |
|  +------------+---------------+                                   |
|  |   <<device>>               |                                   |
|  |   Database Server          |                                   |
|  | +------------------------+ |                                   |
|  | |  <<artifact>>          | |                                   |
|  | |  PostgreSQL            | |                                   |
|  | +------------------------+ |                                   |
|  +----------------------------+                                   |
|                                                                   |
+------------------------------------------------------------------+
```

---

## UML Diagram Selection Guide

| Diagram Type | Purpose | When to Use |
|--------------|---------|-------------|
| **Class** | Structure, relationships | OO design, data modeling |
| **Use Case** | User requirements | Requirements gathering |
| **Sequence** | Message flow | Interaction design |
| **Activity** | Workflow | Process modeling |
| **State Machine** | Object lifecycle | Complex state behavior |
| **Component** | System architecture | High-level design |
| **Deployment** | Physical architecture | Infrastructure planning |

---

## Summary

- UML provides standardized diagrams for software modeling
- Structural diagrams show static aspects (Class, Component, Deployment)
- Behavioral diagrams show dynamic aspects (Use Case, Sequence, Activity, State)
- Class diagrams are most commonly used for OO design
- Use case diagrams capture functional requirements
- Sequence diagrams show object interactions over time
- Activity diagrams model workflows and processes
- State machine diagrams show object lifecycle

---

## Key Terms

| Term | Definition |
|------|------------|
| **UML** | Unified Modeling Language for software design |
| **Class Diagram** | Shows classes and their relationships |
| **Use Case** | Describes system functionality from user view |
| **Sequence Diagram** | Shows object interactions in time order |
| **Activity Diagram** | Shows workflow and processes |
| **State Machine** | Shows states and transitions of an object |
| **Multiplicity** | Indicates how many objects participate in relationship |
| **Stereotype** | Extends UML notation (e.g., <<interface>>) |
