---
title: "Processes and Threads"
lastUpdated: "2026-02-10"
---

# Processes and Threads

## What is a Process?

A **process** is a program in execution. It is the basic unit of work in an operating system.

```
+-------------------+          +-------------------+
|     PROGRAM       |          |     PROCESS       |
| (Passive entity)  |   --->   | (Active entity)   |
|                   |          |                   |
| - Code on disk    |  Load &  | - Code in memory  |
| - Static          |  Execute | - Dynamic         |
| - No resources    |          | - Has resources   |
+-------------------+          +-------------------+
```

## Process Components

```
Process Memory Layout:
+---------------------------+ High Address
|         Stack             | (Local variables, function calls)
|           |               |
|           v               |
|                           |
|           ^               |
|           |               |
|          Heap             | (Dynamic memory allocation)
+---------------------------+
|          BSS              | (Uninitialized global variables)
+---------------------------+
|          Data             | (Initialized global variables)
+---------------------------+
|          Text             | (Program code - read only)
+---------------------------+ Low Address
```

### Components Explained

| Section | Contents | Example |
|---------|----------|---------|
| Text | Program instructions | main(), functions |
| Data | Initialized global/static | int x = 10; |
| BSS | Uninitialized global/static | int y; |
| Heap | Dynamic allocation | malloc(), new |
| Stack | Local variables, return addresses | int temp; |

## Process Control Block (PCB)

The **PCB** is a data structure containing all information about a process.

```
+----------------------------------+
|     PROCESS CONTROL BLOCK        |
+----------------------------------+
| Process ID (PID)          : 1234 |
+----------------------------------+
| Process State             : Ready|
+----------------------------------+
| Program Counter           : 0x400|
+----------------------------------+
| CPU Registers                    |
| - AX, BX, CX, DX...             |
| - Stack Pointer                  |
| - Status Register               |
+----------------------------------+
| CPU Scheduling Info              |
| - Priority                       |
| - Queue pointers                 |
+----------------------------------+
| Memory Management Info           |
| - Base/Limit registers           |
| - Page tables                    |
+----------------------------------+
| I/O Status Information           |
| - Open files list                |
| - I/O devices allocated          |
+----------------------------------+
| Accounting Information           |
| - CPU time used                  |
| - Time limits                    |
+----------------------------------+
```

## Process States

```
                    +------------------+
         +-------->|      NEW         |
         |         | (Being created)  |
         |         +------------------+
         |                  |
         |                  | admitted
         |                  v
         |         +------------------+
         |    +--->|      READY       |<--------------+
         |    |    | (Waiting for CPU)|               |
         |    |    +------------------+               |
         |    |             |                         |
         |    |             | scheduler dispatch      |
         |    |             v                         |
         |    |    +------------------+               |
  exit   |    |    |     RUNNING      |    I/O or    |
         |    |    | (Using CPU)      |  event wait  |
         |    |    +------------------+               |
         |    |             |                         |
         |    | interrupt/  |                         |
         |    | quantum     |                         |
         |    | expired     v                         |
         |    |    +------------------+               |
         |    +----+    WAITING       |---------------+
         |         | (Waiting for I/O)|  I/O complete
         |         +------------------+
         |                  |
         |                  | terminate
         |                  v
         |         +------------------+
         +---------|   TERMINATED     |
                   | (Finished)       |
                   +------------------+
```

### State Transitions

| From | To | Trigger |
|------|----|---------|
| New | Ready | Admitted to system |
| Ready | Running | Scheduler dispatch |
| Running | Ready | Interrupt/preemption |
| Running | Waiting | I/O or event wait |
| Waiting | Ready | I/O or event complete |
| Running | Terminated | Process exit |

## Process Scheduling Queues

```
Job Queue (All processes):
+---+---+---+---+---+---+
| P1| P2| P3| P4| P5| P6|
+---+---+---+---+---+---+

Ready Queue (In memory, waiting for CPU):
+---+---+---+---+
| P2| P4| P5| P1| ---> CPU
+---+---+---+---+

Device Queues (Waiting for I/O):
Disk Queue:   +---+---+
              | P3| P6|
              +---+---+

Printer Queue: +---+
               | P7|
               +---+
```

### Queueing Diagram

