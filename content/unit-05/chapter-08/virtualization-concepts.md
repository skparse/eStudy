---
title: "Virtualization Concepts"
lastUpdated: "2026-02-10"
---

# Virtualization Concepts

## What is Virtualization?

**Virtualization** is the creation of virtual (rather than actual) versions of hardware, operating systems, storage devices, or network resources.

```
+----------------------------------------------------------+
|                    VIRTUALIZATION                         |
+----------------------------------------------------------+
|                                                          |
|  Physical System:           Virtual System:              |
|  +------------------+       +------------------+         |
|  | Application      |       | VM1 | VM2 | VM3 |         |
|  +------------------+       +-----+-----+-----+         |
|  | Operating System |       | OS1 | OS2 | OS3 |         |
|  +------------------+       +-----+-----+-----+         |
|  | Hardware         |       |   Hypervisor    |         |
|  +------------------+       +------------------+         |
|                             |    Hardware     |         |
|  1 OS per machine           +------------------+         |
|                             Multiple OS per machine      |
|                                                          |
+----------------------------------------------------------+
```

## Key Virtualization Concepts

### Host and Guest

```
+----------------------------------------------------------+
|                   HOST AND GUEST                          |
+----------------------------------------------------------+
|                                                          |
|  HOST: The physical machine/OS running virtualization    |
|  GUEST: The virtual machine running on the host          |
|                                                          |
|        +------------------------+                        |
|        |   GUEST VM             |                        |
|        | +--------------------+ |                        |
|        | | Guest Application  | |                        |
|        | +--------------------+ |                        |
|        | | Guest OS (Windows) | |                        |
|        | +--------------------+ |                        |
|        +------------------------+                        |
|                    |                                     |
|        +------------------------+                        |
|        |      HYPERVISOR        |                        |
|        +------------------------+                        |
|                    |                                     |
|        +------------------------+                        |
|        |   HOST OS (Linux)      |  <-- May not exist     |
|        +------------------------+       in Type 1       |
|                    |                                     |
|        +------------------------+                        |
|        |   HOST HARDWARE        |                        |
|        +------------------------+                        |
|                                                          |
+----------------------------------------------------------+
```

### Virtual Machine Monitor (VMM) / Hypervisor

```
+----------------------------------------------------------+
|         VIRTUAL MACHINE MONITOR (HYPERVISOR)              |
+----------------------------------------------------------+
|                                                          |
|  The hypervisor manages virtual machines by:             |
|                                                          |
|  1. RESOURCE ALLOCATION                                  |
|     - Allocates CPU, memory, storage to VMs              |
|     - Schedules VM execution                             |
|                                                          |
|  2. ISOLATION                                            |
|     - Separates VMs from each other                      |
|     - Protects host from guests                          |
|                                                          |
|  3. EMULATION                                            |
|     - Presents virtual hardware to guests                |
|     - Traps and emulates privileged operations           |
|                                                          |
|  +--------+  +--------+  +--------+                      |
|  |  VM1   |  |  VM2   |  |  VM3   |                      |
|  +--------+  +--------+  +--------+                      |
|       |           |           |                          |
|       +-----+-----+-----+-----+                          |
|             |           |                                |
|        +--------------------+                            |
|        |    HYPERVISOR      |                            |
|        +--------------------+                            |
|        | - CPU scheduler    |                            |
|        | - Memory manager   |                            |
|        | - I/O handler      |                            |
|        +--------------------+                            |
|                                                          |
+----------------------------------------------------------+
```

## Benefits of Virtualization

```
+----------------------------------------------------------+
|              BENEFITS OF VIRTUALIZATION                   |
+----------------------------------------------------------+
|                                                          |
|  1. SERVER CONSOLIDATION                                 |
|     Before:              After:                          |
|     +---+ +---+ +---+    +------------------+            |
|     |S1 | |S2 | |S3 |    |  VM1  VM2  VM3   |            |
|     +---+ +---+ +---+    +------------------+            |
|     3 physical servers   1 physical server               |
|     ~10% utilization     ~70% utilization                |
|                                                          |
|  2. ISOLATION                                            |
|     +--------+  +--------+                               |
|     |  VM1   |  |  VM2   |  VMs are isolated             |
|     | (App A)|  | (App B)|  Crash in VM1 doesn't         |
|     +--------+  +--------+  affect VM2                   |
|                                                          |
|  3. HARDWARE INDEPENDENCE                                |
|     VM can run on any compatible hypervisor              |
|     Easy migration between physical hosts                |
|                                                          |
|  4. EASY BACKUP/RECOVERY                                 |
|     - Snapshot entire VM state                           |
|     - Quick restore to known good state                  |
|     - Easy disaster recovery                             |
|                                                          |
|  5. DEVELOPMENT/TESTING                                  |
|     - Create test environments quickly                   |
|     - Test on multiple OS versions                       |
|     - Easy cleanup and reset                             |
|                                                          |
+----------------------------------------------------------+
```

