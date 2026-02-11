---
title: "Knowledge Representation Methods"
lastUpdated: "2026-02-10"
---

# Knowledge Representation Methods

## Introduction

**Knowledge Representation (KR)** is the field of AI concerned with how knowledge can be represented symbolically and manipulated in an automated way by reasoning programs.

### Why Knowledge Representation?

```
+--------------------------------------------------+
|              Knowledge-Based Systems              |
+--------------------------------------------------+
|                                                  |
|  Raw Data → Information → Knowledge → Wisdom     |
|                                                  |
|  Knowledge must be:                              |
|  • Represented (encoded in computer-usable form) |
|  • Stored (in knowledge base)                    |
|  • Retrieved (efficiently accessed)              |
|  • Reasoned about (inference)                    |
|                                                  |
+--------------------------------------------------+
```

## Types of Knowledge

### Classification

| Type | Description | Example |
|------|-------------|---------|
| **Declarative** | Facts about the world | "Paris is the capital of France" |
| **Procedural** | How to do something | Steps to solve a quadratic equation |
| **Heuristic** | Rules of thumb | "If traffic is heavy, take the highway" |
| **Meta-knowledge** | Knowledge about knowledge | "This rule is highly reliable" |
| **Structural** | Knowledge about structure | "A car has four wheels" |

### Knowledge Hierarchy

```
                 Meta-Knowledge
                      │
          ┌───────────┴───────────┐
          │                       │
    Heuristic               Structural
    Knowledge               Knowledge
          │                       │
          └───────────┬───────────┘
                      │
              ┌───────┴───────┐
              │               │
         Procedural      Declarative
         Knowledge       Knowledge
```

## Propositional Logic

### Basics

Propositional logic uses **propositions** (statements that are either true or false) connected by logical operators.

### Syntax

```
Symbols:
  P, Q, R, ...     - Propositional symbols
  True, False      - Truth constants

Connectives:
  ¬ (NOT)          - Negation
  ∧ (AND)          - Conjunction
  ∨ (OR)           - Disjunction
  → (IMPLIES)      - Implication
  ↔ (IFF)          - Biconditional
```

### Truth Tables

```
NOT (¬):
+---+----+
| P | ¬P |
+---+----+
| T | F  |
| F | T  |
+---+----+

AND (∧):                  OR (∨):
+---+---+-------+        +---+---+-------+
| P | Q | P ∧ Q |        | P | Q | P ∨ Q |
+---+---+-------+        +---+---+-------+
| T | T |   T   |        | T | T |   T   |
| T | F |   F   |        | T | F |   T   |
| F | T |   F   |        | F | T |   T   |
| F | F |   F   |        | F | F |   F   |
+---+---+-------+        +---+---+-------+

IMPLIES (→):              IFF (↔):
+---+---+-------+        +---+---+-------+
| P | Q | P → Q |        | P | Q | P ↔ Q |
+---+---+-------+        +---+---+-------+
| T | T |   T   |        | T | T |   T   |
| T | F |   F   |        | T | F |   F   |
| F | T |   T   |        | F | T |   F   |
| F | F |   T   |        | F | F |   T   |
+---+---+-------+        +---+---+-------+
```

### Limitations of Propositional Logic

```
Cannot express:
1. Objects and their properties
2. Relations between objects
3. Quantified statements ("All", "Some")

Example limitation:
"All humans are mortal" requires infinite propositions:
  John is mortal.
  Mary is mortal.
  ... (one for each human)
```

## First-Order Predicate Logic (FOPL)

### Components

```
+------------------------------------------+
|         FIRST-ORDER LOGIC SYNTAX          |
+------------------------------------------+
| Constants:    John, 2, Paris              |
| Variables:    x, y, z                     |
| Predicates:   Human(x), Loves(x,y)        |
| Functions:    Father(x), Plus(x,y)        |
| Quantifiers:  ∀ (for all), ∃ (exists)     |
| Connectives:  ¬, ∧, ∨, →, ↔               |
+------------------------------------------+
```

### Examples

```
"All humans are mortal"
∀x (Human(x) → Mortal(x))

"Some students are intelligent"
∃x (Student(x) ∧ Intelligent(x))

"Everyone loves someone"
∀x ∃y Loves(x, y)

"Someone is loved by everyone"
∃y ∀x Loves(x, y)

Note: Order of quantifiers matters!
∀x ∃y Loves(x,y) ≠ ∃y ∀x Loves(x,y)
```

### Inference Rules

