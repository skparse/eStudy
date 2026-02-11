---
title: "OS Basics"
lastUpdated: "2026-02-10"
---

# Operating System Basics

## What is an Operating System?

An **Operating System (OS)** is system software that acts as an intermediary between users and computer hardware. It manages hardware resources and provides services for application programs.

```
+--------------------------------------------------+
|                  USER PROGRAMS                    |
|    (Word Processor, Browser, Games, etc.)        |
+--------------------------------------------------+
                        |
                        v
+--------------------------------------------------+
|              OPERATING SYSTEM                     |
|  +--------------------------------------------+  |
|  |              System Calls                  |  |
|  +--------------------------------------------+  |
|  |    Process    |  Memory   |     I/O       |  |
|  |   Management  | Management|  Management   |  |
|  +--------------------------------------------+  |
|  |           KERNEL (Core)                    |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
                        |
                        v
+--------------------------------------------------+
|                   HARDWARE                        |
|       (CPU, Memory, Disk, Network, etc.)         |
+--------------------------------------------------+
```

## Goals of an Operating System

### 1. Convenience
- Provides user-friendly interface
- Hides hardware complexity
- Offers high-level abstractions

### 2. Efficiency
- Maximizes resource utilization
- Manages CPU, memory, I/O efficiently
- Balances system performance

### 3. Ability to Evolve
- Supports new hardware
- Accommodates new services
- Allows updates and patches

## Functions of an Operating System

```
+-----------------------------------------------------------+
|                  OPERATING SYSTEM FUNCTIONS                |
+-----------------------------------------------------------+
|                                                           |
|  +-------------+  +-------------+  +------------------+   |
|  |  Process    |  |   Memory    |  |    File System   |   |
|  | Management  |  | Management  |  |    Management    |   |
|  +-------------+  +-------------+  +------------------+   |
|                                                           |
|  +-------------+  +-------------+  +------------------+   |
|  |    I/O      |  |  Security   |  |    Networking    |   |
|  | Management  |  |  & Access   |  |    Services      |   |
|  +-------------+  +-------------+  +------------------+   |
|                                                           |
+-----------------------------------------------------------+
```

### 1. Process Management
- Create and terminate processes
- Schedule processes on CPU
- Handle process synchronization
- Manage inter-process communication

### 2. Memory Management
- Allocate and deallocate memory
- Track memory usage
- Implement virtual memory
- Handle memory protection

### 3. File System Management
- Create and delete files
- Organize files in directories
- Map files to storage devices
- Provide file access control

### 4. I/O Management
- Manage device drivers
- Buffer and cache I/O
- Handle device allocation
- Provide uniform device interface

### 5. Security and Protection
- User authentication
- Access control
- Protection from malware
- Audit logging

## Components of an Operating System

### 1. Kernel

The **kernel** is the core of the OS, running in privileged mode with direct hardware access.

```
+----------------------------------+
|           USER MODE              |
|  +----------------------------+  |
|  |    Application Programs    |  |
|  +----------------------------+  |
|  |     System Libraries       |  |
|  +----------------------------+  |
+----------------------------------+
|    System Call Interface         |
+==================================+
|          KERNEL MODE             |
|  +----------------------------+  |
|  |    Process Management      |  |
|  +----------------------------+  |
|  |    Memory Management       |  |
|  +----------------------------+  |
|  |      I/O Subsystem         |  |
|  +----------------------------+  |
|  |     Device Drivers         |  |
|  +----------------------------+  |
|  |    Hardware Abstraction    |  |
|  +----------------------------+  |
+----------------------------------+
```

### 2. Shell

The **shell** is the user interface to the OS.

**Types of Shells:**

| Type | Description | Example |
|------|-------------|---------|
| Command Line | Text-based interface | bash, cmd, PowerShell |
| Graphical | Visual interface | Windows Explorer, GNOME |
| Touch | Mobile interface | iOS, Android |

### 3. System Utilities

Programs that perform system maintenance:
- File management (copy, move, delete)
- Disk utilities (format, defrag)
- System monitoring (task manager)
- Configuration tools

## System Calls

**System calls** are the interface between user programs and the OS kernel.

