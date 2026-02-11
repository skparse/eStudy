---
title: "Testing Techniques"
lastUpdated: "2026-02-10"
---

# Testing Techniques

Testing techniques are systematic methods used to design test cases. They help ensure adequate test coverage while optimizing the number of test cases needed.

---

## Categories of Testing Techniques

```
+------------------------------------------------------------------+
|                  TESTING TECHNIQUES                               |
+------------------------------------------------------------------+
|                                                                   |
|                    Testing Techniques                             |
|                           |                                       |
|         +-----------------+------------------+                    |
|         |                 |                  |                    |
|         v                 v                  v                    |
|   +-----------+    +------------+    +-------------+              |
|   | BLACK BOX |    | WHITE BOX  |    | GREY BOX    |              |
|   +-----------+    +------------+    +-------------+              |
|   |           |    |            |    |             |              |
|   | No code   |    | Full code  |    | Partial     |              |
|   | knowledge |    | knowledge  |    | knowledge   |              |
|   |           |    |            |    |             |              |
|   | Focus:    |    | Focus:     |    | Focus:      |              |
|   | Function  |    | Structure  |    | Both        |              |
|   +-----------+    +------------+    +-------------+              |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Black Box Testing

Black box testing examines the functionality of an application without knowledge of its internal structure or code. The tester only knows the inputs and expected outputs.

### Black Box Testing Overview

```
+------------------------------------------------------------------+
|                    BLACK BOX TESTING                              |
+------------------------------------------------------------------+
|                                                                   |
|                    +------------------+                           |
|      Inputs        |                  |        Outputs            |
|   ------------->   |   BLACK BOX      |   ------------->          |
|                    |   (Unknown       |                           |
|                    |    internals)    |                           |
|                    +------------------+                           |
|                                                                   |
|   Tester knows:                                                   |
|   - Requirements/Specifications                                   |
|   - Input/Output behavior                                         |
|                                                                   |
|   Tester doesn't know:                                            |
|   - Internal code structure                                       |
|   - Implementation details                                        |
|                                                                   |
+------------------------------------------------------------------+
```

### 1. Equivalence Partitioning

Divides input data into partitions of equivalent data from which test cases can be derived.

```
+------------------------------------------------------------------+
|                 EQUIVALENCE PARTITIONING                          |
+------------------------------------------------------------------+
|                                                                   |
| Concept: Divide inputs into groups where system behavior          |
|          is expected to be the same for all values in the group   |
|                                                                   |
| Example: Age field accepting 18-60                                |
|                                                                   |
|     Invalid      |      Valid       |      Invalid               |
|    (age < 18)    |   (18 <= age     |     (age > 60)             |
|                  |       <= 60)     |                             |
|   +----------+   |   +----------+   |   +----------+             |
|   |   -5     |   |   |    25    |   |   |    75    |             |
|   |    0     |   |   |    18    |   |   |   100    |             |
|   |   17     |   |   |    60    |   |   |   999    |             |
|   +----------+   |   +----------+   |   +----------+             |
|                  |                  |                             |
|   Pick one from  |   Pick one from  |   Pick one from            |
|   each partition |   each partition |   each partition            |
|                                                                   |
| Test Cases:                                                       |
| TC1: age = 10 (Invalid - below range)     -> Expect: Error       |
| TC2: age = 35 (Valid)                     -> Expect: Accept      |
| TC3: age = 70 (Invalid - above range)     -> Expect: Error       |
|                                                                   |
+------------------------------------------------------------------+
```

### 2. Boundary Value Analysis (BVA)

Tests at the boundaries of input partitions where defects are most likely to occur.

```
+------------------------------------------------------------------+
|                BOUNDARY VALUE ANALYSIS                            |
+------------------------------------------------------------------+
|                                                                   |
| Concept: Test at the edges of equivalence partitions              |
|          Bugs often occur at boundaries                           |
|                                                                   |
| Example: Age field accepting 18-60                                |
|                                                                   |
|         17    18    19          59    60    61                   |
|          |     |     |           |     |     |                   |
|    ------+-----+-----+-----------+-----+-----+------             |
|          |     |     |           |     |     |                   |
|        Below Lower  Just       Just  Upper Above                  |
|        bound  bound  above     below bound  bound                 |
|                      lower     upper                              |
|                                                                   |
| Test Cases (Two-value BVA):                                       |
| TC1: age = 17 (boundary - 1)     -> Expect: Error                |
| TC2: age = 18 (lower boundary)   -> Expect: Accept               |
| TC3: age = 60 (upper boundary)   -> Expect: Accept               |
| TC4: age = 61 (boundary + 1)     -> Expect: Error                |
|                                                                   |
| Test Cases (Three-value BVA):                                     |
| TC1: age = 17    TC2: age = 18    TC3: age = 19                  |
| TC4: age = 59    TC5: age = 60    TC6: age = 61                  |
|                                                                   |
+------------------------------------------------------------------+
```

### 3. Decision Table Testing

Used when combinations of inputs produce different outputs. Helps identify all possible combinations.

```
+------------------------------------------------------------------+
|                  DECISION TABLE TESTING                           |
+------------------------------------------------------------------+
|                                                                   |
| Example: Loan Eligibility                                         |
| Rules: Good credit + Income >= 50K = Approved                    |
|        Good credit + Income < 50K = Review                       |
|        Bad credit = Rejected                                     |
|                                                                   |
| +----------------+--------+--------+--------+--------+           |
| | CONDITIONS     | Rule 1 | Rule 2 | Rule 3 | Rule 4 |           |
| +----------------+--------+--------+--------+--------+           |
| | Good Credit    |   Y    |   Y    |   N    |   N    |           |
| | Income >= 50K  |   Y    |   N    |   Y    |   N    |           |
| +----------------+--------+--------+--------+--------+           |
| | ACTIONS        |        |        |        |        |           |
| +----------------+--------+--------+--------+--------+           |
| | Approved       |   X    |        |        |        |           |
| | Review         |        |   X    |        |        |           |
| | Rejected       |        |        |   X    |   X    |           |
| +----------------+--------+--------+--------+--------+           |
|                                                                   |
| Test Cases:                                                       |
| TC1: Good credit, Income 60K -> Approved                         |
| TC2: Good credit, Income 40K -> Review                           |
| TC3: Bad credit, Income 60K  -> Rejected                         |
| TC4: Bad credit, Income 40K  -> Rejected                         |
|                                                                   |
+------------------------------------------------------------------+
```

### 4. State Transition Testing

Tests the behavior of an application for different input conditions in a sequence.

```
+------------------------------------------------------------------+
|                STATE TRANSITION TESTING                           |
+------------------------------------------------------------------+
|                                                                   |
| Example: ATM PIN Verification                                     |
|                                                                   |
| State Diagram:                                                    |
|                                                                   |
|                    correct PIN                                    |
|     +------+    +--------------+     +---------+                  |
|     |Start |----| PIN Entry    |---->| Access  |                  |
|     |      |    | (Attempt 1)  |     | Granted |                  |
|     +------+    +------+-------+     +---------+                  |
|                        |                                          |
|                        | wrong PIN                                |
|                        v                                          |
|                 +------+-------+                                  |
|                 | PIN Entry    |-----> Access Granted             |
|                 | (Attempt 2)  |       (correct PIN)              |
|                 +------+-------+                                  |
|                        |                                          |
|                        | wrong PIN                                |
|                        v                                          |
|                 +------+-------+                                  |
|                 | PIN Entry    |-----> Access Granted             |
|                 | (Attempt 3)  |       (correct PIN)              |
|                 +------+-------+                                  |
|                        |                                          |
|                        | wrong PIN                                |
|                        v                                          |
|                 +------+-------+                                  |
|                 | Card Blocked |                                  |
|                 +--------------+                                  |
|                                                                   |
| State Transition Table:                                           |
| +---------------+---------------+---------------+---------------+ |
| | Current State | Input         | Next State    | Output        | |
| +---------------+---------------+---------------+---------------+ |
| | Attempt 1     | Correct PIN   | Granted       | Access OK     | |
| | Attempt 1     | Wrong PIN     | Attempt 2     | Try again     | |
| | Attempt 2     | Correct PIN   | Granted       | Access OK     | |
| | Attempt 2     | Wrong PIN     | Attempt 3     | Try again     | |
| | Attempt 3     | Correct PIN   | Granted       | Access OK     | |
| | Attempt 3     | Wrong PIN     | Blocked       | Card blocked  | |
| +---------------+---------------+---------------+---------------+ |
|                                                                   |
+------------------------------------------------------------------+
```

---

## White Box Testing

White box testing examines the internal structure of an application. The tester has full knowledge of the code.

### White Box Testing Overview

```
+------------------------------------------------------------------+
|                    WHITE BOX TESTING                              |
+------------------------------------------------------------------+
|                                                                   |
|                    +------------------+                           |
|      Inputs        |    WHITE BOX     |        Outputs            |
|   ------------->   |   (Known code    |   ------------->          |
|                    |    structure)    |                           |
|                    |                  |                           |
|                    | if (x > 0) {     |                           |
|                    |   y = x + 1;     |                           |
|                    | } else {         |                           |
|                    |   y = x - 1;     |                           |
|                    | }                |                           |
|                    +------------------+                           |
|                                                                   |
|   Tester knows:                                                   |
|   - Internal code structure                                       |
|   - Logic flow                                                    |
|   - Data structures                                               |
|                                                                   |
+------------------------------------------------------------------+
```

### 1. Statement Coverage

Ensures every statement in the code is executed at least once.

```
+------------------------------------------------------------------+
|                    STATEMENT COVERAGE                             |
+------------------------------------------------------------------+
|                                                                   |
| Code Example:                                                     |
|                                                                   |
|   1:  function calculate(a, b) {                                  |
|   2:    result = 0;                    // Statement               |
|   3:    if (a > 0) {                   // Statement               |
|   4:      result = a + b;              // Statement               |
|   5:    }                                                         |
|   6:    if (b > 0) {                   // Statement               |
|   7:      result = result * 2;         // Statement               |
|   8:    }                                                         |
|   9:    return result;                 // Statement               |
|   10: }                                                           |
|                                                                   |
| Test Case: a = 5, b = 3                                           |
|                                                                   |
| Execution Path:                                                   |
|   Line 2: result = 0         [Executed]                           |
|   Line 3: a > 0 ? Yes        [Executed]                           |
|   Line 4: result = 5 + 3 = 8 [Executed]                           |
|   Line 6: b > 0 ? Yes        [Executed]                           |
|   Line 7: result = 8 * 2 = 16[Executed]                           |
|   Line 9: return 16          [Executed]                           |
|                                                                   |
| Statement Coverage = 6/6 = 100%                                   |
|                                                                   |
| Formula:                                                          |
| Statement Coverage = (Executed Statements / Total Statements) x 100|
|                                                                   |
+------------------------------------------------------------------+
```

### 2. Branch/Decision Coverage

Ensures every branch (true/false) of each decision is executed at least once.

```
+------------------------------------------------------------------+
|                    BRANCH COVERAGE                                |
+------------------------------------------------------------------+
|                                                                   |
| Code Example:                                                     |
|                                                                   |
|   if (a > 0) {          // Decision 1: True/False                |
|     result = a + b;                                               |
|   }                                                               |
|   if (b > 0) {          // Decision 2: True/False                |
|     result = result * 2;                                          |
|   }                                                               |
|                                                                   |
| Total Branches: 4 (2 decisions x 2 branches each)                 |
|                                                                   |
| Test Cases for 100% Branch Coverage:                              |
|                                                                   |
| TC1: a = 5, b = 3                                                 |
|      Decision 1: True  (a > 0)                                    |
|      Decision 2: True  (b > 0)                                    |
|                                                                   |
| TC2: a = -1, b = -1                                               |
|      Decision 1: False (a > 0)                                    |
|      Decision 2: False (b > 0)                                    |
|                                                                   |
| Coverage:                                                         |
|   Decision 1: True (TC1), False (TC2)  - Both covered            |
|   Decision 2: True (TC1), False (TC2)  - Both covered            |
|                                                                   |
| Branch Coverage = (Covered Branches / Total Branches) x 100       |
|                 = 4/4 = 100%                                      |
|                                                                   |
+------------------------------------------------------------------+
```

### 3. Path Coverage

Ensures every possible path through the code is executed.

```
+------------------------------------------------------------------+
|                      PATH COVERAGE                                |
+------------------------------------------------------------------+
|                                                                   |
| Code Example:                                                     |
|                                                                   |
|   if (a > 0) {                                                    |
|     x = 1;           // Path segment A                            |
|   } else {                                                        |
|     x = 2;           // Path segment B                            |
|   }                                                               |
|                                                                   |
|   if (b > 0) {                                                    |
|     y = 1;           // Path segment C                            |
|   } else {                                                        |
|     y = 2;           // Path segment D                            |
|   }                                                               |
|                                                                   |
| Possible Paths:                                                   |
|                                                                   |
|     START                                                         |
|       |                                                           |
|    +--+--+                                                        |
|    |     |                                                        |
|    A     B                                                        |
|    |     |                                                        |
|    +--+--+                                                        |
|       |                                                           |
|    +--+--+                                                        |
|    |     |                                                        |
|    C     D                                                        |
|    |     |                                                        |
|    +--+--+                                                        |
|       |                                                           |
|      END                                                          |
|                                                                   |
| Path 1: A -> C  (a>0, b>0)                                        |
| Path 2: A -> D  (a>0, b<=0)                                       |
| Path 3: B -> C  (a<=0, b>0)                                       |
| Path 4: B -> D  (a<=0, b<=0)                                      |
|                                                                   |
| Test Cases for 100% Path Coverage:                                |
| TC1: a=5, b=3   -> Path A-C                                       |
| TC2: a=5, b=-1  -> Path A-D                                       |
| TC3: a=-1, b=3  -> Path B-C                                       |
| TC4: a=-1, b=-1 -> Path B-D                                       |
|                                                                   |
+------------------------------------------------------------------+
```

### 4. Condition Coverage

Ensures each boolean sub-expression (condition) evaluates to both true and false.

```
+------------------------------------------------------------------+
|                   CONDITION COVERAGE                              |
+------------------------------------------------------------------+
|                                                                   |
| Code Example:                                                     |
|                                                                   |
|   if (a > 0 && b > 0) {                                          |
|     result = a + b;                                               |
|   }                                                               |
|                                                                   |
| Conditions:                                                       |
|   C1: a > 0                                                       |
|   C2: b > 0                                                       |
|                                                                   |
| Test Cases for 100% Condition Coverage:                           |
|                                                                   |
| +------+------+--------+--------+                                 |
| | TC   |  a   |   b    | Result |                                 |
| +------+------+--------+--------+                                 |
| | TC1  |  5   |   3    | C1=T, C2=T -> Decision: True            |
| | TC2  | -1   |   3    | C1=F, C2=T -> Decision: False           |
| | TC3  |  5   |  -1    | C1=T, C2=F -> Decision: False           |
| | TC4  | -1   |  -1    | C1=F, C2=F -> Decision: False           |
| +------+------+--------+--------+                                 |
|                                                                   |
| Note: TC1 and TC2 cover all individual conditions (T/F for each) |
|       but not all combinations                                    |
|                                                                   |
+------------------------------------------------------------------+
```

### Coverage Hierarchy

```
+------------------------------------------------------------------+
|                   COVERAGE HIERARCHY                              |
+------------------------------------------------------------------+
|                                                                   |
|        +-------------------+                                      |
|        |  Path Coverage    |  (Strongest)                         |
|        |  100%             |                                      |
|        +--------+----------+                                      |
|                 |                                                 |
|                 v implies                                         |
|        +--------+----------+                                      |
|        | Condition/Decision|                                      |
|        | Coverage          |                                      |
|        +--------+----------+                                      |
|                 |                                                 |
|                 v implies                                         |
|        +--------+----------+                                      |
|        | Branch Coverage   |                                      |
|        | (Decision)        |                                      |
|        +--------+----------+                                      |
|                 |                                                 |
|                 v implies                                         |
|        +--------+----------+                                      |
|        | Statement Coverage|  (Weakest)                           |
|        +-------------------+                                      |
|                                                                   |
| Higher coverage implies lower coverage, but not vice versa        |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Cyclomatic Complexity

