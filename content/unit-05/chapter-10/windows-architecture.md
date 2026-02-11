---
title: "Windows Architecture"
lastUpdated: "2026-02-10"
---

# Windows Architecture

## Overview of Windows NT Architecture

The **Windows NT architecture** is the foundation of modern Windows operating systems, including Windows 10, Windows 11, and Windows Server.

```
+----------------------------------------------------------+
|              WINDOWS NT ARCHITECTURE                      |
+----------------------------------------------------------+
|                                                          |
|  +--------------------------------------------------+   |
|  |                  USER MODE                        |   |
|  | +----------------------------------------------+ |   |
|  | |           User Applications                  | |   |
|  | |  (Win32, .NET, UWP, Console)                | |   |
|  | +----------------------------------------------+ |   |
|  | +----------------------------------------------+ |   |
|  | |           Environment Subsystems             | |   |
|  | |  (Windows Subsystem, WSL)                   | |   |
|  | +----------------------------------------------+ |   |
|  | +----------------------------------------------+ |   |
|  | |             NTDLL.DLL                        | |   |
|  | |  (Native API, System Call Interface)        | |   |
|  | +----------------------------------------------+ |   |
|  +--------------------------------------------------+   |
|                          |                               |
|              System Call Interface                       |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                 KERNEL MODE                       |   |
|  | +----------------------------------------------+ |   |
|  | |              EXECUTIVE                       | |   |
|  | | +--------+ +--------+ +--------+ +--------+ | |   |
|  | | |Process | |Memory  | |I/O     | |Object  | | |   |
|  | | |Manager | |Manager | |Manager | |Manager | | |   |
|  | | +--------+ +--------+ +--------+ +--------+ | |   |
|  | | +--------+ +--------+ +--------+ +--------+ | |   |
|  | | |Security| |Cache   | |Config  | |PnP     | | |   |
|  | | |Ref Mon | |Manager | |Manager | |Manager | | |   |
|  | | +--------+ +--------+ +--------+ +--------+ | |   |
|  | +----------------------------------------------+ |   |
|  | +----------------------------------------------+ |   |
|  | |           Windows Kernel                     | |   |
|  | |  (Scheduling, Interrupts, Synchronization)  | |   |
|  | +----------------------------------------------+ |   |
|  | +----------------------------------------------+ |   |
|  | |      Hardware Abstraction Layer (HAL)        | |   |
|  | |  (Hardware-specific code isolation)          | |   |
|  | +----------------------------------------------+ |   |
|  +--------------------------------------------------+   |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                   HARDWARE                        |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## User Mode vs Kernel Mode

```
+----------------------------------------------------------+
|              USER MODE VS KERNEL MODE                     |
+----------------------------------------------------------+
|                                                          |
|  USER MODE (Ring 3):                                     |
|  +--------------------------------------------------+   |
|  | - Limited access to hardware                      |   |
|  | - Cannot execute privileged instructions          |   |
|  | - Process isolation enforced                      |   |
|  | - Applications, services, subsystems              |   |
|  | - Crashes isolated to process                     |   |
|  +--------------------------------------------------+   |
|                                                          |
|  KERNEL MODE (Ring 0):                                   |
|  +--------------------------------------------------+   |
|  | - Full access to hardware                         |   |
|  | - Can execute any instruction                     |   |
|  | - Shared address space                            |   |
|  | - Executive, kernel, HAL, drivers                 |   |
|  | - Crash = Blue Screen of Death (BSOD)             |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Mode Transition:                                        |
|  +--------------------------------------------------+   |
|  |    User Mode           |     Kernel Mode          |   |
|  |    Application         |                          |   |
|  |        |               |                          |   |
|  |        | System call   |                          |   |
|  |        | (syscall/int) |                          |   |
|  |        +-------------->|     Kernel service       |   |
|  |                        |         |                |   |
|  |        +<--------------+         |                |   |
|  |        | Return        |         v                |   |
|  |        v               |     Hardware access      |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Windows Kernel Components

### Hardware Abstraction Layer (HAL)

