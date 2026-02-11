---
title: "Formal Methods"
lastUpdated: "2024-02-10"
---

# Formal Methods in Software Engineering

Formal methods are mathematically-based techniques for specifying, developing, and verifying software and hardware systems. They provide rigorous approaches to ensure system correctness.

---

## What are Formal Methods?

Formal methods use mathematical notation and techniques to specify system requirements and design, enabling precise verification that the implementation meets its specification.

### Key Characteristics

```
+------------------+     +------------------+     +------------------+
|   Mathematical   |     |    Rigorous      |     |   Automated      |
|   Notation       |---->|    Verification  |---->|   Tool Support   |
+------------------+     +------------------+     +------------------+
         |                        |                        |
         v                        v                        v
    Precise and            Mathematical           Model Checkers,
    Unambiguous            Proof of               Theorem Provers
    Specifications         Correctness
```

---

## Classification of Formal Methods

### Based on Specification Approach

| Type | Description | Examples |
|------|-------------|----------|
| **Model-Based** | Constructs a model using mathematical structures | Z, VDM, B-Method |
| **Property-Based** | Specifies system properties using axioms | Algebraic specifications, OBJ |
| **Process-Based** | Describes system behavior as processes | CSP, CCS, Petri Nets |

### Based on Usage Level

| Level | Usage | Application |
|-------|-------|-------------|
| **Level 0** | Informal use of formal notation | Documentation |
| **Level 1** | Formal specification only | Requirements analysis |
| **Level 2** | Formal specification with proof | Critical systems |

---

## Z Notation

Z (pronounced "Zed") is a formal specification language based on set theory and first-order predicate logic.

### Basic Z Notation Elements

```
+------------------------+
|      Schema Name       |
+------------------------+
|   Declaration Part     |
|   (Variables with      |
|    their types)        |
+------------------------+
|   Predicate Part       |
|   (Constraints on      |
|    variables)          |
+------------------------+
```

### Z Schema Example: Stack Operations

```
+---------------------------+
|        Stack              |
+---------------------------+
|  items : seq Element      |
|  maxsize : N              |
+---------------------------+
|  #items <= maxsize        |
+---------------------------+

+---------------------------+
|        Push               |
+---------------------------+
|  Delta Stack              |
|  element? : Element       |
+---------------------------+
|  #items < maxsize         |
|  items' = items ^ <element?>|
+---------------------------+

+---------------------------+
|        Pop                |
+---------------------------+
|  Delta Stack              |
|  element! : Element       |
+---------------------------+
|  items != <>              |
|  element! = last items    |
|  items' = front items     |
+---------------------------+
```

### Z Notation Symbols

| Symbol | Meaning | Example |
|--------|---------|---------|
| `N` | Natural numbers | `x : N` (x is a natural number) |
| `Z` | Integers | `y : Z` (y is an integer) |
| `seq` | Sequence | `items : seq Element` |
| `#` | Cardinality | `#items` (size of items) |
| `^` | Concatenation | `s1 ^ s2` (concatenate sequences) |
| `Delta` | Change of state | `Delta Stack` (state changes) |
| `Xi` | No change of state | `Xi Stack` (query operation) |
| `?` | Input | `element?` (input variable) |
| `!` | Output | `result!` (output variable) |
| `'` | After state | `items'` (items after operation) |

---

## VDM (Vienna Development Method)

VDM is a model-based formal method developed at IBM's Vienna Laboratory.

### VDM-SL Structure

```
+--------------------+     +--------------------+     +--------------------+
|   Type Definitions |---->| State Definition   |---->| Operation          |
|                    |     |                    |     | Definitions        |
+--------------------+     +--------------------+     +--------------------+
```

### VDM Data Types

| Type | Description | Example |
|------|-------------|---------|
| **Basic** | Built-in types | `nat`, `int`, `real`, `bool`, `char` |
| **Composite** | Record types | `Person :: name: seq of char, age: nat` |
| **Set** | Unordered collection | `set of nat` |
| **Sequence** | Ordered collection | `seq of char` |
| **Map** | Key-value pairs | `map nat to char` |

### VDM Example: Bank Account

```
types
  AccountId = nat
  Balance = real

state Bank of
  accounts : map AccountId to Balance
inv mk_Bank(accounts) ==
  forall id in set dom accounts . accounts(id) >= 0
init bank == bank = mk_Bank({|->})
end

operations
  Deposit(id: AccountId, amount: Balance)
  ext wr accounts
  pre id in set dom accounts and amount > 0
  post accounts = accounts~ ++ {id |-> accounts~(id) + amount}

  Withdraw(id: AccountId, amount: Balance)
  ext wr accounts
  pre id in set dom accounts and
      amount > 0 and
      accounts(id) >= amount
  post accounts = accounts~ ++ {id |-> accounts~(id) - amount}
```