Cyclomatic complexity measures the number of linearly independent paths through a program's source code.

### Calculating Cyclomatic Complexity

```
+------------------------------------------------------------------+
|                  CYCLOMATIC COMPLEXITY                            |
+------------------------------------------------------------------+
|                                                                   |
| Formula Methods:                                                  |
|                                                                   |
| Method 1: V(G) = E - N + 2P                                       |
|   E = Number of edges                                             |
|   N = Number of nodes                                             |
|   P = Number of connected components (usually 1)                  |
|                                                                   |
| Method 2: V(G) = Number of decision points + 1                    |
|   Decision points: if, while, for, case, &&, ||                   |
|                                                                   |
| Method 3: V(G) = Number of regions in control flow graph          |
|                                                                   |
+------------------------------------------------------------------+

Example Code:

    function example(a, b) {
        if (a > 0) {           // Decision 1
            if (b > 0) {       // Decision 2
                return a + b;
            }
        }
        return 0;
    }

Control Flow Graph:

         +---+
         | 1 |  (Start)
         +-+-+
           |
           v
         +-+-+
         | 2 |  if (a > 0)
         +-+-+
          / \
         /   \
        v     v
      +-+-+ +-+-+
      | 3 | | 5 |  if (b > 0) / return 0
      +-+-+ +-+-+
       / \    |
      /   \   |
     v     v  |
   +-+-+ +-+-+|
   | 4 | | 5 ||  return a+b / return 0
   +-+-+ +-+-+|
      \   /   |
       \ /    |
        v     v
       +--+--+
       |  6  |  (End)
       +-----+

Calculation:
Method 1: V(G) = E - N + 2P = 7 - 6 + 2(1) = 3
Method 2: V(G) = 2 decision points + 1 = 3

Minimum test cases needed: 3
```