```
Modus Ponens:
  P → Q
  P
  -------
  ∴ Q

Modus Tollens:
  P → Q
  ¬Q
  -------
  ∴ ¬P

Universal Instantiation:
  ∀x P(x)
  ----------
  ∴ P(c)    for any constant c

Existential Instantiation:
  ∃x P(x)
  ----------
  ∴ P(c)    for a new constant c
```

## Semantic Networks

### Concept

Semantic networks represent knowledge as a graph where nodes are concepts and edges are relationships.

### Basic Structure

```
+----------+     IS-A      +----------+
|  Animal  |<--------------| Mammal   |
+----------+               +----------+
      △                         △
      │                         │
    IS-A                      IS-A
      │                         │
+----------+               +----------+
|   Bird   |               |   Dog    |
+----------+               +----------+
      △                         △
      │                         │
    IS-A                    INSTANCE
      │                         │
+----------+               +----------+
|  Canary  |               |  Fido    |
+----------+               +----------+
```

### Example: Animal Kingdom

```
                        +------------+
                        |   Thing    |
                        +------------+
                              │
                            IS-A
                              │
                        +------------+
                        |  Living    |
                        |  Thing     |
                        +------------+
                         /         \
                      IS-A        IS-A
                       /             \
              +--------+           +--------+
              | Plant  |           | Animal |
              +--------+           +--------+
                                    /    \
                                 IS-A   IS-A
                                  /        \
                         +--------+      +--------+
                         |  Bird  |      | Mammal |
                         +--------+      +--------+
                             │               │
                 +-------+---+---+       +---+---+
                 │       │       │       │       │
              +-----+ +-----+ +-----+ +-----+ +-----+
              |Robin| |Eagle| |Penguin|  Dog |  Cat |
              +-----+ +-----+ +-----+ +-----+ +-----+

Properties:
  Bird ──HAS──▶ Wings
  Bird ──CAN──▶ Fly
  Penguin ──CAN──▶ Swim
  Penguin ──CANNOT──▶ Fly (overrides Bird's CAN-Fly)
```

### Inheritance in Semantic Networks

```
                    +-------------+
                    |   Animal    |
                    | HAS: skin   |
                    | CAN: move   |
                    +-------------+
                          │
                        IS-A
                          │
                    +-------------+
                    |    Bird     |
                    | HAS: wings  |
                    | HAS: feathers|
                    | CAN: fly    |
                    +-------------+
                          │
                        IS-A
                          │
                    +-------------+
                    |   Canary    |
                    | COLOR: yellow|
                    | CAN: sing   |
                    +-------------+

Query: What can a Canary do?
Answer: sing (own property)
        fly (inherited from Bird)
        move (inherited from Animal)
```

### Advantages and Limitations

| Advantages | Limitations |
|------------|-------------|
| Visual and intuitive | Limited expressiveness |
| Supports inheritance | Ambiguous semantics |
| Efficient property lookup | Difficult to represent complex relations |
| Natural for taxonomies | No standard notation |

## Frames

### Concept

Frames represent stereotyped situations using a structured collection of **slots** and **fillers**.

### Frame Structure

```
FRAME: Car
+---------------------------+
| Slot          | Value     |
+---------------------------+
| IS-A          | Vehicle   |
| NUM-WHEELS    | 4         |
| HAS-ENGINE    | True      |
| FUEL-TYPE     | Gasoline  |
| DEFAULT-COLOR | White     |
| MANUFACTURER  | <varies>  |
+---------------------------+

FRAME: Sports-Car
+---------------------------+
| Slot          | Value     |
+---------------------------+
| IS-A          | Car       |
| NUM-DOORS     | 2         |
| TOP-SPEED     | >150 mph  |
| PRICE-RANGE   | High      |
+---------------------------+

FRAME: My-Ferrari
+---------------------------+
| Slot          | Value     |
+---------------------------+
| INSTANCE-OF   | Sports-Car|
| COLOR         | Red       |
| MANUFACTURER  | Ferrari   |
| MODEL         | 458       |
| YEAR          | 2020      |
+---------------------------+
```

### Slot Properties

```
SLOT: Age
+--------------------------------+
| Property      | Value          |
+--------------------------------+
| TYPE          | Integer        |
| DEFAULT       | 0              |
| IF-NEEDED     | Calculate-Age  |
| IF-ADDED      | Update-Records |
| IF-REMOVED    | Archive-Data   |
| CONSTRAINTS   | 0 <= Age <= 150|
+--------------------------------+

Types of slot properties:
• VALUE:       Actual filler
• DEFAULT:     Default if no value specified
• IF-NEEDED:   Procedure to compute value
• IF-ADDED:    Procedure when value added
• IF-REMOVED:  Procedure when value removed
• CONSTRAINTS: Validity rules
```