```
                     +-------+
                     | Ready |
         +---------->| Queue |--------+
         |           +-------+        |
         |                            | dispatch
         |                            v
+------+ |                        +-------+
| New  |-+                        |  CPU  |
+------+                          +-------+
                                      |
              +------------+----------+---------+
              |            |          |         |
              v            v          v         v
         +--------+   +--------+  +------+  +------+
         |I/O Wait|   |Time    |  |Fork  |  | Exit |
         |Queue   |   |Expired |  |Child |  |      |
         +--------+   +--------+  +------+  +------+
              |            |          |
              +------------+----------+
                           |
                           v
                      Back to Ready Queue
```

## Context Switch

A **context switch** occurs when the CPU switches from one process to another.

```
Process P0                               Process P1
+-------------+                          +-------------+
|  Running    |                          |  Waiting    |
+-------------+                          +-------------+
      |                                        ^
      | Interrupt/System call                  |
      v                                        |
+---------------------------------------------+|
|            CONTEXT SWITCH                    |
| +------------------------------------------+|
| | 1. Save state of P0 into PCB0            ||
| |    - Program counter                     ||
| |    - Registers                           ||
| |    - Status                              ||
| +------------------------------------------+|
| | 2. Load state of P1 from PCB1            ||
| |    - Program counter                     ||
| |    - Registers                           ||
| |    - Status                              ||
| +------------------------------------------+|
+----------------------------------------------+
      |                                        |
      v                                        |
+-------------+                          +-------------+
|  Waiting    |                          |  Running    |
+-------------+                          +-------------+
```

### Context Switch Overhead

```
Timeline:
|---- Process P0 ----|-- Context Switch --|---- Process P1 ----|
|     Productive     |    Overhead        |     Productive     |
|        time        |    (No useful      |        time        |
|                    |     work done)     |                    |
```

**Context switch time:** Typically 1-1000 microseconds

## Process Operations

### Process Creation

```c
// Parent process creates child
pid = fork();  // Create child process

if (pid == 0) {
    // Child process code
    exec("new_program");
} else {
    // Parent process code
    wait(NULL);  // Wait for child
}
```

```
Parent Process
+------------+
|    P1      |
+------------+
      |
      | fork()
      v
+------------+     +------------+
|    P1      |     |    P2      |
|  (Parent)  |     |  (Child)   |
+------------+     +------------+
                        |
                        | exec()
                        v
                   +------------+
                   | New Program|
                   |    (P2)    |
                   +------------+
```

### Process Tree

```
                    +------+
                    | init |  PID: 1
                    +------+
                   /   |    \
                  /    |     \
           +------+ +------+ +------+
           | bash | | sshd | | cron |
           +------+ +------+ +------+
              |         |
           +------+  +------+
           |  vi  |  | sshd |
           +------+  +------+
                        |
                     +------+
                     | bash |
                     +------+
```

### Process Termination

```
Normal termination:      Abnormal termination:
- exit() system call     - Killed by another process
- return from main()     - Exception (segfault, etc.)
                         - Parent terminates (cascade)
```

## Inter-Process Communication (IPC)

### Why IPC?

Processes need to communicate for:
- Information sharing
- Computation speedup
- Modularity
- Convenience

### IPC Methods

```
+----------------------------------------------------------+
|                    IPC MECHANISMS                          |
+----------------------------------------------------------+
|                                                          |
|  Shared Memory              Message Passing               |
|  +----------------+         +--------------------+        |
|  |  Process A     |         |  Process A         |        |
|  |     |          |         |     |              |        |
|  |     v          |         |     | send(msg)    |        |
|  | +----------+   |         |     v              |        |
|  | | Shared   |   |         | +---------+        |        |
|  | | Memory   |   |         | | Message |        |        |
|  | | Region   |   |         | | Queue   |        |        |
|  | +----------+   |         | +---------+        |        |
|  |     ^          |         |     |              |        |
|  |     |          |         |     | receive(msg) |        |
|  |  Process B     |         |     v              |        |
|  +----------------+         |  Process B         |        |
|                             +--------------------+        |
+----------------------------------------------------------+
```

### 1. Pipes

```
Process A               Pipe                Process B
+---------+        +----------+            +---------+
|         |  write |          |  read      |         |
| Writer  |------->| Buffer   |----------->| Reader  |
|         |        |          |            |         |
+---------+        +----------+            +---------+

One-way communication (half-duplex)
```

**Code Example:**
```c
int fd[2];
pipe(fd);        // Create pipe: fd[0]=read, fd[1]=write

if (fork() == 0) {
    close(fd[1]);           // Child closes write end
    read(fd[0], buffer, n); // Read from pipe
} else {
    close(fd[0]);           // Parent closes read end
    write(fd[1], data, n);  // Write to pipe
}
```

