---
title: "Process Synchronization"
lastUpdated: "2026-02-10"
---

# Process Synchronization

## Introduction

When multiple processes access shared resources concurrently, synchronization is required to prevent inconsistent data and ensure correct execution.

```
Without Synchronization:         With Synchronization:
Process A     Process B          Process A     Process B
   |             |                  |             |
   v             v                  v             |
[Read X=5]   [Read X=5]          [Read X=5]      | (wait)
   |             |                  |             |
   v             v                  v             |
[X = X+1]    [X = X-1]           [X = X+1]       |
   |             |                  |             |
   v             v                  v             v
[Write X=6]  [Write X=4]         [Write X=6]  [Read X=6]
                                    |             |
Final: X=4 (WRONG!)                 v             v
                                 [Write X=6]  [X = X-1]
                                    |             |
                                    v             v
                                              [Write X=5]
                                 Final: X=5 (CORRECT!)
```

## Race Condition

A **race condition** occurs when multiple processes access shared data concurrently and the outcome depends on the order of execution.

### Example: Bank Account

```c
// Shared variable: balance = 1000

// Process A (Deposit $500)     // Process B (Withdraw $300)
void deposit() {                void withdraw() {
    temp = balance;                 temp = balance;
    temp = temp + 500;              temp = temp - 300;
    balance = temp;                 balance = temp;
}                               }
```

**Race Condition Scenario:**
```
Time  Process A          Process B          balance
----  ---------------    ---------------    --------
 0    temp = 1000                          1000
 1                       temp = 1000       1000
 2    temp = 1500                          1000
 3                       temp = 700        1000
 4    balance = 1500                       1500
 5                       balance = 700     700

Expected: 1000 + 500 - 300 = 1200
Actual: 700 (WRONG!)
```

## Critical Section Problem

The **critical section** is a code segment where shared resources are accessed.

```
+-----------------------+
|   Entry Section       | <- Request permission to enter
+-----------------------+
|   CRITICAL SECTION    | <- Shared resource access
|   (Only one process   |
|    at a time!)        |
+-----------------------+
|   Exit Section        | <- Release permission
+-----------------------+
|   Remainder Section   | <- Non-critical code
+-----------------------+
```

### Requirements for Solution

```
+----------------------------------------------------------+
|              CRITICAL SECTION REQUIREMENTS                |
+----------------------------------------------------------+
|                                                          |
| 1. MUTUAL EXCLUSION                                      |
|    +--------+                      +--------+            |
|    |   P1   | in critical section |   P2   | must wait  |
|    +--------+                      +--------+            |
|    Only one process at a time in critical section        |
|                                                          |
| 2. PROGRESS                                              |
|    If no process is in CS, a waiting process             |
|    should be able to enter in finite time                |
|                                                          |
| 3. BOUNDED WAITING                                       |
|    A process should not wait indefinitely                |
|    (No starvation)                                       |
|                                                          |
+----------------------------------------------------------+
```

## Peterson's Solution

A software solution for two processes.

```c
// Shared variables
boolean flag[2];  // flag[i] = true means process i wants to enter
int turn;         // Whose turn it is

// Process i (i = 0 or 1)
void process_i() {
    while (true) {
        // Entry Section
        flag[i] = true;      // I want to enter
        turn = j;            // But I'll let you go first
        while (flag[j] && turn == j)
            ; // busy wait

        // CRITICAL SECTION
        // ... access shared resource ...

        // Exit Section
        flag[i] = false;     // I'm done

        // Remainder Section
        // ... non-critical code ...
    }
}
```

### How It Works

```
Process 0                        Process 1
---------                        ---------
flag[0] = true                   flag[1] = true
turn = 1                         turn = 0

while(flag[1] && turn==1)?       while(flag[0] && turn==0)?
  flag[1]=true, turn=1             flag[0]=true, turn=0
  TRUE -> wait                     TRUE -> wait

But turn can only be 0 OR 1!
So one process will enter, the other will wait.
```

## Hardware Solutions

### 1. Disable Interrupts

```c
void process() {
    disable_interrupts();  // No context switch possible
    // CRITICAL SECTION
    enable_interrupts();
}
```