## Virtualization Properties

### Popek and Goldberg Requirements

```
+----------------------------------------------------------+
|         POPEK AND GOLDBERG REQUIREMENTS                   |
+----------------------------------------------------------+
|                                                          |
|  For efficient virtualization, a hypervisor must have:   |
|                                                          |
|  1. EQUIVALENCE (Fidelity)                               |
|     Programs run identically in VM as on real hardware   |
|     +-------+        +-------+                           |
|     | Prog  |  ===   | Prog  |                           |
|     | (Real)|        | (VM)  |                           |
|     +-------+        +-------+                           |
|     Same behavior in both environments                   |
|                                                          |
|  2. RESOURCE CONTROL                                     |
|     VMM has complete control of virtualized resources    |
|     Guest cannot access resources not allocated          |
|     +--------+                                           |
|     |  VM    | Cannot bypass VMM to access               |
|     +--------+ hardware directly                         |
|         X                                                |
|         |                                                |
|     +--------+                                           |
|     |  VMM   | Controls all access                       |
|     +--------+                                           |
|                                                          |
|  3. EFFICIENCY                                           |
|     Majority of guest instructions execute directly      |
|     on hardware without VMM intervention                 |
|                                                          |
|     Privileged       Non-privileged                      |
|     Instructions     Instructions                        |
|        |                  |                              |
|        v                  v                              |
|     +------+          +----------+                       |
|     | VMM  |          | Direct   |                       |
|     | Trap |          | Execute  |                       |
|     +------+          +----------+                       |
|     (Slow)            (Fast - no overhead)               |
|                                                          |
+----------------------------------------------------------+
```

### Instruction Classification

```
+----------------------------------------------------------+
|              INSTRUCTION CLASSIFICATION                   |
+----------------------------------------------------------+
|                                                          |
|  PRIVILEGED INSTRUCTIONS:                                |
|  - Can only execute in kernel mode                       |
|  - Trap if executed in user mode                         |
|  - Examples: I/O, page table manipulation               |
|                                                          |
|  SENSITIVE INSTRUCTIONS:                                 |
|  - Affect machine configuration or                       |
|  - Depend on configuration                               |
|                                                          |
|  For ideal virtualization:                               |
|  SENSITIVE INSTRUCTIONS subset of PRIVILEGED             |
|                                                          |
|         +---------------------------+                    |
|         |     ALL INSTRUCTIONS      |                    |
|         |                           |                    |
|         |  +-------------------+    |                    |
|         |  | PRIVILEGED        |    |                    |
|         |  |                   |    |                    |
|         |  | +-------------+   |    |                    |
|         |  | | SENSITIVE   |   |    |  IDEAL             |
|         |  | +-------------+   |    |                    |
|         |  +-------------------+    |                    |
|         +---------------------------+                    |
|                                                          |
|  x86 Problem: Some sensitive instructions NOT privileged |
|  Solution: Binary translation or hardware virtualization |
|                                                          |
+----------------------------------------------------------+
```

## Virtualization Layers

```
+----------------------------------------------------------+
|               VIRTUALIZATION LAYERS                       |
+----------------------------------------------------------+
|                                                          |
|  Level 1: ISA Level (Instruction Set Architecture)       |
|  +------------------------+                              |
|  | Emulates different CPU |                              |
|  | architecture entirely  |                              |
|  | Example: QEMU (ARM on x86)                           |
|  +------------------------+                              |
|                                                          |
|  Level 2: Hardware Abstraction Layer                     |
|  +------------------------+                              |
|  | Virtualizes hardware   |                              |
|  | Same ISA              |                              |
|  | Example: VMware ESXi   |                              |
|  +------------------------+                              |
|                                                          |
|  Level 3: OS Level                                       |
|  +------------------------+                              |
|  | Virtualizes OS kernel  |                              |
|  | Containers             |                              |
|  | Example: Docker, LXC   |                              |
|  +------------------------+                              |
|                                                          |
|  Level 4: Library/Runtime Level                          |
|  +------------------------+                              |
|  | Virtualizes libraries  |                              |
|  | ABI compatibility      |                              |
|  | Example: Wine, WSL1    |                              |
|  +------------------------+                              |
|                                                          |
|  Level 5: Application Level                              |
|  +------------------------+                              |
|  | Virtual machine for    |                              |
|  | applications           |                              |
|  | Example: JVM, .NET CLR |                              |
|  +------------------------+                              |
|                                                          |
+----------------------------------------------------------+
```

## CPU Virtualization