### Example: Restaurant Frame

```
FRAME: Restaurant
+----------------------------------------+
| Slot           | Value/Default          |
+----------------------------------------+
| IS-A           | Business               |
| SPECIALIZATION | <type of cuisine>      |
| TYPICAL-EVENTS | Eating                 |
| ROLES          | Customer, Waiter, Chef |
| PROPS          | Tables, Menu, Food     |
| ENTRY          | Customer enters        |
| ORDERING       | Customer orders food   |
| EATING         | Customer eats food     |
| PAYING         | Customer pays bill     |
| EXIT           | Customer leaves        |
+----------------------------------------+

FRAME: Italian-Restaurant
+----------------------------------------+
| Slot           | Value/Default          |
+----------------------------------------+
| IS-A           | Restaurant             |
| SPECIALIZATION | Italian                |
| TYPICAL-FOOD   | Pizza, Pasta, Risotto  |
| TYPICAL-DRINKS | Wine, Espresso         |
| DECOR          | Italian-themed         |
+----------------------------------------+
```

## Scripts

### Concept

Scripts represent stereotyped sequences of events (scenarios). They are a type of frame specialized for representing procedural knowledge.

### Script Structure

```
SCRIPT: Restaurant
+------------------------------------------------+
| Entry Conditions:                               |
|   - Customer is hungry                          |
|   - Customer has money                          |
+------------------------------------------------+
| Results:                                        |
|   - Customer is not hungry                      |
|   - Customer has less money                     |
|   - Restaurant has more money                   |
+------------------------------------------------+
| Props: Tables, Menu, Food, Check, Money         |
+------------------------------------------------+
| Roles: Customer (C), Waiter (W), Chef (Ch)      |
+------------------------------------------------+
| Scenes:                                         |
+------------------------------------------------+

Scene 1: Entering
  C enters restaurant
  C looks for table
  C sits down at table

Scene 2: Ordering
  W brings menu
  C reads menu
  C decides on food
  C signals W
  W arrives at table
  C orders food
  W goes to kitchen

Scene 3: Eating
  Ch prepares food
  W brings food to C
  C eats food

Scene 4: Leaving
  W brings check
  C pays check
  C leaves tip
  C exits restaurant
```

### Script Inference Example

```
Story: "John went to a restaurant. He ordered pasta.
        He left a big tip."

Questions the script can answer:

Q: Did John eat?
A: Yes (Scene 3 - standard progression)

Q: Did John pay?
A: Yes (Scene 4 - required before leaving tip)

Q: Who brought the food?
A: The waiter (Script role assignment)

Q: Was John hungry before?
A: Yes (Entry condition)

Q: Did John sit at a table?
A: Yes (Scene 1 - standard progression)
```

## Ontologies

### Concept

An **ontology** is a formal, explicit specification of a shared conceptualization. It defines the vocabulary and relationships in a domain.

### Components

```
+------------------------------------------+
|              ONTOLOGY COMPONENTS          |
+------------------------------------------+
| Classes:     Categories of objects        |
| Instances:   Individual objects           |
| Attributes:  Properties of classes        |
| Relations:   Relationships between classes|
| Axioms:      Constraints and rules        |
| Events:      Changes in attributes        |
+------------------------------------------+
```

### Example: University Ontology

```
CLASSES:
  ┌─────────────────────────────────────────┐
  │              Organization               │
  │                   │                     │
  │       ┌───────────┴───────────┐         │
  │       │                       │         │
  │   University              Company       │
  │       │                                 │
  │   ┌───┴───┐                            │
  │   │       │                            │
  │ Faculty Department                      │
  └─────────────────────────────────────────┘

  ┌─────────────────────────────────────────┐
  │                 Person                   │
  │                   │                     │
  │       ┌───────────┼───────────┐         │
  │       │           │           │         │
  │   Student     Faculty      Staff        │
  │       │           │                     │
  │   ┌───┴───┐   ┌───┴───┐                │
  │   │       │   │       │                │
  │ Undergrad Grad Professor Lecturer       │
  └─────────────────────────────────────────┘

RELATIONS:
  Student ──ENROLLED_IN──▶ University
  Student ──TAKES──▶ Course
  Professor ──TEACHES──▶ Course
  Department ──OFFERS──▶ Course
  Faculty ──BELONGS_TO──▶ Department

ATTRIBUTES:
  Person: name, age, address
  Student: student_id, GPA, major
  Course: course_id, credits, title
```

### OWL (Web Ontology Language)