**Problem:** Only works on single processor, dangerous for user programs.

### 2. Test-and-Set Instruction

```c
// Atomic hardware instruction
boolean test_and_set(boolean *target) {
    boolean rv = *target;  // Return current value
    *target = true;        // Set to true
    return rv;             // Both operations are ATOMIC
}

// Usage
boolean lock = false;

void process() {
    while (test_and_set(&lock))
        ; // busy wait (lock was true)

    // CRITICAL SECTION

    lock = false;  // Release lock
}
```

**Visualization:**
```
Process A                    Process B
---------                    ---------
test_and_set(&lock)
  return false (was false)
  lock = true
  Enter CS!                  test_and_set(&lock)
                               return true (was true)
                               Keep waiting...

  [In Critical Section]      [Waiting]

  lock = false               test_and_set(&lock)
                               return false
                               Enter CS!
```

### 3. Compare-and-Swap (CAS)

```c
// Atomic hardware instruction
int compare_and_swap(int *value, int expected, int new_value) {
    int temp = *value;
    if (*value == expected)
        *value = new_value;
    return temp;
}

// Usage
int lock = 0;

void process() {
    while (compare_and_swap(&lock, 0, 1) != 0)
        ; // busy wait

    // CRITICAL SECTION

    lock = 0;
}
```

---

## Semaphores

A **semaphore** is a synchronization primitive that uses two atomic operations.

### Semaphore Operations

```c
// Semaphore S is an integer

wait(S) {           // Also called P() or down()
    while (S <= 0)
        ; // busy wait
    S--;
}

signal(S) {         // Also called V() or up()
    S++;
}
```

### Types of Semaphores

```
Binary Semaphore (Mutex):        Counting Semaphore:
Values: 0 or 1                   Values: 0 to N

S = 1 (available)                S = 3 (3 resources)
S = 0 (locked)                   S = 0 (all in use)
```

### Binary Semaphore Example

```c
semaphore mutex = 1;  // Initially available

void process() {
    wait(mutex);      // Acquire lock

    // CRITICAL SECTION

    signal(mutex);    // Release lock
}
```

```
Process A               Semaphore               Process B
---------               ---------               ---------
wait(mutex)             mutex = 1
  S-- -> mutex = 0
  Enter CS!             mutex = 0               wait(mutex)
                                                  S = 0, wait...
[In CS]                                         [Waiting]

signal(mutex)
  S++ -> mutex = 1      mutex = 1               S > 0!
                                                  S-- -> mutex = 0
                                                  Enter CS!
```

### Counting Semaphore Example

```
Resource Pool with 3 items:
+--------+--------+--------+
| Item 1 | Item 2 | Item 3 |
+--------+--------+--------+

semaphore resources = 3;  // 3 available

Process A: wait(resources) -> resources = 2, gets Item 1
Process B: wait(resources) -> resources = 1, gets Item 2
Process C: wait(resources) -> resources = 0, gets Item 3
Process D: wait(resources) -> resources = 0, WAITS!

Process A: signal(resources) -> resources = 1
Process D: resources = 1 > 0, gets Item 1
```

### Semaphore Implementation (No Busy Wait)

```c
typedef struct {
    int value;
    struct process *list;  // Waiting queue
} semaphore;

void wait(semaphore *S) {
    S->value--;
    if (S->value < 0) {
        add this process to S->list;
        block();  // Suspend process
    }
}

void signal(semaphore *S) {
    S->value++;
    if (S->value <= 0) {
        remove process P from S->list;
        wakeup(P);  // Resume process
    }
}
```

---

## Classical Synchronization Problems

### 1. Producer-Consumer Problem

```
+------------+     +-------------+     +------------+
|  Producer  | --> |   Buffer    | --> |  Consumer  |
+------------+     +-------------+     +------------+
                   | [] [] [] [] |
                   +-------------+
                   Bounded buffer (size N)

Producer: Creates items, puts in buffer
Consumer: Removes items from buffer

Problems:
- Buffer full: Producer must wait
- Buffer empty: Consumer must wait
- Race condition on buffer access
```