```
User Program                    Kernel
+----------+                   +------------------+
|          |                   |                  |
| printf() |                   |                  |
|    |     |   System Call     |                  |
|    v     | ----------------> | write()          |
| write()  |                   |    |             |
|          |                   |    v             |
|          |                   | Device Driver    |
|          |                   |    |             |
|          |                   |    v             |
|          |                   | Hardware I/O     |
+----------+                   +------------------+
```

### Categories of System Calls

| Category | Purpose | Examples |
|----------|---------|----------|
| Process Control | Manage processes | fork(), exec(), exit(), wait() |
| File Management | Handle files | open(), read(), write(), close() |
| Device Management | Control devices | ioctl(), read(), write() |
| Information | Get/set system info | getpid(), time(), gettimeofday() |
| Communication | IPC mechanisms | pipe(), shmget(), socket() |
| Protection | Security operations | chmod(), chown(), umask() |

### System Call Execution

```
Step 1: User Program calls library function
        printf("Hello") --> calls write()

Step 2: Library function sets up system call
        - Put system call number in register
        - Put parameters in registers/stack

Step 3: Execute trap instruction (INT/SYSCALL)
        - Switch from user mode to kernel mode

Step 4: Kernel executes system call handler
        - Validate parameters
        - Perform the operation

Step 5: Return to user mode
        - Put return value in register
        - Resume user program
```

## Modes of Operation

### User Mode vs. Kernel Mode

```
+----------------------------------------+
|              USER MODE                  |
|  - Limited instruction set              |
|  - Cannot access hardware directly      |
|  - Memory access restricted             |
|  - Programs run here                    |
+----------------------------------------+
                   |
                   | System Call / Interrupt
                   v
+----------------------------------------+
|             KERNEL MODE                 |
|  - Full instruction set                 |
|  - Direct hardware access               |
|  - Unrestricted memory access           |
|  - OS runs here                         |
+----------------------------------------+
```

### Mode Bit

```
+----------------+
|  CPU Status    |
+----------------+
| Mode Bit: 0/1  |
| 0 = Kernel     |
| 1 = User       |
+----------------+

Mode transitions:
- User to Kernel: System call, interrupt, exception
- Kernel to User: Return from system call/interrupt
```

## Interrupts

**Interrupts** are signals that temporarily halt normal execution to handle events.

### Types of Interrupts

```
+-------------------+------------------------+
|   Interrupt Type  |     Examples           |
+-------------------+------------------------+
| Hardware          | Timer, I/O completion  |
| Software (Trap)   | System calls           |
| Exception         | Division by zero       |
+-------------------+------------------------+
```

### Interrupt Handling Process

```
Normal Execution          Interrupt Occurs
+-------------+          +-------------------+
| Instruction | -------> | Save state (PCB)  |
| Instruction |          +-------------------+
| Instruction |                  |
+-------------+                  v
                         +-------------------+
                         | Identify interrupt|
                         | (Interrupt Vector)|
                         +-------------------+
                                  |
                                  v
                         +-------------------+
                         | Execute ISR       |
                         | (Interrupt Service|
                         |  Routine)         |
                         +-------------------+
                                  |
                                  v
                         +-------------------+
                         | Restore state     |
                         +-------------------+
                                  |
                                  v
                         Resume Normal Execution
```

### Interrupt Vector Table

```
+--------+-----------------------+
| Vector |   Handler Address     |
+--------+-----------------------+
|   0    | Divide Error Handler  |
|   1    | Debug Handler         |
|   8    | Timer Handler         |
|  14    | Page Fault Handler    |
|  32    | System Call Handler   |
|  ...   | ...                   |
+--------+-----------------------+
```

## Booting Process

```
+-------------------------------------------------------------------+
|                        BOOT SEQUENCE                               |
+-------------------------------------------------------------------+

1. Power On
   +--------+
   | POWER  |
   +--------+
       |
       v
2. BIOS/UEFI Execution
   +------------------------+
   | POST (Power-On Self    |
   | Test)                  |
   | - Check hardware       |
   | - Initialize devices   |
   +------------------------+
       |
       v
3. Boot Loader
   +------------------------+
   | Load boot sector       |
   | - Find bootable device |
   | - Load bootloader      |
   | (GRUB, Windows Boot    |
   |  Manager)              |
   +------------------------+
       |
       v
4. Kernel Loading
   +------------------------+
   | Load OS kernel into    |
   | memory                 |
   | Initialize kernel      |
   +------------------------+
       |
       v
5. System Initialization
   +------------------------+
   | Start system processes |
   | Mount file systems     |
   | Start services         |
   | Display login prompt   |
   +------------------------+
```

