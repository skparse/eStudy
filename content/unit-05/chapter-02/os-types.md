---
title: "OS Types and Structure"
lastUpdated: "2026-02-10"
---

# OS Types and Structure

## Types of Operating Systems

Operating systems can be classified based on their design, purpose, and how they handle processes and users.

```
+-----------------------------------------------------------+
|              OPERATING SYSTEM TYPES                        |
+-----------------------------------------------------------+
|                                                           |
|  +-------------+  +-------------+  +-------------------+  |
|  |   Batch     |  | Multi-      |  |   Time-Sharing    |  |
|  |             |  | programming |  |                   |  |
|  +-------------+  +-------------+  +-------------------+  |
|                                                           |
|  +-------------+  +-------------+  +-------------------+  |
|  | Real-Time   |  | Distributed |  |    Network        |  |
|  |             |  |             |  |                   |  |
|  +-------------+  +-------------+  +-------------------+  |
|                                                           |
|  +-------------+  +-------------+  +-------------------+  |
|  |  Embedded   |  |   Mobile    |  |   Clustered       |  |
|  |             |  |             |  |                   |  |
|  +-------------+  +-------------+  +-------------------+  |
+-----------------------------------------------------------+
```

## 1. Batch Operating System

Jobs are collected, grouped into batches, and processed without user interaction.

```
+-------------+     +-------------+     +-------------+
|   Job 1     |     |             |     |   Output 1  |
|   Job 2     |---->|   BATCH     |---->|   Output 2  |
|   Job 3     |     |   PROCESSOR |     |   Output 3  |
|   ...       |     |             |     |   ...       |
+-------------+     +-------------+     +-------------+
  Input Queue         Processing         Output Queue
```

### Characteristics
- Jobs submitted on punch cards/tape (historically)
- No direct user interaction during execution
- Jobs processed sequentially or in batches
- Long turnaround time

### Advantages
- Efficient CPU utilization
- Good for repetitive tasks
- Simple scheduling

### Disadvantages
- No user interaction
- Long waiting times
- Difficult to debug

**Example:** Payroll processing, bank statement generation

## 2. Multiprogramming Operating System

Multiple programs reside in memory simultaneously, and the CPU switches between them.

```
+------------------+
|     Memory       |
+------------------+
|   OS Kernel      |
+------------------+
|   Program A      | <-- Running (until I/O wait)
+------------------+
|   Program B      | <-- Ready
+------------------+
|   Program C      | <-- Ready
+------------------+

CPU switches to another program when current one waits for I/O
```

### How It Works

```
Time -->
+-------+-------+-------+-------+-------+-------+
| Prog A| Wait  | Prog A| Wait  |       |       |
|  CPU  | (I/O) |  CPU  | (I/O) |       |       |
+-------+-------+-------+-------+-------+-------+
        | Prog B|       | Prog B| Wait  | Prog B|
        |  CPU  |       |  CPU  | (I/O) |  CPU  |
        +-------+       +-------+-------+-------+
                | Prog C|               | Prog C|
                |  CPU  |               |  CPU  |
                +-------+               +-------+

Result: CPU always busy!
```

### Advantages
- Higher CPU utilization
- Reduced idle time
- Better throughput

### Disadvantages
- Complex memory management
- Requires memory protection
- No user interaction

## 3. Time-Sharing (Multitasking) Operating System

CPU time is shared among multiple users/processes, giving the illusion of simultaneous execution.

```
+---------+     +---------+     +---------+
| User 1  |     | User 2  |     | User 3  |
|Terminal |     |Terminal |     |Terminal |
+---------+     +---------+     +---------+
     |               |               |
     +-------+-------+-------+-------+
             |
             v
    +------------------+
    |   Time-Sharing   |
    |       OS         |
    +------------------+
             |
             v
    +------------------+
    |       CPU        |
    |  (Round Robin    |
    |   Scheduling)    |
    +------------------+

Each user gets a time slice (quantum)
```

### Time Slice Execution

```
Time Quantum = 100ms

| U1  | U2  | U3  | U1  | U2  | U3  | U1  | ...
|100ms|100ms|100ms|100ms|100ms|100ms|100ms|
+-----+-----+-----+-----+-----+-----+-----+
  ^                 ^
  |                 |
First cycle     Second cycle
```

### Advantages
- Quick response time
- Multiple users supported
- Interactive computing

