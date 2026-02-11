---
title: Control Structures
lastUpdated: 2026-02-10
---

# Control Structures

Control structures determine the flow of program execution. They allow programs to make decisions, repeat actions, and handle exceptional situations.

---

## Overview of Control Structures

```
                    CONTROL STRUCTURES
                           |
       +-------------------+-------------------+
       |                   |                   |
   SELECTION           ITERATION           TRANSFER
   (Decisions)         (Loops)             (Jumps)
       |                   |                   |
   +---+---+           +---+---+           +---+---+
   |       |           |       |           |       |
  if    switch       for   while        break  return
  else   case        do    foreach      continue goto
```

---

## 1. Selection Structures

Selection structures allow programs to choose different paths based on conditions.

### If-Else Statement

```
FLOWCHART:
                +-------+
                | Start |
                +---+---+
                    |
                +---v---+
                |Condition|
                +---+---+
               /         \
          TRUE/           \FALSE
             /             \
      +-----v-----+   +-----v-----+
      | Statement |   | Statement |
      |     A     |   |     B     |
      +-----------+   +-----------+
             \             /
              \           /
               +----v----+
               |   End   |
               +---------+
```

### Syntax and Examples

```java
// Simple if
if (condition) {
    // executed if condition is true
}

// If-else
if (condition) {
    // executed if true
} else {
    // executed if false
}

// If-else-if ladder
if (condition1) {
    // executed if condition1 is true
} else if (condition2) {
    // executed if condition2 is true
} else if (condition3) {
    // executed if condition3 is true
} else {
    // executed if all conditions are false
}
```

### Practical Example: Grade Calculator

```java
public class GradeCalculator {
    public static String getGrade(int score) {
        if (score >= 90) {
            return "A";
        } else if (score >= 80) {
            return "B";
        } else if (score >= 70) {
            return "C";
        } else if (score >= 60) {
            return "D";
        } else {
            return "F";
        }
    }

    public static void main(String[] args) {
        int score = 85;
        System.out.println("Grade: " + getGrade(score));  // B
    }
}
```

### Nested If Statements

```java
// Nested if example
int age = 25;
boolean hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        System.out.println("Can drive");
    } else {
        System.out.println("Get a license first");
    }
} else {
    System.out.println("Too young to drive");
}

// Equivalent using logical operators
if (age >= 18 && hasLicense) {
    System.out.println("Can drive");
} else if (age >= 18 && !hasLicense) {
    System.out.println("Get a license first");
} else {
    System.out.println("Too young to drive");
}
```

### Switch Statement

```
SWITCH FLOWCHART:
              +------------+
              | Expression |
              +-----+------+
                    |
    +-------+-------+-------+-------+
    |       |       |       |       |
+---v---+---v---+---v---+---v---+---v---+
|Case 1 |Case 2 |Case 3 |Case 4 |Default|
+---+---+---+---+---+---+---+---+---+---+
    |       |       |       |       |
    +-------+-------+-------+-------+
                    |
               +----v----+
               |   End   |
               +---------+
```

```java
// Traditional switch
int day = 3;
String dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
    case 7:
        dayName = "Weekend";
        break;
    default:
        dayName = "Invalid";
}

// Java 14+ switch expression
String dayName = switch (day) {
    case 1 -> "Monday";
    case 2 -> "Tuesday";
    case 3 -> "Wednesday";
    case 4 -> "Thursday";
    case 5 -> "Friday";
    case 6, 7 -> "Weekend";
    default -> "Invalid";
};
```

---

## 2. Iteration Structures (Loops)

Loops allow repetitive execution of code blocks.

### For Loop

```
FOR LOOP FLOWCHART:
              +------------+
              |Initialize  |
              | i = 0      |
              +-----+------+
                    |
              +-----v------+
          +-->| i < limit? |
          |   +-----+------+
          |        /\
          |   TRUE/  \FALSE
          |      /    \
          |+----v----+ |
          ||Statement| |
          |+---------+ |
          |     |      |
          |+----v----+ |
          ||  i++    | |
          |+---------+ |
          +-----+      |
                       v
                  +----+----+
                  |   End   |
                  +---------+
```