**Solution with Semaphores:**

```c
#define N 10                    // Buffer size
semaphore mutex = 1;            // Mutual exclusion
semaphore empty = N;            // Empty slots
semaphore full = 0;             // Full slots

// Producer
void producer() {
    while (true) {
        item = produce_item();

        wait(empty);            // Wait for empty slot
        wait(mutex);            // Enter critical section

        put_item_in_buffer(item);

        signal(mutex);          // Exit critical section
        signal(full);           // Signal item available
    }
}

// Consumer
void consumer() {
    while (true) {
        wait(full);             // Wait for item
        wait(mutex);            // Enter critical section

        item = get_item_from_buffer();

        signal(mutex);          // Exit critical section
        signal(empty);          // Signal empty slot

        consume_item(item);
    }
}
```

### 2. Readers-Writers Problem

```
+----------+                    +----------+
| Reader 1 |--+              +--| Writer 1 |
+----------+  |   +------+   |  +----------+
              +-->| Data |<--+
+----------+  |   +------+   |  +----------+
| Reader 2 |--+              +--| Writer 2 |
+----------+                    +----------+

Rules:
- Multiple readers can read simultaneously
- Only one writer at a time
- No readers while writing
- No writing while reading
```

**Solution (Readers Preference):**

```c
semaphore mutex = 1;       // Protects read_count
semaphore rw_mutex = 1;    // Exclusive access to data
int read_count = 0;        // Number of readers

// Reader
void reader() {
    wait(mutex);
    read_count++;
    if (read_count == 1)
        wait(rw_mutex);    // First reader locks writers
    signal(mutex);

    // READING DATA

    wait(mutex);
    read_count--;
    if (read_count == 0)
        signal(rw_mutex);  // Last reader unlocks writers
    signal(mutex);
}

// Writer
void writer() {
    wait(rw_mutex);        // Exclusive access

    // WRITING DATA

    signal(rw_mutex);
}
```

### 3. Dining Philosophers Problem

```
        [P0]
      /      \
   (F4)      (F0)
    /          \
 [P4]          [P1]
    \          /
   (F3)      (F1)
      \      /
       [P3]--(F2)--[P2]

5 philosophers, 5 forks
Each philosopher needs 2 forks to eat
Philosophers alternate between thinking and eating
```

**Naive Solution (Causes Deadlock!):**

```c
void philosopher(int i) {
    while (true) {
        think();

        wait(fork[i]);          // Pick up left fork
        wait(fork[(i+1) % 5]);  // Pick up right fork

        eat();

        signal(fork[i]);        // Put down left fork
        signal(fork[(i+1) % 5]); // Put down right fork
    }
}

// DEADLOCK: All pick up left fork, no one can get right!
```

**Solution: Asymmetric Forks**

```c
void philosopher(int i) {
    while (true) {
        think();

        if (i % 2 == 0) {
            wait(fork[i]);          // Even: left first
            wait(fork[(i+1) % 5]);
        } else {
            wait(fork[(i+1) % 5]);  // Odd: right first
            wait(fork[i]);
        }

        eat();

        signal(fork[i]);
        signal(fork[(i+1) % 5]);
    }
}
```

---

## Mutex (Mutual Exclusion Lock)

A **mutex** is like a binary semaphore but with ownership.

```c
pthread_mutex_t lock;

void process() {
    pthread_mutex_lock(&lock);    // Acquire

    // CRITICAL SECTION

    pthread_mutex_unlock(&lock);  // Release
}
```

**Mutex vs. Semaphore:**

| Feature | Mutex | Semaphore |
|---------|-------|-----------|
| Ownership | Yes (only owner can unlock) | No |
| Value | Binary (0 or 1) | Any non-negative |
| Purpose | Mutual exclusion | Signaling, resource counting |

---

## Monitors

A **monitor** is a high-level synchronization construct that encapsulates shared data with procedures.