### Complexity Interpretation

| Complexity | Risk Level | Testability |
|------------|------------|-------------|
| 1-10 | Low | Easy to test |
| 11-20 | Moderate | More testing needed |
| 21-50 | High | Difficult to test |
| > 50 | Very High | Untestable, refactor |

---

## Comparison of Testing Techniques

| Aspect | Black Box | White Box |
|--------|-----------|-----------|
| **Knowledge** | No code knowledge | Full code knowledge |
| **Focus** | Functionality | Code structure |
| **Done By** | Testers | Developers |
| **Basis** | Requirements | Implementation |
| **Coverage** | Functional | Structural |
| **Types** | EP, BVA, Decision Table | Statement, Branch, Path |
| **Detects** | Functional bugs | Logic bugs, code bugs |

---

## Practical Examples

### Example 1: Testing a Grade Calculator

```
+------------------------------------------------------------------+
|              GRADE CALCULATOR TESTING                             |
+------------------------------------------------------------------+
|                                                                   |
| Requirements:                                                     |
| Score 90-100: A                                                   |
| Score 80-89:  B                                                   |
| Score 70-79:  C                                                   |
| Score 60-69:  D                                                   |
| Score 0-59:   F                                                   |
|                                                                   |
| EQUIVALENCE PARTITIONING:                                         |
| +--------+--------+--------+--------+--------+--------+           |
| |Invalid | F      | D      | C      | B      | A      | Invalid  |
| | <0     | 0-59   | 60-69  | 70-79  | 80-89  | 90-100 | >100    |
| +--------+--------+--------+--------+--------+--------+           |
|                                                                   |
| EP Test Cases:                                                    |
| TC1: score = -5  -> Invalid                                       |
| TC2: score = 45  -> F                                             |
| TC3: score = 65  -> D                                             |
| TC4: score = 75  -> C                                             |
| TC5: score = 85  -> B                                             |
| TC6: score = 95  -> A                                             |
| TC7: score = 105 -> Invalid                                       |
|                                                                   |
| BVA Test Cases:                                                   |
| TC1: score = -1  -> Invalid (boundary)                            |
| TC2: score = 0   -> F (boundary)                                  |
| TC3: score = 59  -> F (boundary)                                  |
| TC4: score = 60  -> D (boundary)                                  |
| TC5: score = 69  -> D (boundary)                                  |
| TC6: score = 70  -> C (boundary)                                  |
| TC7: score = 79  -> C (boundary)                                  |
| TC8: score = 80  -> B (boundary)                                  |
| TC9: score = 89  -> B (boundary)                                  |
| TC10: score = 90 -> A (boundary)                                  |
| TC11: score = 100-> A (boundary)                                  |
| TC12: score = 101-> Invalid (boundary)                            |
|                                                                   |
+------------------------------------------------------------------+
```