### Disadvantages
- Context switching overhead
- Complex scheduling
- Security concerns (multiple users)

**Examples:** Unix, Linux, Windows

## 4. Real-Time Operating System (RTOS)

Guarantees response within strict time constraints.

### Types of RTOS

```
+-----------------------------------+
|         REAL-TIME OS              |
+-----------------------------------+
|                                   |
|  +-----------+   +-------------+  |
|  | Hard      |   | Soft        |  |
|  | Real-Time |   | Real-Time   |  |
|  +-----------+   +-------------+  |
|  | Deadline  |   | Deadline    |  |
|  | MUST be   |   | SHOULD be   |  |
|  | met       |   | met         |  |
|  +-----------+   +-------------+  |
+-----------------------------------+
```

#### Hard Real-Time
- Missing deadline = system failure
- Examples: Air traffic control, medical devices, nuclear plant control

#### Soft Real-Time
- Missing deadline = degraded performance
- Examples: Video streaming, online gaming, VoIP

### RTOS Characteristics

```
Event Occurs --> Detection --> Response
     |              |            |
     |   <--------- Deadline -------->
     |              |            |
   t=0        Detection      Response
              Time           Time

Total Response Time MUST be < Deadline
```

### Scheduling in RTOS

| Algorithm | Description |
|-----------|-------------|
| Rate Monotonic | Priority based on period |
| Earliest Deadline First | Priority based on deadline |
| Fixed Priority | Static priorities |

## 5. Distributed Operating System

Multiple independent computers appear as a single coherent system.

```
+--------+     +--------+     +--------+
| Node 1 |<--->| Node 2 |<--->| Node 3 |
| CPU    |     | CPU    |     | CPU    |
| Memory |     | Memory |     | Memory |
| Disk   |     | Disk   |     | Disk   |
+--------+     +--------+     +--------+
     ^              ^              ^
     |              |              |
     +-------+------+------+-------+
             |             |
     +----------------+    |
     | Network        |----+
     | Communication  |
     +----------------+
             |
             v
     +----------------+
     | Distributed OS |
     | (Appears as    |
     |  single system)|
     +----------------+
```

### Characteristics
- Resource sharing across nodes
- Transparency (location, access, migration)
- Scalability
- Fault tolerance

### Advantages
- Resource sharing
- Load balancing
- Reliability through redundancy
- Scalability

### Disadvantages
- Complex design
- Network dependency
- Security challenges

**Examples:** Google's infrastructure, Apache Hadoop

## 6. Network Operating System

Provides network services to clients but each computer has its own OS.

```
+-------------------+
|    File Server    |
|  (Network OS)     |
+-------------------+
         |
    +----|----+
    |    |    |
+------+ +------+ +------+
|Client| |Client| |Client|
| PC 1 | | PC 2 | | PC 3 |
+------+ +------+ +------+

Each client has its own OS
Server provides shared services
```

### Services Provided
- File sharing
- Printer sharing
- User authentication
- Network security

**Examples:** Windows Server, Novell NetWare

## 7. Embedded Operating System

Designed for specific hardware with limited resources.

```
+------------------------+
|    EMBEDDED SYSTEM     |
+------------------------+
|  +------------------+  |
|  |  Application     |  |
|  +------------------+  |
|  |  Embedded OS     |  |
|  +------------------+  |
|  |  Firmware        |  |
|  +------------------+  |
|  |  Hardware        |  |
|  | (Microcontroller)|  |
|  +------------------+  |
+------------------------+
```

### Characteristics
- Small footprint
- Fast boot time
- Limited functionality
- Often real-time

**Examples:** FreeRTOS, VxWorks, Embedded Linux

## 8. Mobile Operating System

Designed for smartphones and tablets.

```
+----------------------------+
|      MOBILE OS             |
+----------------------------+
|  +----------------------+  |
|  | Apps (Play Store/    |  |
|  | App Store)           |  |
|  +----------------------+  |
|  | Application Framework|  |
|  +----------------------+  |
|  | Libraries & Runtime  |  |
|  +----------------------+  |
|  | Mobile OS Kernel     |  |
|  +----------------------+  |
|  | Hardware Abstraction |  |
|  +----------------------+  |
+----------------------------+
```

### Features
- Touch interface
- Power management
- Wireless connectivity
- App ecosystem
- Sensors integration