```
+------------------------------------------------+
|                   MONITOR                       |
+------------------------------------------------+
| Shared Data:                                   |
|   - Variables                                  |
|   - Condition variables                        |
+------------------------------------------------+
| Procedures:                                    |
|   - procedure1()                               |
|   - procedure2()                               |
|   - ...                                        |
+------------------------------------------------+
| Only ONE process can be active inside monitor! |
+------------------------------------------------+
```

### Condition Variables

```c
condition x;

x.wait();   // Process is suspended until signaled
x.signal(); // Resume one waiting process
```

### Monitor Example: Bounded Buffer

```c
monitor BoundedBuffer {
    int buffer[N];
    int count = 0;
    int in = 0, out = 0;

    condition not_full, not_empty;

    void insert(int item) {
        if (count == N)
            not_full.wait();     // Wait if full

        buffer[in] = item;
        in = (in + 1) % N;
        count++;

        not_empty.signal();      // Signal consumer
    }

    int remove() {
        if (count == 0)
            not_empty.wait();    // Wait if empty

        int item = buffer[out];
        out = (out + 1) % N;
        count--;

        not_full.signal();       // Signal producer
        return item;
    }
}
```

---

## Deadlock in Synchronization

```
Process A:                Process B:
wait(mutex1);             wait(mutex2);
wait(mutex2);  <-- WAIT   wait(mutex1);  <-- WAIT
...                       ...

Both waiting forever = DEADLOCK!
```

**Prevention:** Always acquire locks in the same order.

```c
// CORRECT: Both processes acquire mutex1 first
Process A:          Process B:
wait(mutex1);       wait(mutex1);
wait(mutex2);       wait(mutex2);
...                 ...
```

---

## Code Examples

### Mutex in C (POSIX Threads)

```c
#include <pthread.h>
#include <stdio.h>

int counter = 0;
pthread_mutex_t lock;

void* increment(void* arg) {
    for (int i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        counter++;  // Critical section
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main() {
    pthread_t t1, t2;
    pthread_mutex_init(&lock, NULL);

    pthread_create(&t1, NULL, increment, NULL);
    pthread_create(&t2, NULL, increment, NULL);

    pthread_join(t1, NULL);
    pthread_join(t2, NULL);

    printf("Counter: %d\n", counter);  // Should be 200000

    pthread_mutex_destroy(&lock);
    return 0;
}
```

### Semaphore in C

```c
#include <semaphore.h>
#include <pthread.h>
#include <stdio.h>

sem_t sem;
int shared_resource = 0;

void* producer(void* arg) {
    for (int i = 0; i < 5; i++) {
        shared_resource++;
        printf("Produced: %d\n", shared_resource);
        sem_post(&sem);  // Signal
    }
    return NULL;
}

void* consumer(void* arg) {
    for (int i = 0; i < 5; i++) {
        sem_wait(&sem);  // Wait
        printf("Consumed: %d\n", shared_resource);
    }
    return NULL;
}

int main() {
    pthread_t prod, cons;
    sem_init(&sem, 0, 0);  // Initially 0

    pthread_create(&cons, NULL, consumer, NULL);
    pthread_create(&prod, NULL, producer, NULL);

    pthread_join(prod, NULL);
    pthread_join(cons, NULL);

    sem_destroy(&sem);
    return 0;
}
```

---

## Summary

```
+----------------------------------------------------------+
|            SYNCHRONIZATION MECHANISMS                     |
+----------------------------------------------------------+
|                                                          |
|  Software:                Hardware:                      |
|  - Peterson's Solution    - Test-and-Set                 |
|  - Dekker's Algorithm     - Compare-and-Swap             |
|                                                          |
|  OS Support:                                             |
|  +-------------+  +------------+  +----------+           |
|  | Semaphores  |  |   Mutex    |  | Monitors |           |
|  +-------------+  +------------+  +----------+           |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Race conditions** occur when processes access shared data concurrently
2. **Critical section** requires mutual exclusion, progress, and bounded waiting
3. **Semaphores** provide wait() and signal() operations
4. **Mutex** is a binary semaphore with ownership
5. **Monitors** encapsulate shared data with automatic mutual exclusion
6. **Classic problems:** Producer-Consumer, Readers-Writers, Dining Philosophers
7. **Improper synchronization** can lead to deadlocks