```java
// Basic for loop
for (int i = 0; i < 5; i++) {
    System.out.println("Iteration: " + i);
}
// Output: 0, 1, 2, 3, 4

// Counting down
for (int i = 10; i > 0; i--) {
    System.out.println(i);
}

// Step by 2
for (int i = 0; i < 10; i += 2) {
    System.out.println(i);  // 0, 2, 4, 6, 8
}

// Multiple variables
for (int i = 0, j = 10; i < j; i++, j--) {
    System.out.println("i=" + i + ", j=" + j);
}
```

### Enhanced For Loop (For-Each)

```java
// Array iteration
int[] numbers = {10, 20, 30, 40, 50};

// Traditional for
for (int i = 0; i < numbers.length; i++) {
    System.out.println(numbers[i]);
}

// Enhanced for (for-each)
for (int num : numbers) {
    System.out.println(num);
}

// Collections
List<String> names = Arrays.asList("Alice", "Bob", "Charlie");
for (String name : names) {
    System.out.println(name);
}
```

### While Loop

```
WHILE LOOP FLOWCHART:
              +------------+
              | Condition? |<-------+
              +-----+------+        |
                   /\               |
              TRUE/  \FALSE         |
                 /    \             |
          +-----v----+ |            |
          | Statement| |            |
          +----+-----+ |            |
               +-------+            |
               |                    |
               +--------------------+
```

```java
// While loop
int count = 0;
while (count < 5) {
    System.out.println("Count: " + count);
    count++;
}

// Reading until condition
Scanner scanner = new Scanner(System.in);
String input = "";
while (!input.equals("quit")) {
    System.out.print("Enter command: ");
    input = scanner.nextLine();
    System.out.println("You entered: " + input);
}
```

### Do-While Loop

```
DO-WHILE LOOP FLOWCHART:
              +------------+
              | Statement  |<-------+
              +-----+------+        |
                    |               |
              +-----v------+        |
              | Condition? +--------+
              +-----+------+ TRUE
                    |
                    | FALSE
                    v
              +-----------+
              |    End    |
              +-----------+
```

```java
// Do-while (executes at least once)
int num = 0;
do {
    System.out.println("Number: " + num);
    num++;
} while (num < 5);

// Menu-driven program
int choice;
do {
    System.out.println("1. Add");
    System.out.println("2. Delete");
    System.out.println("3. Exit");
    choice = scanner.nextInt();

    switch (choice) {
        case 1: System.out.println("Adding..."); break;
        case 2: System.out.println("Deleting..."); break;
        case 3: System.out.println("Goodbye!"); break;
        default: System.out.println("Invalid choice");
    }
} while (choice != 3);
```

### Loop Comparison

```
+----------+------------------+------------------+
|   Loop   |    Best For      |   Executes       |
+----------+------------------+------------------+
|   for    | Known iterations | 0 or more times  |
|          | Counter-based    |                  |
+----------+------------------+------------------+
|  while   | Unknown count    | 0 or more times  |
|          | Condition-based  |                  |
+----------+------------------+------------------+
| do-while | At least once    | 1 or more times  |
|          | Post-check       |                  |
+----------+------------------+------------------+
| for-each | Collections      | All elements     |
|          | Arrays           |                  |
+----------+------------------+------------------+
```

---

## 3. Transfer Statements

### Break Statement

```java
// Break in loop
for (int i = 0; i < 10; i++) {
    if (i == 5) {
        break;  // Exit loop when i is 5
    }
    System.out.println(i);
}
// Output: 0, 1, 2, 3, 4

// Break with label (nested loops)
outer: for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (i == 1 && j == 1) {
            break outer;  // Break outer loop
        }
        System.out.println("i=" + i + ", j=" + j);
    }
}
```

