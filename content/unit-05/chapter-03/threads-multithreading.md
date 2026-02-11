---
title: "Threads and Multithreading"
lastUpdated: "2026-02-10"
---

# Threads and Multithreading

## Introduction to Threads

A **thread** is the smallest unit of CPU utilization. It is also called a **lightweight process (LWP)**.

```
+------------------------------------------------------------------+
|                         PROCESS                                   |
+------------------------------------------------------------------+
|  Code Segment  |  Data Segment  |  Open Files  |  Resources      |
+------------------------------------------------------------------+
|                    SHARED BY ALL THREADS                          |
+------------------------------------------------------------------+
|                                                                   |
|   Thread 1           Thread 2           Thread 3                  |
|   +----------+       +----------+       +----------+              |
|   | Thread ID|       | Thread ID|       | Thread ID|              |
|   | Registers|       | Registers|       | Registers|              |
|   | Stack    |       | Stack    |       | Stack    |              |
|   | PC       |       | PC       |       | PC       |              |
|   | State    |       | State    |       | State    |              |
|   +----------+       +----------+       +----------+              |
|                    PRIVATE TO EACH THREAD                         |
+------------------------------------------------------------------+
```

## Thread Components

### What Threads Share (Process Resources)

| Resource | Description |
|----------|-------------|
| Code Section | Program instructions |
| Data Section | Global variables |
| Heap | Dynamically allocated memory |
| Open Files | File descriptors |
| Signals | Signal handlers |
| Working Directory | Current directory |
| User/Group IDs | Security credentials |

### What Threads Have Private

| Resource | Description |
|----------|-------------|
| Thread ID | Unique identifier |
| Program Counter | Current instruction |
| Register Set | CPU register values |
| Stack | Local variables, function calls |
| Signal Mask | Blocked signals |
| errno | Error number |
| Thread-specific data | TLS (Thread Local Storage) |

## Single vs. Multi-threaded Process

```
Single-Threaded Process:          Multi-Threaded Process:
+------------------+              +------------------+
|      Code        |              |      Code        |
+------------------+              +------------------+
|      Data        |              |      Data        |
+------------------+              +------------------+
|      Files       |              |      Files       |
+------------------+              +------------------+
|    Registers     |              | Reg | Reg | Reg  |
+------------------+              +-----+-----+------+
|      Stack       |              |Stack|Stack|Stack |
+------------------+              +-----+-----+------+
     1 Thread                        3 Threads
```

## Benefits of Multithreading

### 1. Responsiveness

```
Without Multithreading:             With Multithreading:
+-------------------+               +-------------------+
| User clicks button|               | User clicks button|
|        |          |               |        |          |
|        v          |               |        v          |
| [Processing...]   |               | Main Thread: UI   |
| [UI Frozen!]      |               | Worker Thread:    |
| [Still working]   |               |   Processing      |
|        |          |               |        |          |
|        v          |               |        v          |
| Response (slow)   |               | UI Responsive!    |
+-------------------+               +-------------------+
```

### 2. Resource Sharing

```
Processes (Heavy):                  Threads (Light):
+--------+  +--------+              +------------------+
| Proc A |  | Proc B |              |     Process      |
| Code   |  | Code   | x2           | Code x1          |
| Data   |  | Data   | x2           | Data x1          |
| Stack  |  | Stack  | x2           | T1   T2   T3     |
+--------+  +--------+              | Stack Stack Stack|
Memory usage: HIGH                  +------------------+
IPC overhead: HIGH                  Memory usage: LOW
                                    Sharing: EASY
```

### 3. Economy

| Operation | Process | Thread |
|-----------|---------|--------|
| Creation time | ~100x slower | Fast |
| Context switch | ~10x overhead | Minimal |
| Memory | Separate space | Shared space |
| Termination | Cleanup heavy | Cleanup light |

### 4. Scalability (Multi-core Systems)

```
Single-threaded on 4-core CPU:
+------+  +------+  +------+  +------+
|Core 1|  |Core 2|  |Core 3|  |Core 4|
| BUSY |  | IDLE |  | IDLE |  | IDLE |
+------+  +------+  +------+  +------+
   |
Process P1 (1 thread) - Uses only 1 core

Multi-threaded on 4-core CPU:
+------+  +------+  +------+  +------+
|Core 1|  |Core 2|  |Core 3|  |Core 4|
| T1   |  | T2   |  | T3   |  | T4   |
+------+  +------+  +------+  +------+
   |         |         |         |
Process P1 (4 threads) - Uses all 4 cores
```