```
+----------------------------------------------------------+
|                  CPU VIRTUALIZATION                       |
+----------------------------------------------------------+
|                                                          |
|  Challenge: Guest OS expects to run in privileged mode   |
|  but VMM needs to maintain control                       |
|                                                          |
|  Without Virtualization:     With Virtualization:        |
|  +------------------+        +------------------+        |
|  | User Mode        |        | User Mode        |        |
|  | (Ring 3)         |        | (Ring 3)         | Guest  |
|  +------------------+        +------------------+ User   |
|  | Kernel Mode      |        | Ring 1 or 3      | Guest  |
|  | (Ring 0)         |        | (Deprivileged)   | Kernel |
|  +------------------+        +------------------+        |
|                              | Ring 0           | VMM    |
|                              +------------------+        |
|                                                          |
|  Techniques:                                             |
|  1. Trap-and-Emulate (Classic)                           |
|  2. Binary Translation                                   |
|  3. Paravirtualization                                   |
|  4. Hardware-Assisted (VT-x, AMD-V)                      |
|                                                          |
+----------------------------------------------------------+
```

## Memory Virtualization

```
+----------------------------------------------------------+
|                 MEMORY VIRTUALIZATION                     |
+----------------------------------------------------------+
|                                                          |
|  Three levels of memory addresses:                       |
|                                                          |
|  Guest Virtual    Guest Physical    Host Physical        |
|  Address          Address           Address              |
|     |                 |                 |                |
|     v                 v                 v                |
|  +------+          +------+          +------+            |
|  | GVA  | -------> | GPA  | -------> | HPA  |            |
|  +------+  Guest   +------+  VMM     +------+            |
|            Page             Page                         |
|            Table            Table                        |
|                                                          |
|  Techniques:                                             |
|                                                          |
|  1. SHADOW PAGE TABLES:                                  |
|     VMM maintains shadow of guest page tables            |
|     Direct GVA -> HPA mapping                            |
|     Intercepts guest page table modifications            |
|                                                          |
|  2. HARDWARE-ASSISTED (EPT/NPT):                         |
|     Extended Page Tables (Intel)                         |
|     Nested Page Tables (AMD)                             |
|     Hardware handles two-level translation               |
|                                                          |
+----------------------------------------------------------+
```

## I/O Virtualization

```
+----------------------------------------------------------+
|                   I/O VIRTUALIZATION                      |
+----------------------------------------------------------+
|                                                          |
|  Methods:                                                |
|                                                          |
|  1. EMULATION:                                           |
|     +--------+                                           |
|     | Guest  |                                           |
|     | Driver | --> VMM emulates complete device          |
|     +--------+     Slow but compatible                   |
|                                                          |
|  2. PARAVIRTUALIZATION:                                  |
|     +--------+                                           |
|     | PV     |                                           |
|     | Driver | --> Optimized VMM interface               |
|     +--------+     Fast but requires modified driver     |
|                    Example: virtio                       |
|                                                          |
|  3. DIRECT ASSIGNMENT (Passthrough):                     |
|     +--------+                                           |
|     | Guest  |                                           |
|     | Driver | --> Direct hardware access                |
|     +--------+     Native performance                    |
|                    Device dedicated to one VM            |
|                                                          |
|  4. SR-IOV (Single Root I/O Virtualization):             |
|     Hardware creates virtual functions                   |
|     Multiple VMs share physical device                   |
|     Near-native performance                              |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **Hypervisor/VMM:** Software that creates and manages virtual machines
2. **Host:** Physical machine; **Guest:** Virtual machine
3. **Popek-Goldberg:** Equivalence, Resource Control, Efficiency
4. **Sensitive instructions** should be subset of privileged
5. **Shadow page tables:** VMM maintains mapping for memory virtualization

**Common Questions:**
- Define virtualization and its benefits
- Explain Popek-Goldberg requirements
- What is a hypervisor?
- How does CPU virtualization work?

## Summary

```
+----------------------------------------------------------+
|            VIRTUALIZATION CONCEPTS SUMMARY                |
+----------------------------------------------------------+
|                                                          |
|  VIRTUALIZATION: Creating virtual versions of            |
|  hardware/OS/storage to run multiple systems on          |
|  single physical machine                                 |
|                                                          |
|  BENEFITS:                                               |
|  - Server consolidation                                  |
|  - Isolation between VMs                                 |
|  - Easy backup/recovery (snapshots)                      |
|  - Hardware independence                                 |
|                                                          |
|  HYPERVISOR:                                             |
|  - Manages virtual machines                              |
|  - Allocates resources                                   |
|  - Provides isolation                                    |
|                                                          |
|  REQUIREMENTS (Popek-Goldberg):                          |
|  - Equivalence (same behavior)                           |
|  - Resource control (VMM controls all)                   |
|  - Efficiency (direct execution where possible)          |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Virtualization** allows multiple OS to run on single hardware
2. **Hypervisor/VMM** manages virtual machines and resources
3. **Host** is physical machine; **Guest** is virtual machine
4. **Popek-Goldberg requirements** define efficient virtualization
5. **CPU virtualization** uses deprivileging, trap-and-emulate
6. **Memory virtualization** uses shadow page tables or EPT/NPT
7. **I/O virtualization** can use emulation, PV, or passthrough
8. **Benefits** include consolidation, isolation, and flexibility