**Examples:** Android, iOS, HarmonyOS

## Comparison of OS Types

| Type | Users | Response | Use Case |
|------|-------|----------|----------|
| Batch | None | Hours | Payroll |
| Multiprogramming | Single | Minutes | Scientific |
| Time-Sharing | Multiple | Seconds | General |
| Real-Time | Dedicated | Milliseconds | Control |
| Distributed | Multiple | Varies | Cloud |
| Embedded | Dedicated | Milliseconds | Devices |

---

# Operating System Structures

## 1. Monolithic Structure

All OS services run in a single large kernel in kernel mode.

```
+----------------------------------------+
|            USER PROGRAMS               |
+----------------------------------------+
|           SYSTEM CALL INTERFACE        |
+========================================+
|                                        |
|          MONOLITHIC KERNEL             |
|  +----------------------------------+  |
|  | Process | Memory | File | Device|  |
|  | Mgmt    | Mgmt   | Sys  | Driver|  |
|  |         |        |      |       |  |
|  | Scheduler| VMM   | VFS  | Net   |  |
|  +----------------------------------+  |
|  |       All tightly integrated     |  |
|  +----------------------------------+  |
|                                        |
+----------------------------------------+
|               HARDWARE                 |
+----------------------------------------+
```

### Advantages
- Fast performance (no IPC overhead)
- Direct function calls
- Simple design initially

### Disadvantages
- Large, complex kernel
- Hard to maintain
- A bug can crash entire system
- Difficult to extend

**Examples:** Traditional Unix, Linux (mostly), MS-DOS

## 2. Layered Structure

OS organized into hierarchical layers, each built on the layer below.

```
+----------------------------------------+
|  Layer N: User Programs                |
+----------------------------------------+
|  Layer N-1: User Interface             |
+----------------------------------------+
|  Layer N-2: I/O Management             |
+----------------------------------------+
|  Layer N-3: Device Drivers             |
+----------------------------------------+
|  Layer N-4: Memory Management          |
+----------------------------------------+
|  Layer N-5: CPU Scheduling             |
+----------------------------------------+
|  Layer 1: Process Management           |
+----------------------------------------+
|  Layer 0: Hardware                     |
+----------------------------------------+

Each layer can only use services of lower layers
```

### Advantages
- Easier debugging (layer by layer)
- Clear separation of concerns
- Modularity

### Disadvantages
- Difficult to define layers properly
- Less efficient (layer traversal)
- Challenging to design

**Example:** THE operating system (Dijkstra)

## 3. Microkernel Structure

Minimal kernel with most services running as user-space processes.

```
+-----------------------------------------------------+
|                   USER MODE                          |
|  +----------+ +----------+ +----------+ +----------+ |
|  | File     | | Device   | | Memory   | | Network  | |
|  | Server   | | Driver   | | Manager  | | Server   | |
|  +----------+ +----------+ +----------+ +----------+ |
|       ^            ^            ^            ^       |
|       |            |            |            |       |
|       +------+-----+-----+------+-----+------+       |
|              |           |            |              |
|              | Message Passing (IPC)  |              |
|              |           |            |              |
+==============|===========|============|==============+
|              v           v            v              |
|  +-----------------------------------------------+   |
|  |              MICROKERNEL                      |   |
|  | +----------+ +-------------+ +-------------+ |   |
|  | |   IPC    | |   Basic     | |   Basic     | |   |
|  | | Message  | |  Scheduling | |   Memory    | |   |
|  | | Passing  | |             | |   Mgmt      | |   |
|  | +----------+ +-------------+ +-------------+ |   |
|  +-----------------------------------------------+   |
|                     KERNEL MODE                      |
+-----------------------------------------------------+
|                      HARDWARE                        |
+-----------------------------------------------------+
```

### Advantages
- Smaller kernel (more reliable)
- Easier to extend
- Better fault isolation
- Portable

### Disadvantages
- Performance overhead (IPC)
- Complex system design
- Message passing slower than direct calls

**Examples:** Mach, MINIX, QNX, L4

## 4. Modular (Loadable Kernel Module) Structure

Core kernel with dynamically loadable modules.