### Continue Statement

```java
// Continue skips current iteration
for (int i = 0; i < 5; i++) {
    if (i == 2) {
        continue;  // Skip when i is 2
    }
    System.out.println(i);
}
// Output: 0, 1, 3, 4

// Skip even numbers
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;
    }
    System.out.println(i);  // 1, 3, 5, 7, 9
}
```

### Return Statement

```java
public int findFirst(int[] arr, int target) {
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            return i;  // Return immediately when found
        }
    }
    return -1;  // Not found
}
```

---

## 4. Recursion

Recursion is when a function calls itself to solve smaller instances of a problem.

```
RECURSION VISUALIZATION (Factorial):

factorial(4)
    |
    +---> 4 * factorial(3)
              |
              +---> 3 * factorial(2)
                        |
                        +---> 2 * factorial(1)
                                  |
                                  +---> 1 (base case)
                        |
                        +---> 2 * 1 = 2
              |
              +---> 3 * 2 = 6
    |
    +---> 4 * 6 = 24

CALL STACK:
+-----------------+
| factorial(1)=1  | <-- Top (returns first)
+-----------------+
| factorial(2)    |
+-----------------+
| factorial(3)    |
+-----------------+
| factorial(4)    | <-- Bottom (called first)
+-----------------+
```

### Recursive Examples

```java
// Factorial
public static int factorial(int n) {
    // Base case
    if (n <= 1) {
        return 1;
    }
    // Recursive case
    return n * factorial(n - 1);
}

// Fibonacci
public static int fibonacci(int n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

// Binary search (recursive)
public static int binarySearch(int[] arr, int target, int low, int high) {
    if (low > high) {
        return -1;  // Base case: not found
    }

    int mid = (low + high) / 2;

    if (arr[mid] == target) {
        return mid;  // Base case: found
    } else if (arr[mid] > target) {
        return binarySearch(arr, target, low, mid - 1);
    } else {
        return binarySearch(arr, target, mid + 1, high);
    }
}
```

### Recursion vs Iteration

```
FACTORIAL COMPARISON:

RECURSIVE:                    ITERATIVE:
int factorial(int n) {        int factorial(int n) {
    if (n <= 1)                   int result = 1;
        return 1;                 for (int i=1; i<=n; i++)
    return n * factorial(n-1);        result *= i;
}                                 return result;
                              }

+------------+-----------+-----------+
|   Aspect   | Recursive | Iterative |
+------------+-----------+-----------+
| Readability| Often clearer| More explicit |
| Memory     | Stack frames | Constant |
| Performance| Overhead   | Generally faster |
| Debugging  | Harder     | Easier    |
+------------+-----------+-----------+
```

---

## 5. Exception Handling

Exception handling manages errors and exceptional conditions during program execution.

```
EXCEPTION FLOW:
              +------------+
              |    Code    |
              +-----+------+
                    |
              +-----v------+
              | Exception? |
              +-----+------+
                   /\
              YES /  \ NO
                 /    \
          +-----v----+ +----v-----+
          |  Catch   | | Continue |
          | Handler  | | normally |
          +----+-----+ +----------+
               |
          +----v-----+
          |  Finally |
          | (always) |
          +----+-----+
               |
               v
```

### Try-Catch-Finally

```java
public class ExceptionExample {
    public static void main(String[] args) {
        try {
            // Code that might throw exception
            int result = divide(10, 0);
            System.out.println("Result: " + result);
        } catch (ArithmeticException e) {
            // Handle specific exception
            System.out.println("Error: Cannot divide by zero");
        } catch (Exception e) {
            // Handle any other exception
            System.out.println("Error: " + e.getMessage());
        } finally {
            // Always executed
            System.out.println("Cleanup code here");
        }
    }

    public static int divide(int a, int b) {
        return a / b;  // Throws ArithmeticException if b is 0
    }
}
```

### Multiple Catch Blocks