```
+----------------------------------------------------------+
|         HARDWARE ABSTRACTION LAYER (HAL)                  |
+----------------------------------------------------------+
|                                                          |
|  HAL isolates kernel from hardware-specific details      |
|                                                          |
|  +--------------------------------------------------+   |
|  |                    KERNEL                         |   |
|  |  (Hardware-independent code)                      |   |
|  +--------------------------------------------------+   |
|                          |                               |
|              Standardized HAL interface                  |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                     HAL                           |   |
|  |  +--------------------------------------------+  |   |
|  |  | - Interrupt handling                        |  |   |
|  |  | - DMA operations                            |  |   |
|  |  | - Timer management                          |  |   |
|  |  | - Processor communication (SMP)             |  |   |
|  |  | - Bus I/O operations                        |  |   |
|  |  +--------------------------------------------+  |   |
|  +--------------------------------------------------+   |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                   HARDWARE                        |   |
|  |  (Different for each platform)                    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Location: hal.dll (C:\Windows\System32\hal.dll)         |
|                                                          |
+----------------------------------------------------------+
```

### Windows Kernel

```
+----------------------------------------------------------+
|                   WINDOWS KERNEL                          |
+----------------------------------------------------------+
|                                                          |
|  Core kernel (ntoskrnl.exe) responsibilities:            |
|                                                          |
|  +--------------------------------------------------+   |
|  | Thread Scheduling                                 |   |
|  | - Priority-based preemptive scheduling            |   |
|  | - 32 priority levels (0-31)                       |   |
|  | - Real-time: 16-31, Variable: 1-15, Idle: 0       |   |
|  +--------------------------------------------------+   |
|                                                          |
|  +--------------------------------------------------+   |
|  | Interrupt and Exception Handling                  |   |
|  | - Interrupt Request Levels (IRQL)                 |   |
|  | - Exception dispatching                           |   |
|  | - Deferred Procedure Calls (DPC)                  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  +--------------------------------------------------+   |
|  | Synchronization                                   |   |
|  | - Spinlocks                                       |   |
|  | - Mutexes, semaphores                             |   |
|  | - Events                                          |   |
|  +--------------------------------------------------+   |
|                                                          |
|  +--------------------------------------------------+   |
|  | Trap Handling                                     |   |
|  | - System calls                                    |   |
|  | - Exceptions                                      |   |
|  | - Interrupts                                      |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### Executive Components

```
+----------------------------------------------------------+
|               EXECUTIVE COMPONENTS                        |
+----------------------------------------------------------+
|                                                          |
|  1. PROCESS MANAGER                                      |
|     - Process and thread creation/termination            |
|     - Job objects                                        |
|                                                          |
|  2. MEMORY MANAGER                                       |
|     - Virtual memory                                     |
|     - Paging                                             |
|     - Memory-mapped files                                |
|     - Copy-on-write                                      |
|                                                          |
|  3. I/O MANAGER                                          |
|     - Device driver framework                            |
|     - I/O request packets (IRPs)                         |
|     - Asynchronous I/O                                   |
|                                                          |
|  4. OBJECT MANAGER                                       |
|     - Manages kernel objects                             |
|     - Handles, naming, security                          |
|                                                          |
|  5. SECURITY REFERENCE MONITOR (SRM)                     |
|     - Access control enforcement                         |
|     - Security auditing                                  |
|     - Privilege management                               |
|                                                          |
|  6. CACHE MANAGER                                        |
|     - File system caching                                |
|     - Read-ahead, write-behind                           |
|                                                          |
|  7. CONFIGURATION MANAGER                                |
|     - Registry management                                |
|                                                          |
|  8. PLUG AND PLAY (PnP) MANAGER                          |
|     - Device enumeration                                 |
|     - Driver loading                                     |
|     - Resource allocation                                |
|                                                          |
+----------------------------------------------------------+
```

## Windows Subsystems

```
+----------------------------------------------------------+
|                 WINDOWS SUBSYSTEMS                        |
+----------------------------------------------------------+
|                                                          |
|  Environment Subsystems provide different APIs:          |
|                                                          |
|  1. WINDOWS SUBSYSTEM (Win32/Win64)                      |
|     +------------------------------------------------+  |
|     | - Primary Windows API                           |  |
|     | - csrss.exe (Client/Server Runtime)             |  |
|     | - kernel32.dll, user32.dll, gdi32.dll           |  |
|     | - GUI support                                   |  |
|     +------------------------------------------------+  |
|                                                          |
|  2. WINDOWS SUBSYSTEM FOR LINUX (WSL)                    |
|     +------------------------------------------------+  |
|     | WSL 1:                                          |  |
|     | - Linux syscall translation                     |  |
|     | - No actual Linux kernel                        |  |
|     |                                                 |  |
|     | WSL 2:                                          |  |
|     | - Lightweight VM with real Linux kernel         |  |
|     | - Better compatibility                          |  |
|     +------------------------------------------------+  |
|                                                          |
|  API Layers:                                             |
|  +--------------------------------------------------+   |
|  | Application                                       |   |
|  +--------------------------------------------------+   |
|  | Win32 API (kernel32.dll, etc.)                    |   |
|  +--------------------------------------------------+   |
|  | NTDLL.DLL (Native API)                            |   |
|  +--------------------------------------------------+   |
|  | System Call Interface                             |   |
|  +--------------------------------------------------+   |
|  | Kernel (ntoskrnl.exe)                             |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Windows Object Model