---

## B-Method

The B-Method is a model-based formal method for software development, widely used in safety-critical systems.

### B-Method Structure

```
MACHINE BankAccount
SETS
  ACCOUNT_ID
VARIABLES
  balance
INVARIANT
  balance : ACCOUNT_ID --> NAT
INITIALISATION
  balance := {}
OPERATIONS
  deposit(acc, amt) =
    PRE acc : ACCOUNT_ID & amt : NAT & acc : dom(balance)
    THEN balance(acc) := balance(acc) + amt
    END
END
```

### B-Method Development Process

```
+------------------+
|     Abstract     |
|     Machine      |
+--------+---------+
         |
         | Refinement
         v
+--------+---------+
|   Refinement 1   |
+--------+---------+
         |
         | Refinement
         v
+--------+---------+
|   Refinement n   |
+--------+---------+
         |
         | Code Generation
         v
+--------+---------+
|  Implementation  |
|      (Code)      |
+------------------+
```

---

## Petri Nets

Petri Nets are graphical and mathematical tools for modeling concurrent systems.

### Petri Net Components

| Component | Symbol | Description |
|-----------|--------|-------------|
| **Place** | Circle | Represents a condition or state |
| **Transition** | Rectangle/Bar | Represents an event or action |
| **Token** | Dot | Represents presence of a condition |
| **Arc** | Arrow | Connects places to transitions |

### Petri Net Example: Mutual Exclusion

```
                    +---+
          +-------->| T1|--------+
          |         +---+        |
          |                      v
     +----+----+            +----+----+
     |  Idle1  |            |  CS1    |
     | (o)     |            |         |
     +---------+            +----+----+
                                 |
     +---------+            +----+----+
     |  Mutex  |<-----------+   T3   |
     | (o)     |            +----+----+
     +---------+                 ^
          |                      |
          |         +---+        |
          +-------->| T2|--------+
                    +---+

     +---------+            +----+----+
     |  Idle2  |            |  CS2    |
     | (o)     |            |         |
     +----+----+            +---------+

Legend:
- Idle1, Idle2: Process idle states
- CS1, CS2: Critical sections
- Mutex: Mutual exclusion token
- T1, T2: Enter critical section
- T3: Exit critical section (not fully shown)
```

---

## Model Checking

Model checking is an automated technique for verifying finite-state systems.

### Model Checking Process

```
+----------------+     +----------------+     +----------------+
|    System      |     |   Property     |     |    Model       |
|    Model       |---->|   Specification|---->|    Checker     |
|                |     |   (CTL/LTL)    |     |                |
+----------------+     +----------------+     +-------+--------+
                                                      |
                              +------------------------+
                              |
                    +---------+---------+
                    |                   |
               +----v----+        +-----v-----+
               |  Valid  |        |  Counter  |
               |         |        |  Example  |
               +---------+        +-----------+
```

### Temporal Logic Operators

| Operator | Meaning | Description |
|----------|---------|-------------|
| **G** (Globally) | Always | Property holds in all states |
| **F** (Finally) | Eventually | Property holds in some future state |
| **X** (Next) | Next state | Property holds in next state |
| **U** (Until) | Until | Property holds until another property |
| **R** (Release) | Release | Dual of Until |

### Example Properties

```
Safety:    G(mutex_count <= 1)     -- At most one process in CS
Liveness:  G(request -> F grant)  -- Every request eventually granted
Fairness:  GF(process1_runs)      -- Process 1 runs infinitely often
```

---

## Theorem Proving

Theorem proving uses mathematical logic to verify system properties.

### Common Theorem Provers

| Tool | Type | Usage |
|------|------|-------|
| **Coq** | Interactive | Formal proofs, certified software |
| **Isabelle/HOL** | Interactive | Security protocols, hardware |
| **PVS** | Interactive | Aerospace, safety-critical systems |
| **ACL2** | Automated | Hardware verification |

### Proof Techniques

```
+-------------------+
|   Proof Goals     |
+--------+----------+
         |
         v
+--------+----------+     +------------------+
|  Apply Tactics    |<--->|  Proof Assistant |
+--------+----------+     +------------------+
         |
         v
+--------+----------+
|   Sub-goals       |
+--------+----------+
         |
    Repeat until
         |
         v
+--------+----------+
|   QED (Proved)    |
+-------------------+
```