```xml
<!-- Example OWL class definition -->
<owl:Class rdf:ID="Student">
  <rdfs:subClassOf rdf:resource="#Person"/>
  <rdfs:label>Student</rdfs:label>
</owl:Class>

<owl:ObjectProperty rdf:ID="enrolledIn">
  <rdfs:domain rdf:resource="#Student"/>
  <rdfs:range rdf:resource="#University"/>
</owl:ObjectProperty>

<owl:DatatypeProperty rdf:ID="hasGPA">
  <rdfs:domain rdf:resource="#Student"/>
  <rdfs:range rdf:resource="&xsd;float"/>
</owl:DatatypeProperty>
```

## Production Rules

### Concept

Production rules are IF-THEN rules used to represent knowledge in rule-based systems.

### Structure

```
IF <condition> THEN <action>

Also written as:
  <condition> → <action>
  <antecedent> → <consequent>
  <LHS> → <RHS>
```

### Examples

```
Rule 1: Animal Classification
IF   animal has feathers
AND  animal can fly
THEN animal is a bird

Rule 2: Medical Diagnosis
IF   patient has fever > 101°F
AND  patient has sore throat
AND  patient has swollen glands
THEN patient may have strep throat
     (confidence: 0.7)

Rule 3: Traffic Control
IF   traffic_density > HIGH
AND  time_of_day = RUSH_HOUR
THEN signal_duration = EXTENDED
```

### Rule Network

```
              Facts (Working Memory)
        ┌───────────┬───────────────┐
        │           │               │
        ▼           ▼               ▼
    +-------+   +-------+       +-------+
    |Rule 1 |   |Rule 2 |  ...  |Rule n |
    +-------+   +-------+       +-------+
        │           │               │
        └───────────┴───────┬───────┘
                            │
                            ▼
                    Inference Engine
                            │
                    ┌───────┴───────┐
                    ▼               ▼
              New Facts        Actions
```

## Comparison of KR Methods

### Summary Table

| Method | Structure | Best For | Limitations |
|--------|-----------|----------|-------------|
| Propositional Logic | Symbols + connectives | Simple boolean reasoning | No variables, limited expressiveness |
| First-Order Logic | Predicates + quantifiers | Complex reasoning | Computationally expensive |
| Semantic Networks | Nodes + labeled edges | Taxonomies, inheritance | Ambiguous semantics |
| Frames | Slots + fillers | Stereotyped concepts | Rigid structure |
| Scripts | Event sequences | Procedural knowledge | Domain-specific |
| Ontologies | Classes + relations | Shared vocabularies | Complex to build |
| Production Rules | IF-THEN rules | Expert systems | Rule conflicts |

### When to Use What

```
Decision Guide:

Need to represent...

Taxonomies/Hierarchies ──────────▶ Semantic Networks
Stereotyped Objects ─────────────▶ Frames
Event Sequences ─────────────────▶ Scripts
Expert Knowledge ────────────────▶ Production Rules
Shared Domain Model ─────────────▶ Ontologies
Complex Logical Relations ───────▶ First-Order Logic
Simple True/False Facts ─────────▶ Propositional Logic
```

## Summary

| Concept | Key Points |
|---------|------------|
| **Knowledge Types** | Declarative, Procedural, Heuristic, Meta, Structural |
| **Propositional Logic** | Boolean statements with connectives |
| **First-Order Logic** | Predicates, variables, quantifiers |
| **Semantic Networks** | Graph-based, nodes and relationships |
| **Frames** | Structured slots and fillers |
| **Scripts** | Stereotyped event sequences |
| **Ontologies** | Formal shared conceptualizations |
| **Production Rules** | IF-THEN rules for reasoning |

## Key Formulas

```
Propositional Logic:
P → Q ≡ ¬P ∨ Q
P ↔ Q ≡ (P → Q) ∧ (Q → P)

First-Order Logic:
¬∀x P(x) ≡ ∃x ¬P(x)
¬∃x P(x) ≡ ∀x ¬P(x)

Inheritance (Semantic Networks):
Property(X) = Own-Property(X) ∪ Inherited-Property(Parent(X))
```

## Practice Questions

1. **Convert to first-order logic:**
   - "Every student who studies hard passes the exam"
   - "Some professors teach multiple courses"
   - "No one can be both a student and a professor"

2. **Draw a semantic network** for a computer science department showing classes, students, professors, and courses.

3. **Design a frame system** for representing different types of vehicles.

4. **Write a script** for the "going to the movies" scenario.

5. **Compare frames and semantic networks.** When would you prefer one over the other?

6. **Create production rules** for a simple medical diagnosis system.