```
+----------------------------------------------------------+
|                WINDOWS OBJECT MODEL                       |
+----------------------------------------------------------+
|                                                          |
|  Everything in Windows kernel is an object               |
|                                                          |
|  Common Object Types:                                    |
|  +--------------------------------------------------+   |
|  | Process      | Running program                    |   |
|  | Thread       | Execution unit                     |   |
|  | File         | Open file                          |   |
|  | Event        | Synchronization                    |   |
|  | Mutex        | Mutual exclusion                   |   |
|  | Semaphore    | Counting synchronization           |   |
|  | Section      | Shared memory                      |   |
|  | Key          | Registry key                       |   |
|  | Token        | Security context                   |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Object Structure:                                       |
|  +--------------------------------------------------+   |
|  | +--------------------------------------------+    |   |
|  | |           OBJECT HEADER                    |    |   |
|  | | - Name (optional)                          |    |   |
|  | | - Object directory                         |    |   |
|  | | - Security descriptor                      |    |   |
|  | | - Handle count                             |    |   |
|  | | - Reference count                          |    |   |
|  | | - Object type                              |    |   |
|  | +--------------------------------------------+    |   |
|  | |           OBJECT BODY                      |    |   |
|  | | (Type-specific data)                       |    |   |
|  | +--------------------------------------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Object Namespace:                                       |
|  \                                                       |
|  +-- BaseNamedObjects (User objects)                     |
|  +-- Device (Device objects)                             |
|  +-- Driver (Driver objects)                             |
|  +-- GLOBAL?? (DOS device names)                         |
|  +-- Sessions (Per-session objects)                      |
|                                                          |
+----------------------------------------------------------+
```

## System Processes