## Types of Threads

### 1. User-Level Threads (ULT)

```
+------------------------------------------------+
|                  USER SPACE                     |
|                                                 |
|  +------------+      +-----------------+        |
|  | Application|      | Thread Library  |        |
|  |   Code     |      | (pthread, etc.) |        |
|  +------------+      +-----------------+        |
|        |                    |                   |
|        +--------------------+                   |
|                    |                            |
|     +--------+--------+--------+                |
|     |        |        |        |                |
|    UT1      UT2      UT3      UT4               |
|  (User Threads - managed by library)            |
+------------------------------------------------+
|                 KERNEL SPACE                    |
|  +------------------------------------------+  |
|  |         Single Kernel Thread              |  |
|  |         (per process)                     |  |
|  +------------------------------------------+  |
+------------------------------------------------+

Kernel sees: 1 thread
Library manages: N threads
```

**Characteristics:**
- Thread management done by user-level library
- Kernel unaware of threads
- Fast creation and context switching
- No kernel intervention needed

**Advantages:**
- Thread switching faster (no kernel mode switch)
- Scheduling algorithm can be application-specific
- Can run on any OS (portable)

**Disadvantages:**
- If one thread blocks on I/O, entire process blocks
- Cannot utilize multiple CPUs
- System calls block all threads

### 2. Kernel-Level Threads (KLT)

```
+------------------------------------------------+
|                  USER SPACE                     |
|  +------------+                                 |
|  | Application|                                 |
|  +------------+                                 |
+------------------------------------------------+
|                 KERNEL SPACE                    |
|                                                 |
|  +------+  +------+  +------+  +------+        |
|  | KT1  |  | KT2  |  | KT3  |  | KT4  |        |
|  +------+  +------+  +------+  +------+        |
|      \        |        |        /              |
|       \       |        |       /               |
|        +------+--------+------+                |
|                    |                           |
|        +-----------------------+               |
|        |   Kernel Scheduler    |               |
|        +-----------------------+               |
+------------------------------------------------+

Kernel manages all threads directly
```

**Characteristics:**
- Thread management done by kernel
- Kernel maintains thread information
- System calls for thread operations

**Advantages:**
- One thread blocking doesn't block others
- Can schedule threads on multiple CPUs
- Kernel can preempt threads

**Disadvantages:**
- Slower creation and management (system calls)
- More overhead for context switching
- Less portable

## Comparison: ULT vs KLT

| Feature | User-Level Threads | Kernel-Level Threads |
|---------|-------------------|---------------------|
| Management | Thread library | Kernel |
| Visibility | Kernel unaware | Kernel aware |
| Creation speed | Fast | Slower |
| Context switch | Fast (no kernel) | Slower (kernel) |
| Blocking | All threads block | Only one blocks |
| Multi-CPU | Cannot use | Can use |
| Portability | High | OS-dependent |
| System call | Blocks process | Blocks thread |

## Multithreading Models

### 1. Many-to-One Model

```
User Space:     UT1    UT2    UT3    UT4    UT5
                  \     |      |      |     /
                   \    |      |      |    /
                    \   |      |      |   /
                     \  |      |      |  /
                      \ |      |      | /
Kernel Space:          \|      |      |/
                        KT (Single Kernel Thread)

Many user threads --> One kernel thread
```

**Characteristics:**
- Multiple user threads map to single kernel thread
- Thread management in user space
- Efficient but limited

**Examples:** Green threads (early Java), GNU Portable Threads

**Limitations:**
- One blocking call blocks all
- Cannot run in parallel on multi-core

### 2. One-to-One Model

```
User Space:     UT1       UT2       UT3       UT4
                 |         |         |         |
                 |         |         |         |
Kernel Space:   KT1       KT2       KT3       KT4

One user thread --> One kernel thread
```

**Characteristics:**
- Each user thread maps to a kernel thread
- More concurrency than many-to-one
- Creating user thread creates kernel thread

**Examples:** Windows, Linux (NPTL), Solaris 9+

**Advantages:**
- One thread blocking doesn't affect others
- True parallelism on multi-core

**Disadvantages:**
- Overhead of creating kernel threads
- May limit number of threads

### 3. Many-to-Many Model