---

## Cleanroom Software Engineering

Cleanroom combines formal methods with statistical testing.

### Cleanroom Process

```
+---------------+     +---------------+     +---------------+
|   Box         |     |   Formal      |     |   Statistical |
|   Structure   |---->|   Verification|---->|   Testing     |
|   Specification|    |               |     |               |
+---------------+     +---------------+     +---------------+
       |                     |                     |
       v                     v                     v
   Black Box             Correctness          Usage-based
   State Box             Arguments            Test Cases
   Clear Box             (No debugging)       (Certification)
```

### Box Structure

| Box Type | Purpose | View |
|----------|---------|------|
| **Black Box** | External behavior | User's view |
| **State Box** | State transitions | Data abstraction |
| **Clear Box** | Implementation | Procedural design |

---

## Applications of Formal Methods

### Safety-Critical Domains

| Domain | Applications | Standards |
|--------|--------------|-----------|
| **Aviation** | Flight control, avionics | DO-178C |
| **Railway** | Signaling systems | EN 50128 |
| **Nuclear** | Control systems | IEC 61513 |
| **Medical** | Device software | IEC 62304 |
| **Automotive** | ADAS, autonomous | ISO 26262 |

### Success Stories

```
Paris Metro Line 14:
- B-Method used for automatic train control
- Zero safety-critical bugs in operation
- 86,000 lines of Ada code generated

Airbus A380:
- Formal methods for flight control
- Reduced testing costs
- Higher confidence in safety

Amazon Web Services:
- TLA+ for distributed systems
- Found critical bugs before deployment
```

---

## Advantages and Limitations

### Advantages

| Advantage | Description |
|-----------|-------------|
| **Precision** | Eliminates ambiguity in specifications |
| **Early Error Detection** | Finds defects before coding |
| **Verification** | Mathematical proof of correctness |
| **Documentation** | Serves as precise system documentation |
| **Automation** | Tool support for verification |

### Limitations

| Limitation | Description |
|------------|-------------|
| **Complexity** | Requires specialized mathematical skills |
| **Scalability** | Difficult for large systems |
| **Cost** | Higher initial development cost |
| **Tool Maturity** | Tools may have limited capabilities |
| **Incomplete** | Cannot verify all properties |

---

## Formal Methods Comparison

| Method | Notation | Tool Support | Best For |
|--------|----------|--------------|----------|
| **Z** | Set theory, schemas | Z/EVES, CZT | Specification |
| **VDM** | Functions, operations | VDMTools, Overture | Refinement |
| **B** | Machines, refinement | Atelier B, ProB | Code generation |
| **Petri Nets** | Graphical | CPN Tools, PIPE | Concurrency |
| **TLA+** | Temporal logic | TLC Model Checker | Distributed systems |

---

## Exam Tips

1. **Understand Notation**: Know basic Z and VDM symbols
2. **Schema Structure**: Practice reading and writing simple schemas
3. **Verification vs Validation**: Formal methods focus on verification
4. **Application Domains**: Safety-critical systems are primary users
5. **Model Checking vs Theorem Proving**: Know the differences
6. **Cleanroom**: Understand box structures and no-debugging approach

---

## Key Formulas and Concepts

### Z Schema Components

```
Schema = Signature (Declarations) + Predicate (Constraints)
Delta Schema = Before state + After state + Relationship
```

### Verification Approach

```
Specification S + Implementation I
Proof Obligation: I satisfies S
Verification: Mathematical proof that I |= S
```

---

## Summary

- Formal methods use mathematics for precise specification and verification
- Z notation uses schemas with declarations and predicates
- VDM provides model-based specification with refinement
- B-Method supports automatic code generation
- Petri Nets model concurrent systems graphically
- Model checking automatically verifies finite-state systems
- Theorem proving provides interactive mathematical proof
- Primarily used in safety-critical systems
- Trade-off between rigor and development effort

---

## Key Terms

| Term | Definition |
|------|------------|
| **Formal Specification** | Mathematical description of system behavior |
| **Model Checking** | Automated verification of finite-state systems |
| **Theorem Proving** | Interactive mathematical proof of properties |
| **Schema** | Z notation construct for specification |
| **Invariant** | Property that always holds |
| **Refinement** | Transformation from abstract to concrete |
| **Temporal Logic** | Logic for reasoning about time |