### 2. Named Pipes (FIFOs)

```
+---------+       +----------+       +---------+
| Process |       |  Named   |       | Process |
|    A    |<----->|   Pipe   |<----->|    B    |
|         |       | /tmp/myfifo      |         |
+---------+       +----------+       +---------+

Can be used by unrelated processes
```

### 3. Shared Memory

```
+------------------+------------------+
|    Process A     |    Process B     |
+------------------+------------------+
|  Address Space   |  Address Space   |
|  +-----------+   |   +-----------+  |
|  |           |   |   |           |  |
|  | Private   |   |   | Private   |  |
|  |           |   |   |           |  |
|  +-----------+   |   +-----------+  |
|  | Shared    |<--+-->| Shared    |  |
|  | Memory    |       | Memory    |  |
|  +-----------+       +-----------+  |
+------------------+------------------+
```

### 4. Message Queues

```
Sender                 Message Queue              Receiver
+-------+             +----------------+          +-------+
|       | -- msg1 --> |  msg1 | msg2   | -- msg1 -->|       |
| Proc A| -- msg2 --> |  msg3 |        | -- msg2 -->| Proc B|
|       | -- msg3 --> |       |        | -- msg3 -->|       |
+-------+             +----------------+          +-------+
                      Messages stored until read
```

### 5. Sockets

```
Client                    Network                  Server
+-------+                                         +-------+
|       |  connect()                    accept()  |       |
| App   |------------>  [TCP/UDP]  <-------------|  App  |
|       |  send()                        recv()  |       |
+-------+------------>              <------------|------+
                       Data exchange
```

---

# Threads

## What is a Thread?

A **thread** is the basic unit of CPU utilization. It is a lightweight process.

```
+-------------------------------------------------------+
|                      PROCESS                           |
+-------------------------------------------------------+
|  Code  |  Data  |  Files  |  Resources               |
+-------------------------------------------------------+
|                                                       |
|  Thread 1        Thread 2        Thread 3            |
|  +---------+     +---------+     +---------+         |
|  | Registers|    | Registers|    | Registers|        |
|  | Stack    |    | Stack    |    | Stack    |        |
|  | PC       |    | PC       |    | PC       |        |
|  +---------+     +---------+     +---------+         |
|                                                       |
+-------------------------------------------------------+

Threads share: Code, Data, Files
Threads have own: Registers, Stack, Program Counter
```

## Process vs. Thread

```
Single-threaded Process:        Multi-threaded Process:
+-------------------+           +-------------------+
| Code | Data |Files|           | Code | Data |Files|
+-------------------+           +-------------------+
| Registers         |           | Regs | Regs | Regs|
| Stack             |           | Stack| Stack| Stack|
| PC                |           | PC   | PC   | PC  |
+-------------------+           +-------------------+
  One thread                      Three threads
```

| Aspect | Process | Thread |
|--------|---------|--------|
| Memory | Separate | Shared |
| Creation | Heavy (slow) | Light (fast) |
| Communication | IPC needed | Direct sharing |
| Context switch | Expensive | Cheap |
| Crash impact | Isolated | Affects all threads |

## Benefits of Threads

### 1. Responsiveness

```
Single-threaded:                Multi-threaded:
+----------------+              +----------------+
| User Request   |              | User Request   |
|     |          |              |     |          |
|     v          |              |     v          |
| [Processing]   |              | [Thread 1: UI] | Responsive!
| [............] |              | [Thread 2: Work]
| [Long task]    |              |     |          |
|     |          |              |     v          |
|     v          |              | Result         |
| Response       |              +----------------+
+----------------+
UI frozen during task           UI remains responsive
```

### 2. Resource Sharing

```
Without Threads:                With Threads:
+--------+ +--------+           +------------------+
| Proc 1 | | Proc 2 |           |     Process      |
| [Code] | | [Code] | x2        | [Code] x1        |
| [Data] | | [Data] | x2        | [Data] x1        |
+--------+ +--------+           | Thread1| Thread2 |
Memory: 2X                      +------------------+
                                Memory: 1X
```

### 3. Economy

```
Creation time:
Process:  ~100 times slower than thread
Thread:   Very fast

Context switch time:
Process:  ~10-100x more overhead
Thread:   Minimal overhead
```

### 4. Scalability