```
User Space:     UT1   UT2   UT3   UT4   UT5   UT6
                  \    |   /   \    |    /
                   \   |  /     \   |   /
                    \  | /       \  |  /
Kernel Space:       KT1           KT2

Many user threads --> Many kernel threads (fewer)
```

**Characteristics:**
- Multiple user threads to multiple kernel threads
- Kernel threads <= User threads
- Best of both worlds

**Examples:** Solaris (before 9), Windows ThreadFiber

**Advantages:**
- True concurrency
- Not limited by kernel thread count
- Efficient resource usage

### 4. Two-Level Model

```
User Space:     UT1   UT2   UT3   UT4   UT5   UT6
                  \    |   / |      |    /
                   \   |  /  |      |   /
                    \  | /   |      |  /
Kernel Space:       KT1     KT2    KT3
                              |
                          (bound)

Combination of Many-to-Many and One-to-One
```

**Characteristics:**
- Like many-to-many, allows multiplexing
- Also allows binding thread to kernel thread
- Best flexibility

## Thread Libraries

### 1. POSIX Threads (Pthreads)

```c
#include <pthread.h>

// Thread function
void* worker(void* arg) {
    int id = *(int*)arg;
    printf("Thread %d executing\n", id);
    // Do work
    return NULL;
}

int main() {
    pthread_t threads[4];
    int ids[4] = {1, 2, 3, 4};

    // Create threads
    for (int i = 0; i < 4; i++) {
        pthread_create(&threads[i], NULL, worker, &ids[i]);
    }

    // Wait for threads to complete
    for (int i = 0; i < 4; i++) {
        pthread_join(threads[i], NULL);
    }

    return 0;
}
```

**Key Pthread Functions:**

| Function | Description |
|----------|-------------|
| `pthread_create()` | Create new thread |
| `pthread_join()` | Wait for thread termination |
| `pthread_exit()` | Terminate calling thread |
| `pthread_self()` | Get thread ID |
| `pthread_equal()` | Compare thread IDs |
| `pthread_cancel()` | Request thread cancellation |
| `pthread_detach()` | Detach thread |

### 2. Windows Threads

```c
#include <windows.h>

DWORD WINAPI ThreadFunc(LPVOID param) {
    int id = *(int*)param;
    printf("Thread %d executing\n", id);
    return 0;
}

int main() {
    HANDLE threads[4];
    int ids[4] = {1, 2, 3, 4};

    // Create threads
    for (int i = 0; i < 4; i++) {
        threads[i] = CreateThread(
            NULL,           // Security attributes
            0,              // Stack size (default)
            ThreadFunc,     // Thread function
            &ids[i],        // Parameter
            0,              // Creation flags
            NULL            // Thread ID
        );
    }

    // Wait for all threads
    WaitForMultipleObjects(4, threads, TRUE, INFINITE);

    // Close handles
    for (int i = 0; i < 4; i++) {
        CloseHandle(threads[i]);
    }

    return 0;
}
```

### 3. Java Threads

```java
// Method 1: Extending Thread class
class MyThread extends Thread {
    public void run() {
        System.out.println("Thread running: " + getName());
    }
}

// Method 2: Implementing Runnable
class MyRunnable implements Runnable {
    public void run() {
        System.out.println("Runnable running");
    }
}

public class Main {
    public static void main(String[] args) {
        // Using Thread class
        MyThread t1 = new MyThread();
        t1.start();

        // Using Runnable
        Thread t2 = new Thread(new MyRunnable());
        t2.start();

        // Using lambda (Java 8+)
        Thread t3 = new Thread(() -> {
            System.out.println("Lambda thread");
        });
        t3.start();
    }
}
```

## Thread Pool

A **thread pool** maintains a pool of worker threads for executing tasks.

```
+--------------------------------------------------+
|                    THREAD POOL                    |
+--------------------------------------------------+
|                                                   |
|   Task Queue:  [T1] [T2] [T3] [T4] [T5] ...      |
|                  |    |    |                      |
|                  v    v    v                      |
|   +--------+ +--------+ +--------+ +--------+    |
|   |Worker 1| |Worker 2| |Worker 3| |Worker 4|    |
|   | (busy) | | (idle) | | (busy) | | (idle) |    |
|   +--------+ +--------+ +--------+ +--------+    |
|                                                   |
|   - Fixed number of threads                       |
|   - Threads reused for multiple tasks             |
|   - Task queue holds pending work                 |
+--------------------------------------------------+
```