```java
public void processFile(String filename) {
    try {
        FileReader file = new FileReader(filename);
        int[] arr = new int[5];
        arr[10] = 50;  // ArrayIndexOutOfBoundsException
    } catch (FileNotFoundException e) {
        System.out.println("File not found: " + filename);
    } catch (ArrayIndexOutOfBoundsException e) {
        System.out.println("Array index error");
    } catch (Exception e) {
        System.out.println("General error: " + e.getMessage());
    }
}

// Java 7+ multi-catch
try {
    // code
} catch (FileNotFoundException | ArrayIndexOutOfBoundsException e) {
    System.out.println("Error: " + e.getMessage());
}
```

### Throwing Exceptions

```java
public class BankAccount {
    private double balance;

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance) {
            throw new InsufficientFundsException(
                "Insufficient funds. Balance: " + balance
            );
        }
        balance -= amount;
    }
}

// Custom exception
public class InsufficientFundsException extends Exception {
    public InsufficientFundsException(String message) {
        super(message);
    }
}

// Using throws
public void transferMoney() {
    try {
        account.withdraw(1000);
    } catch (InsufficientFundsException e) {
        System.out.println(e.getMessage());
    }
}
```

### Exception Hierarchy

```
                   Throwable
                      |
          +-----------+-----------+
          |                       |
        Error                 Exception
    (Unrecoverable)          (Recoverable)
          |                       |
    +-----+-----+         +-------+-------+
    |           |         |               |
OutOfMemory  StackOverflow  RuntimeException  IOException
    Error      Error             |              |
                          +------+------+  FileNotFound
                          |             |
                    NullPointer  ArrayIndexOutOf
                    Exception       Bounds
```

---

## 6. Practical Examples

### Nested Loops: Multiplication Table

```java
public class MultiplicationTable {
    public static void main(String[] args) {
        // Print multiplication table
        for (int i = 1; i <= 10; i++) {
            for (int j = 1; j <= 10; j++) {
                System.out.printf("%4d", i * j);
            }
            System.out.println();
        }
    }
}

/*
Output:
   1   2   3   4   5   6   7   8   9  10
   2   4   6   8  10  12  14  16  18  20
   3   6   9  12  15  18  21  24  27  30
   ...
*/
```

### Pattern Printing

```java
// Triangle pattern
public static void printTriangle(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            System.out.print("* ");
        }
        System.out.println();
    }
}

/*
n = 5:
*
* *
* * *
* * * *
* * * * *
*/

// Diamond pattern
public static void printDiamond(int n) {
    // Upper half
    for (int i = 1; i <= n; i++) {
        for (int j = n; j > i; j--) {
            System.out.print(" ");
        }
        for (int k = 1; k <= (2 * i - 1); k++) {
            System.out.print("*");
        }
        System.out.println();
    }
    // Lower half
    for (int i = n - 1; i >= 1; i--) {
        for (int j = n; j > i; j--) {
            System.out.print(" ");
        }
        for (int k = 1; k <= (2 * i - 1); k++) {
            System.out.print("*");
        }
        System.out.println();
    }
}

/*
n = 4:
   *
  ***
 *****
*******
 *****
  ***
   *
*/
```

### Prime Number Check

```java
public static boolean isPrime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;

    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) {
            return false;
        }
    }
    return true;
}

// Print primes in range
for (int i = 2; i <= 50; i++) {
    if (isPrime(i)) {
        System.out.print(i + " ");
    }
}
// Output: 2 3 5 7 11 13 17 19 23 29 31 37 41 43 47
```

---

## Key Takeaways

1. **Selection structures** (if-else, switch) enable decision-making in programs
2. **Loops** (for, while, do-while) allow repetitive execution
3. **Transfer statements** (break, continue, return) alter normal flow
4. **Recursion** solves problems by breaking them into smaller subproblems
5. **Exception handling** provides graceful error recovery
6. Choose the right control structure based on the problem requirements