## Operating System Services

### For Users

```
+------------------------------------------+
|          User-Facing Services             |
+------------------------------------------+
| - User Interface (CLI/GUI)               |
| - Program Execution                      |
| - I/O Operations                         |
| - File System Manipulation               |
| - Communications (Network/IPC)           |
| - Error Detection and Handling           |
+------------------------------------------+
```

### For System

```
+------------------------------------------+
|         System-Level Services             |
+------------------------------------------+
| - Resource Allocation                    |
| - Accounting (Track resource usage)      |
| - Protection and Security                |
| - Logging and Monitoring                 |
+------------------------------------------+
```

## Resource Management

### CPU Management
```
Process Queue     CPU
+-------+        +-----+
| P1    |------->|     |
| P2    |        | CPU |---> Running Process
| P3    |        |     |
+-------+        +-----+

Scheduler decides which process runs next
```

### Memory Management
```
+--------------------+
|    OS Kernel       | Reserved
+--------------------+
|    Process A       |
+--------------------+
|    Process B       |
+--------------------+
|    Free Memory     |
+--------------------+
|    Process C       |
+--------------------+
```

### Device Management
```
Applications
     |
     v
+--------------------+
| Device Independent |
| I/O Software       |
+--------------------+
     |
     v
+--------------------+
| Device Drivers     |
+--------------------+
     |
     v
+--------------------+
| Hardware Devices   |
+--------------------+
```

## Protection and Security

### Protection Rings

```
          +------------------------+
          |                        |
          |      Ring 3 (User)     |
          |  +------------------+  |
          |  |                  |  |
          |  |   Ring 2         |  |
          |  | +--------------+ |  |
          |  | |              | |  |
          |  | |  Ring 1      | |  |
          |  | | +----------+ | |  |
          |  | | |          | | |  |
          |  | | | Ring 0   | | |  |
          |  | | | (Kernel) | | |  |
          |  | | +----------+ | |  |
          |  | +--------------+ |  |
          |  +------------------+  |
          +------------------------+

Ring 0: Kernel (most privileged)
Ring 3: Applications (least privileged)
```

### Access Control

```
+------------------+
| User credentials |
+------------------+
         |
         v
+------------------+     +------------------+
| Authentication   |---->| Authorization    |
| (Who are you?)   |     | (What can you do)|
+------------------+     +------------------+
         |
         v
+------------------+
| Access Granted   |
| or Denied        |
+------------------+
```

## Virtual Machine Concept

```
+------------------------------------------+
|  VM 1        |  VM 2        |  VM 3      |
| +---------+  | +---------+  | +---------+|
| | App     |  | | App     |  | | App     ||
| +---------+  | +---------+  | +---------+|
| | Guest OS|  | | Guest OS|  | | Guest OS||
| +---------+  | +---------+  | +---------+|
+------------------------------------------+
|              HYPERVISOR                   |
|    (Virtual Machine Monitor - VMM)        |
+------------------------------------------+
|              HOST OS (optional)           |
+------------------------------------------+
|              HARDWARE                     |
+------------------------------------------+
```

## Summary

| Component | Function |
|-----------|----------|
| Kernel | Core OS, hardware management |
| Shell | User interface |
| System Calls | User-kernel interface |
| Interrupts | Event handling mechanism |
| Device Drivers | Hardware abstraction |

## Key Takeaways

1. **OS** is the interface between users and hardware
2. **Kernel** is the core, runs in privileged mode
3. **System calls** allow user programs to request OS services
4. **Interrupts** enable the OS to respond to events
5. **Protection mechanisms** ensure system security
6. OS manages **processes, memory, files, and I/O**
7. **Dual-mode operation** separates user and kernel activities