```
+----------------------------------------------------------+
|                  SYSTEM PROCESSES                         |
+----------------------------------------------------------+
|                                                          |
|  Critical Windows Processes:                             |
|                                                          |
|  +--------------------------------------------------+   |
|  | Process          | Description                    |   |
|  +--------------------------------------------------+   |
|  | System (PID 4)   | Kernel threads container       |   |
|  | smss.exe         | Session Manager                |   |
|  | csrss.exe        | Client/Server Runtime          |   |
|  | wininit.exe      | Windows Initialization         |   |
|  | services.exe     | Service Control Manager        |   |
|  | lsass.exe        | Local Security Authority       |   |
|  | winlogon.exe     | Windows Logon                  |   |
|  | explorer.exe     | Windows Shell                  |   |
|  | svchost.exe      | Service Host (multiple)        |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Boot Process:                                           |
|  +--------------------------------------------------+   |
|  | 1. BIOS/UEFI -> bootmgr                          |   |
|  | 2. winload.exe (boot loader)                      |   |
|  | 3. ntoskrnl.exe (kernel)                          |   |
|  | 4. smss.exe (Session Manager)                     |   |
|  | 5. csrss.exe, wininit.exe                         |   |
|  | 6. services.exe, lsass.exe                        |   |
|  | 7. winlogon.exe                                   |   |
|  | 8. explorer.exe (after login)                     |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Interrupt Request Levels (IRQL)

```
+----------------------------------------------------------+
|           INTERRUPT REQUEST LEVELS (IRQL)                 |
+----------------------------------------------------------+
|                                                          |
|  Windows prioritizes interrupt handling using IRQL       |
|                                                          |
|  IRQL Levels (x64):                                      |
|  +--------------------------------------------------+   |
|  | Level | Name           | Description              |   |
|  +--------------------------------------------------+   |
|  |  15   | HIGH_LEVEL     | Machine check, NMI       |   |
|  |  14   | POWER_LEVEL    | Power failure            |   |
|  |  13   | IPI_LEVEL      | Interprocessor interrupt |   |
|  |  12   | CLOCK_LEVEL    | Clock interrupt          |   |
|  | 3-11  | DIRQL          | Device interrupts        |   |
|  |   2   | DISPATCH_LEVEL | Scheduler, DPCs          |   |
|  |   1   | APC_LEVEL      | APCs                     |   |
|  |   0   | PASSIVE_LEVEL  | Normal thread execution  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Rules:                                                  |
|  - Higher IRQL interrupts lower IRQL code                |
|  - Code running at DISPATCH or higher cannot page fault  |
|  - Most driver code runs at PASSIVE or DISPATCH          |
|                                                          |
+----------------------------------------------------------+
```

## Windows Memory Architecture

```
+----------------------------------------------------------+
|            WINDOWS MEMORY ARCHITECTURE                    |
+----------------------------------------------------------+
|                                                          |
|  Virtual Address Space (64-bit):                         |
|                                                          |
|  +--------------------------------------------------+   |
|  | 0xFFFFFFFF'FFFFFFFF                               |   |
|  |   +----------------------------------------+     |   |
|  |   |        Kernel Space                    |     |   |
|  |   | - Executive                            |     |   |
|  |   | - Kernel                               |     |   |
|  |   | - HAL                                  |     |   |
|  |   | - Drivers                              |     |   |
|  |   | - Non-paged pool                       |     |   |
|  |   | - Paged pool                           |     |   |
|  |   | - System cache                         |     |   |
|  |   +----------------------------------------+     |   |
|  | 0xFFFF8000'00000000                               |   |
|  |   +----------------------------------------+     |   |
|  |   |    Non-canonical (invalid)             |     |   |
|  |   +----------------------------------------+     |   |
|  | 0x00007FFF'FFFFFFFF                               |   |
|  |   +----------------------------------------+     |   |
|  |   |        User Space                      |     |   |
|  |   | - Application code                     |     |   |
|  |   | - DLLs                                 |     |   |
|  |   | - Thread stacks                        |     |   |
|  |   | - Heaps                                |     |   |
|  |   +----------------------------------------+     |   |
|  | 0x00000000'00000000                               |   |
|  +--------------------------------------------------+   |
|                                                          |
|  User space: ~128 TB                                     |
|  Kernel space: ~128 TB                                   |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **HAL:** Abstracts hardware details from kernel
2. **Executive:** Contains managers (Process, Memory, I/O, Object)
3. **User Mode:** Ring 3, limited access, application code
4. **Kernel Mode:** Ring 0, full access, OS code
5. **IRQL:** Interrupt priority levels (0-15)
6. **csrss.exe:** Critical subsystem process
7. **ntoskrnl.exe:** Kernel and Executive

**Common Questions:**
- Explain Windows architecture layers
- What is the role of HAL?
- Difference between User Mode and Kernel Mode
- What are Executive components?

## Summary

```
+----------------------------------------------------------+
|            WINDOWS ARCHITECTURE SUMMARY                   |
+----------------------------------------------------------+
|                                                          |
|  LAYERS:                                                 |
|  - User Mode: Applications, subsystems, NTDLL            |
|  - Kernel Mode: Executive, kernel, HAL, drivers          |
|                                                          |
|  EXECUTIVE COMPONENTS:                                   |
|  - Process Manager                                       |
|  - Memory Manager                                        |
|  - I/O Manager                                           |
|  - Object Manager                                        |
|  - Security Reference Monitor                            |
|  - Cache Manager                                         |
|  - Configuration Manager                                 |
|  - PnP Manager                                           |
|                                                          |
|  KEY CONCEPTS:                                           |
|  - HAL: Hardware abstraction                             |
|  - Objects: Everything is an object                      |
|  - IRQL: Interrupt priority levels                       |
|  - Subsystems: Win32, WSL                                |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Windows NT** is modular, layered architecture
2. **User Mode** (Ring 3) and **Kernel Mode** (Ring 0) separation
3. **HAL** isolates kernel from hardware specifics
4. **Executive** provides high-level kernel services
5. **Object Manager** treats everything as objects
6. **IRQL** determines interrupt handling priority
7. **csrss.exe** and other system processes are critical
8. 64-bit Windows provides ~128 TB each for user/kernel space