**Benefits:**
1. **Reduced overhead** - No thread creation for each task
2. **Bounded resources** - Fixed number of threads
3. **Better performance** - Thread reuse

**Java Thread Pool Example:**
```java
ExecutorService pool = Executors.newFixedThreadPool(4);

for (int i = 0; i < 10; i++) {
    pool.submit(() -> {
        System.out.println("Task by " + Thread.currentThread().getName());
    });
}

pool.shutdown();
```

## Threading Issues

### 1. Thread Safety

```
Problem: Race Condition

Thread 1:             Thread 2:
   |                     |
   | read counter (5)    |
   |                     | read counter (5)
   | counter = 5 + 1     |
   |                     | counter = 5 + 1
   | write counter (6)   |
   |                     | write counter (6)
   v                     v

Expected: counter = 7
Actual: counter = 6 (WRONG!)
```

**Solution:** Synchronization (mutex, semaphore)

### 2. Thread Cancellation

```
Asynchronous Cancellation:
- Thread terminated immediately
- May leave resources in inconsistent state

Deferred Cancellation:
- Thread checks periodically if it should terminate
- Allows cleanup
- Safer approach

pthread_setcanceltype(PTHREAD_CANCEL_DEFERRED, NULL);
pthread_testcancel();  // Cancellation point
```

### 3. Signal Handling in Threads

```
Options for signal delivery:
1. Deliver to thread for which signal applies
2. Deliver to every thread in process
3. Deliver to certain threads only
4. Assign specific thread to receive all signals

POSIX:
- pthread_kill(thread, signal) - Send to specific thread
- pthread_sigmask() - Thread signal mask
```

### 4. Fork and Exec in Threads

```
Process with multiple threads calls fork():

Option 1: Duplicate all threads
+--------+           +--------+
|Parent  |           |Child   |
| T1     |  fork()   | T1     |
| T2     | --------> | T2     |
| T3     |           | T3     |
+--------+           +--------+

Option 2: Duplicate only calling thread
+--------+           +--------+
|Parent  |           |Child   |
| T1     |  fork()   | T1     |
| T2*    | --------> |        |
| T3     |           |        |
+--------+           +--------+
  * calling thread

If exec() follows fork(), option 2 is typical
```

## Exam Tips

1. **Key Difference:** Process has own address space; threads share process address space

2. **Remember:** Threads share code, data, files; have own stack, registers, PC

3. **Threading Models:**
   - Many-to-One: Many user threads to one kernel thread
   - One-to-One: One user thread to one kernel thread
   - Many-to-Many: Many user threads to many (fewer) kernel threads

4. **ULT vs KLT:**
   - ULT: Fast but blocking affects all
   - KLT: Slower but true parallelism

5. **Common Questions:**
   - What is the difference between process and thread?
   - Explain multithreading models
   - What are advantages of threads?
   - Difference between user and kernel threads

6. **Numerical Problems:**
   - Thread pool sizing
   - Context switch overhead calculations

## Summary

```
+------------------------------------------------------------+
|                 THREADS AND MULTITHREADING                  |
+------------------------------------------------------------+
|                                                             |
|  Thread = Lightweight Process                               |
|  - Shares process resources (code, data, files)             |
|  - Own stack, registers, PC                                 |
|                                                             |
|  Benefits:                                                  |
|  - Responsiveness (non-blocking UI)                         |
|  - Resource sharing (efficient)                             |
|  - Economy (cheap creation)                                 |
|  - Scalability (multi-core)                                 |
|                                                             |
|  Types:                                                     |
|  - User-level threads (library managed)                     |
|  - Kernel-level threads (OS managed)                        |
|                                                             |
|  Models:                                                    |
|  - Many-to-One (limited)                                    |
|  - One-to-One (common: Linux, Windows)                      |
|  - Many-to-Many (flexible)                                  |
|                                                             |
|  Libraries: Pthreads (POSIX), Win32, Java                   |
|                                                             |
+------------------------------------------------------------+
```

## Key Takeaways

1. **Thread** is the basic unit of CPU utilization within a process
2. **Multithreading** allows multiple execution flows in one process
3. **User threads** managed by library, **kernel threads** by OS
4. **One-to-One** model most common (Linux NPTL, Windows)
5. **Thread pools** reuse threads for efficiency
6. **Thread safety** requires proper synchronization
7. **Pthreads** is POSIX standard for threading