### Example 2: Login Function White Box Testing

```
+------------------------------------------------------------------+
|              LOGIN FUNCTION WHITE BOX TEST                        |
+------------------------------------------------------------------+
|                                                                   |
| Code:                                                             |
|                                                                   |
|   1: function login(username, password) {                         |
|   2:   if (username == null || username == "") {                 |
|   3:     return "Invalid username";                               |
|   4:   }                                                          |
|   5:   if (password == null || password.length < 8) {            |
|   6:     return "Invalid password";                               |
|   7:   }                                                          |
|   8:   if (authenticate(username, password)) {                    |
|   9:     return "Login successful";                               |
|  10:   } else {                                                   |
|  11:     return "Authentication failed";                          |
|  12:   }                                                          |
|  13: }                                                            |
|                                                                   |
| Cyclomatic Complexity: V(G) = 4 + 1 = 5                           |
| (4 decision points: 2 ifs with OR, 1 if-else)                     |
|                                                                   |
| Test Cases for Branch Coverage:                                   |
|                                                                   |
| TC1: username=null, password=any                                  |
|      -> Line 2: True -> "Invalid username"                        |
|                                                                   |
| TC2: username="", password=any                                    |
|      -> Line 2: True -> "Invalid username"                        |
|                                                                   |
| TC3: username="john", password=null                               |
|      -> Line 2: False, Line 5: True -> "Invalid password"         |
|                                                                   |
| TC4: username="john", password="short"                            |
|      -> Line 2: False, Line 5: True -> "Invalid password"         |
|                                                                   |
| TC5: username="john", password="validpass", auth=true             |
|      -> Line 2: False, Line 5: False, Line 8: True                |
|      -> "Login successful"                                        |
|                                                                   |
| TC6: username="john", password="wrongpass", auth=false            |
|      -> Line 2: False, Line 5: False, Line 8: False               |
|      -> "Authentication failed"                                   |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- Black box testing focuses on functionality without code knowledge
- White box testing examines internal code structure
- Equivalence Partitioning reduces test cases by grouping inputs
- Boundary Value Analysis tests at the edges of partitions
- Statement coverage ensures all statements execute
- Branch coverage ensures all decisions are tested
- Path coverage ensures all execution paths are tested
- Cyclomatic complexity indicates minimum test cases needed

---

## Key Terms

| Term | Definition |
|------|------------|
| **Black Box** | Testing without internal code knowledge |
| **White Box** | Testing with full code knowledge |
| **Equivalence Partitioning** | Dividing inputs into equivalent groups |
| **BVA** | Testing at boundary values |
| **Statement Coverage** | % of statements executed |
| **Branch Coverage** | % of branches (decisions) executed |
| **Path Coverage** | % of execution paths tested |
| **Cyclomatic Complexity** | Number of independent paths |