```
+------------------------------------------------+
|               LOADABLE MODULES                  |
|  +--------+ +--------+ +--------+ +--------+   |
|  | USB    | | Sound  | | Network| | File   |   |
|  | Driver | | Driver | | Driver | | System |   |
|  +--------+ +--------+ +--------+ +--------+   |
|       \          \          /          /       |
|        \          \        /          /        |
|         \          \      /          /         |
+----------+-----------+--+-----------+----------+
|                                                |
|              CORE KERNEL                       |
|  +------------------------------------------+  |
|  | Process Mgmt | Memory Mgmt | VFS Core    |  |
|  +------------------------------------------+  |
|  | Module Loader Interface                  |  |
|  +------------------------------------------+  |
+------------------------------------------------+
|                  HARDWARE                      |
+------------------------------------------------+
```

### Advantages
- Flexibility (load/unload as needed)
- Easy extension
- Smaller base kernel
- Best of monolithic and microkernel

### Disadvantages
- Module interface overhead
- Module dependencies
- Security risks from modules

**Examples:** Modern Linux, Solaris, Windows NT

## 5. Hybrid Structure

Combines elements of multiple architectures.

```
+--------------------------------------------------+
|                   USER MODE                       |
|  +---------+ +---------+ +---------+ +---------+ |
|  | Win32   | | POSIX   | | OS/2    | | WOW64   | |
|  | Apps    | | Apps    | | Apps    | | (32-bit)| |
|  +---------+ +---------+ +---------+ +---------+ |
|       |           |           |           |      |
|  +---------+ +---------+ +---------+ +---------+ |
|  | Win32   | | POSIX   | | OS/2    | | 32-bit  | |
|  | Subsys  | | Subsys  | | Subsys  | | Subsys  | |
|  +---------+ +---------+ +---------+ +---------+ |
+==================================================+
|                   KERNEL MODE                     |
|  +--------------------------------------------+  |
|  |           NT Executive                     |  |
|  | +----------+ +----------+ +-------------+  |  |
|  | | I/O Mgr  | | Memory   | | Process Mgr |  |  |
|  | +----------+ +----------+ +-------------+  |  |
|  +--------------------------------------------+  |
|  |              NT Kernel                     |  |
|  +--------------------------------------------+  |
|  |       Hardware Abstraction Layer (HAL)    |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
|                    HARDWARE                       |
+--------------------------------------------------+
```

**Examples:** Windows NT/2000/XP/10/11, macOS (XNU)

## 6. Exokernel

Minimal kernel that only provides resource protection and multiplexing.

```
+--------------------------------------------------+
|                 APPLICATIONS                      |
|  +------------+  +------------+  +------------+  |
|  | LibOS A    |  | LibOS B    |  | LibOS C    |  |
|  | (Custom    |  | (Different |  | (Another   |  |
|  |  abstractions)|  |  model)  |  |  approach) |  |
|  +------------+  +------------+  +------------+  |
+--------------------------------------------------+
|                   EXOKERNEL                       |
|  +--------------------------------------------+  |
|  | Secure bindings | Resource revocation     |  |
|  +--------------------------------------------+  |
|  | Only multiplexes hardware resources       |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
|                    HARDWARE                       |
+--------------------------------------------------+
```

### Advantages
- Maximum flexibility
- Application-specific optimizations
- Minimal kernel overhead

### Disadvantages
- Complex application development
- Each app needs LibOS
- Limited real-world deployment

## Structure Comparison

| Structure | Size | Performance | Extensibility | Reliability |
|-----------|------|-------------|---------------|-------------|
| Monolithic | Large | Best | Hard | Lower |
| Layered | Medium | Good | Moderate | Better |
| Microkernel | Small | Slower | Easy | Best |
| Modular | Medium | Good | Best | Good |
| Hybrid | Large | Very Good | Good | Good |

## Summary Diagram

```
Evolution of OS Structures:

  Monolithic --> Layered --> Microkernel --> Modular/Hybrid

  Simple         Organized    Minimal        Flexible
  Fast           Clear        Reliable       Best of
  Unreliable     Layers       Slow IPC       both worlds
```

## Key Takeaways

1. **OS types** are classified by processing method and user interaction
2. **Batch OS** processes jobs without interaction
3. **Time-sharing** enables multiple users with quick response
4. **Real-time OS** guarantees timing constraints
5. **Monolithic** is fast but hard to maintain
6. **Microkernel** is reliable but has IPC overhead
7. **Modular structure** provides flexibility with loadable modules
8. Modern OSes use **hybrid approaches** combining multiple structures