```
Multi-core System:
+-------+  +-------+  +-------+  +-------+
| Core 1|  | Core 2|  | Core 3|  | Core 4|
+-------+  +-------+  +-------+  +-------+
    |          |          |          |
+-------+  +-------+  +-------+  +-------+
|Thread1|  |Thread2|  |Thread3|  |Thread4|
+-------+  +-------+  +-------+  +-------+

Threads can run truly in parallel on multiple cores
```

## Types of Threads

### 1. User-Level Threads (ULT)

```
+--------------------------------------------+
|              USER SPACE                     |
|  +-------------+  +-----------+            |
|  | Application |  | Thread    |            |
|  |   Code      |  | Library   |            |
|  +-------------+  +-----------+            |
|        |              |                    |
|  +-----+-----+--------+                    |
|  |     |     |                             |
|  v     v     v                             |
| T1    T2    T3    (User threads)           |
+--------------------------------------------+
|             KERNEL SPACE                    |
|  +--------------------+                    |
|  | Single Kernel      |                    |
|  | Thread (per process)                    |
|  +--------------------+                    |
+--------------------------------------------+

Kernel sees only one thread per process
```

**Advantages:**
- Fast creation/switching (no kernel involvement)
- Portable
- Customizable scheduling

**Disadvantages:**
- One thread blocks = entire process blocks
- Cannot use multiple CPUs

### 2. Kernel-Level Threads (KLT)

```
+--------------------------------------------+
|              USER SPACE                     |
|  +-------------+                           |
|  | Application |                           |
|  +-------------+                           |
|        |                                   |
+--------------------------------------------+
|             KERNEL SPACE                    |
|  +----+  +----+  +----+                    |
|  | KT1|  | KT2|  | KT3| (Kernel threads)   |
|  +----+  +----+  +----+                    |
|     \       |       /                      |
|      \      |      /                       |
|  +----------------------+                  |
|  |   Kernel Scheduler   |                  |
|  +----------------------+                  |
+--------------------------------------------+

Kernel manages all threads
```

**Advantages:**
- One thread blocks, others continue
- Can use multiple CPUs
- Kernel scheduling of threads

**Disadvantages:**
- Slower creation/switching
- More overhead

## Threading Models

### Many-to-One

```
User Threads:    T1   T2   T3   T4
                  \   |    |   /
                   \  |    |  /
                    \ |    | /
                     \|    |/
Kernel Thread:        KT

All user threads map to one kernel thread
Problem: One block = all block
```

### One-to-One

```
User Threads:    T1    T2    T3    T4
                 |     |     |     |
                 |     |     |     |
Kernel Threads:  KT1   KT2   KT3   KT4

Each user thread = one kernel thread
Good parallelism, but expensive
```

### Many-to-Many

```
User Threads:    T1   T2   T3   T4   T5   T6
                  \   |   /  \   |   /
                   \  |  /    \  |  /
                    \ | /      \ | /
Kernel Threads:      KT1        KT2

Multiple user threads to multiple kernel threads
Best flexibility
```

## Thread Code Example

```c
#include <pthread.h>
#include <stdio.h>

void* thread_function(void* arg) {
    int thread_num = *(int*)arg;
    printf("Thread %d running\n", thread_num);
    return NULL;
}

int main() {
    pthread_t threads[3];
    int thread_ids[3] = {1, 2, 3};

    // Create threads
    for (int i = 0; i < 3; i++) {
        pthread_create(&threads[i], NULL,
                       thread_function, &thread_ids[i]);
    }

    // Wait for threads
    for (int i = 0; i < 3; i++) {
        pthread_join(threads[i], NULL);
    }

    printf("All threads completed\n");
    return 0;
}
```

## Summary

```
+-----------------------------------------------------------+
|                  PROCESS vs THREAD                         |
+-----------------------------------------------------------+
|                                                           |
|  PROCESS                    THREAD                        |
|  - Independent execution    - Part of a process           |
|  - Own memory space         - Shares process memory       |
|  - Heavy weight             - Light weight                |
|  - IPC for communication    - Direct memory sharing       |
|  - Slow context switch      - Fast context switch         |
|                                                           |
+-----------------------------------------------------------+
```

## Key Takeaways

1. **Process** is a program in execution with its own memory space
2. **PCB** stores all information about a process
3. Process states: **New, Ready, Running, Waiting, Terminated**
4. **Context switch** saves/restores process state
5. **IPC** enables process communication (pipes, shared memory, messages)
6. **Threads** are lightweight processes sharing code and data
7. **Multi-threading** improves responsiveness and resource utilization
8. Threading models: **Many-to-One, One-to-One, Many-to-Many**
