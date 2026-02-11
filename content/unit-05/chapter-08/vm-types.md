---
title: "Types of Virtual Machines"
lastUpdated: "2026-02-10"
---

# Types of Virtual Machines

## Hypervisor Types

Virtual machines are created and managed by hypervisors, which are classified into two main types.

### Type 1 Hypervisor (Bare-Metal)

```
+----------------------------------------------------------+
|              TYPE 1 HYPERVISOR (BARE-METAL)               |
+----------------------------------------------------------+
|                                                          |
|  +----------+  +----------+  +----------+                |
|  |   VM 1   |  |   VM 2   |  |   VM 3   |                |
|  | +------+ |  | +------+ |  | +------+ |                |
|  | | Apps | |  | | Apps | |  | | Apps | |                |
|  | +------+ |  | +------+ |  | +------+ |                |
|  | | Guest| |  | | Guest| |  | | Guest| |                |
|  | |  OS  | |  | |  OS  | |  | |  OS  | |                |
|  | +------+ |  | +------+ |  | +------+ |                |
|  +----------+  +----------+  +----------+                |
|        |            |            |                       |
|  +------------------------------------------+            |
|  |         TYPE 1 HYPERVISOR                |            |
|  |   (Runs directly on hardware)            |            |
|  +------------------------------------------+            |
|        |                                                 |
|  +------------------------------------------+            |
|  |            HARDWARE                       |            |
|  +------------------------------------------+            |
|                                                          |
|  Examples: VMware ESXi, Microsoft Hyper-V,               |
|            Xen, KVM (hybrid)                             |
|                                                          |
+----------------------------------------------------------+
```

**Characteristics:**
- Runs directly on physical hardware
- No host operating system
- Better performance
- Higher security
- Used in enterprise data centers

### Type 2 Hypervisor (Hosted)

```
+----------------------------------------------------------+
|               TYPE 2 HYPERVISOR (HOSTED)                  |
+----------------------------------------------------------+
|                                                          |
|  +----------+  +----------+                              |
|  |   VM 1   |  |   VM 2   |                              |
|  | +------+ |  | +------+ |                              |
|  | | Apps | |  | | Apps | |                              |
|  | +------+ |  | +------+ |                              |
|  | | Guest| |  | | Guest| |                              |
|  | |  OS  | |  | |  OS  | |                              |
|  | +------+ |  | +------+ |                              |
|  +----------+  +----------+                              |
|        |            |                                    |
|  +------------------------------------------+            |
|  |         TYPE 2 HYPERVISOR                |            |
|  |   (Runs as application on host OS)       |            |
|  +------------------------------------------+            |
|        |                                                 |
|  +------------------------------------------+            |
|  |         HOST OPERATING SYSTEM            |            |
|  |   (Windows, macOS, Linux)                |            |
|  +------------------------------------------+            |
|        |                                                 |
|  +------------------------------------------+            |
|  |            HARDWARE                       |            |
|  +------------------------------------------+            |
|                                                          |
|  Examples: VMware Workstation, Oracle VirtualBox,        |
|            Parallels Desktop, QEMU                       |
|                                                          |
+----------------------------------------------------------+
```

**Characteristics:**
- Runs on top of host operating system
- Easier to install and use
- Lower performance (additional layer)
- Used for development, testing, personal use

### Type 1 vs Type 2 Comparison

| Feature | Type 1 (Bare-Metal) | Type 2 (Hosted) |
|---------|--------------------|--------------------|
| Runs on | Hardware directly | Host OS |
| Performance | Better | Lower |
| Security | Higher | Lower |
| Management | Complex | Easier |
| Use case | Enterprise/Server | Desktop/Development |
| Examples | ESXi, Hyper-V, Xen | VirtualBox, VMware Workstation |

## Virtualization Techniques

### 1. Full Virtualization

```
+----------------------------------------------------------+
|                  FULL VIRTUALIZATION                      |
+----------------------------------------------------------+
|                                                          |
|  Guest OS is unmodified - runs as-is                     |
|                                                          |
|  +------------------+                                    |
|  | Unmodified Guest |  <-- No changes to guest OS        |
|  | Operating System |                                    |
|  +------------------+                                    |
|           |                                              |
|           | Privileged instructions                      |
|           v                                              |
|  +------------------+                                    |
|  |    Hypervisor    |  <-- Traps and emulates            |
|  | (Binary Translation or Hardware-Assisted)             |
|  +------------------+                                    |
|                                                          |
|  Techniques:                                             |
|  1. Binary Translation (Software)                        |
|  2. Hardware-Assisted (Intel VT-x, AMD-V)                |
|                                                          |
+----------------------------------------------------------+
```

**Binary Translation:**
```
+----------------------------------------------------------+
|                BINARY TRANSLATION                         |
+----------------------------------------------------------+
|                                                          |
|  Guest Code:                   Translated Code:          |
|  +----------------+            +----------------+         |
|  | mov cr3, eax   | -------->  | call vmm_cr3  |         |
|  | (privileged)   | Translate  | handler       |         |
|  +----------------+            +----------------+         |
|                                                          |
|  How it works:                                           |
|  1. Scan guest code for sensitive instructions           |
|  2. Replace with calls to VMM handlers                   |
|  3. Cache translated blocks                              |
|  4. Execute translated code                              |
|                                                          |
|  Pros: No guest modification, no hardware support needed |
|  Cons: Translation overhead                              |
|                                                          |
+----------------------------------------------------------+
```

**Hardware-Assisted Virtualization:**
```
+----------------------------------------------------------+
|           HARDWARE-ASSISTED VIRTUALIZATION                |
+----------------------------------------------------------+
|                                                          |
|  CPU provides virtualization support:                    |
|  - Intel VT-x (Vanderpool)                               |
|  - AMD-V (Pacifica/SVM)                                  |
|                                                          |
|  New CPU modes:                                          |
|  +------------------+                                    |
|  | VMX Root Mode    |  <-- Hypervisor runs here          |
|  | (Ring 0)         |                                    |
|  +------------------+                                    |
|  | VMX Non-Root     |  <-- Guest runs here               |
|  | (Ring 0-3)       |      Full privilege within VM      |
|  +------------------+                                    |
|                                                          |
|  VM Entry: Transition from root to non-root              |
|  VM Exit:  Transition from non-root to root              |
|            (on sensitive operations)                     |
|                                                          |
|  Benefits:                                               |
|  - Unmodified guest OS                                   |
|  - Native execution speed                                |
|  - Simpler hypervisor                                    |
|                                                          |
+----------------------------------------------------------+
```

### 2. Paravirtualization

```
+----------------------------------------------------------+
|                  PARAVIRTUALIZATION                       |
+----------------------------------------------------------+
|                                                          |
|  Guest OS is modified to be aware of virtualization      |
|                                                          |
|  +------------------+                                    |
|  | Modified Guest   |  <-- Hypercalls instead of         |
|  | Operating System |      privileged instructions       |
|  +------------------+                                    |
|           |                                              |
|           | Hypercalls (like system calls)               |
|           v                                              |
|  +------------------+                                    |
|  |    Hypervisor    |  <-- Provides hypercall interface  |
|  +------------------+                                    |
|                                                          |
|  Example: Xen with Linux (dom0/domU)                     |
|                                                          |
+----------------------------------------------------------+
```

**Hypercall vs System Call:**
```
Normal System Call:              Hypercall:
+----------+                     +----------+
|   App    |                     | Guest OS |
+----------+                     +----------+
     | syscall                        | hypercall
     v                                v
+----------+                     +----------+
|    OS    |                     |   VMM    |
+----------+                     +----------+
     |                                |
     v                                v
+----------+                     +----------+
| Hardware |                     | Hardware |
+----------+                     +----------+
```

**Paravirtualization Characteristics:**
- Requires guest OS modification
- No binary translation needed
- Near-native performance
- Linux supports paravirtualization (PV ops)

### 3. OS-Level Virtualization (Containers)

```
+----------------------------------------------------------+
|            OS-LEVEL VIRTUALIZATION                        |
+----------------------------------------------------------+
|                                                          |
|  +----------+ +----------+ +----------+                  |
|  |Container1| |Container2| |Container3|                  |
|  | +------+ | | +------+ | | +------+ |                  |
|  | | App  | | | | App  | | | | App  | |                  |
|  | +------+ | | +------+ | | +------+ |                  |
|  | | Libs | | | | Libs | | | | Libs | |                  |
|  | +------+ | | +------+ | | +------+ |                  |
|  +----------+ +----------+ +----------+                  |
|        |           |            |                        |
|  +------------------------------------------+            |
|  |     Shared Operating System Kernel       |            |
|  +------------------------------------------+            |
|        |                                                 |
|  +------------------------------------------+            |
|  |            HARDWARE                       |            |
|  +------------------------------------------+            |
|                                                          |
|  Examples: Docker, LXC, Podman                           |
|                                                          |
|  Features:                                               |
|  - Share host kernel                                     |
|  - Very lightweight                                      |
|  - Fast startup                                          |
|  - Same OS type only                                     |
|                                                          |
+----------------------------------------------------------+
```

### Comparison of Virtualization Types

| Feature | Full Virtualization | Paravirtualization | Containers |
|---------|--------------------|--------------------|------------|
| Guest OS | Unmodified | Modified | Same as host |
| Performance | Good | Better | Best |
| Isolation | Strong | Strong | Weaker |
| Hardware support | Optional/Required | Not needed | Not needed |
| Overhead | Higher | Medium | Low |
| Use case | Any OS | Supported OS | Same OS apps |

## VM Architecture Comparison

```
+----------------------------------------------------------+
|             VIRTUALIZATION ARCHITECTURE                   |
+----------------------------------------------------------+
|                                                          |
|  FULL VIRTUALIZATION:                                    |
|  +------+------+------+                                  |
|  | VM1  | VM2  | VM3  |  Unmodified guests               |
|  +------+------+------+                                  |
|  |   Hypervisor      |  Binary translation or HW-assist  |
|  +-------------------+                                   |
|  |     Hardware      |                                   |
|  +-------------------+                                   |
|                                                          |
|  PARAVIRTUALIZATION:                                     |
|  +------+------+------+                                  |
|  | VM1* | VM2* | VM3* |  Modified guests (hypercalls)    |
|  +------+------+------+                                  |
|  |   Hypervisor      |  Hypercall interface              |
|  +-------------------+                                   |
|  |     Hardware      |                                   |
|  +-------------------+                                   |
|                                                          |
|  CONTAINERS:                                             |
|  +------+------+------+                                  |
|  | C1   | C2   | C3   |  Isolated processes              |
|  +------+------+------+                                  |
|  | Container Runtime |  namespace, cgroups               |
|  +-------------------+                                   |
|  |   Host OS Kernel  |  Shared kernel                    |
|  +-------------------+                                   |
|  |     Hardware      |                                   |
|  +-------------------+                                   |
|                                                          |
+----------------------------------------------------------+
```

## Process Virtual Machines

```
+----------------------------------------------------------+
|              PROCESS VIRTUAL MACHINES                     |
+----------------------------------------------------------+
|                                                          |
|  VM runs a single process/application, not an entire OS  |
|                                                          |
|  Examples:                                               |
|                                                          |
|  1. JAVA VIRTUAL MACHINE (JVM):                          |
|     +--------------------+                               |
|     |   Java Application |                               |
|     +--------------------+                               |
|     | Java Bytecode (.class)                            |
|     +--------------------+                               |
|     |        JVM         |  Interprets/JIT compiles      |
|     +--------------------+                               |
|     |    Host OS (Any)   |  Platform independence        |
|     +--------------------+                               |
|                                                          |
|  2. .NET COMMON LANGUAGE RUNTIME (CLR):                  |
|     +--------------------+                               |
|     |   .NET Application |                               |
|     +--------------------+                               |
|     |   IL Code (MSIL)   |                               |
|     +--------------------+                               |
|     |        CLR         |                               |
|     +--------------------+                               |
|     |   Windows/Others   |                               |
|     +--------------------+                               |
|                                                          |
|  Benefits:                                               |
|  - Write once, run anywhere                              |
|  - Memory management (garbage collection)                |
|  - Security sandbox                                      |
|                                                          |
+----------------------------------------------------------+
```

## Popular Hypervisors

### Type 1 Hypervisors

```
+----------------------------------------------------------+
|               TYPE 1 HYPERVISORS                          |
+----------------------------------------------------------+
|                                                          |
|  VMware ESXi:                                            |
|  - Industry standard for enterprise                      |
|  - Part of vSphere suite                                 |
|  - Advanced features (vMotion, HA, DRS)                  |
|                                                          |
|  Microsoft Hyper-V:                                      |
|  - Built into Windows Server                             |
|  - Good Windows integration                              |
|  - Free Hyper-V Server available                         |
|                                                          |
|  Xen:                                                    |
|  - Open source                                           |
|  - Used by AWS (modified Xen)                            |
|  - Supports paravirtualization                           |
|                                                          |
|  KVM (Kernel-based Virtual Machine):                     |
|  - Linux kernel module                                   |
|  - Type 1 (after loading into kernel)                    |
|  - Used by Google Cloud, many others                     |
|                                                          |
+----------------------------------------------------------+
```

### Type 2 Hypervisors

```
+----------------------------------------------------------+
|               TYPE 2 HYPERVISORS                          |
+----------------------------------------------------------+
|                                                          |
|  VMware Workstation/Player:                              |
|  - Professional desktop virtualization                   |
|  - Windows/Linux host                                    |
|  - Good hardware support                                 |
|                                                          |
|  Oracle VirtualBox:                                      |
|  - Free and open source                                  |
|  - Cross-platform (Win/Mac/Linux)                        |
|  - Good for learning/testing                             |
|                                                          |
|  Parallels Desktop:                                      |
|  - macOS focused                                         |
|  - Run Windows on Mac                                    |
|  - Good integration features                             |
|                                                          |
|  QEMU:                                                   |
|  - Open source emulator                                  |
|  - Can emulate different architectures                   |
|  - Often used with KVM                                   |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **Type 1:** Runs on hardware directly (ESXi, Hyper-V)
2. **Type 2:** Runs on host OS (VirtualBox, VMware Workstation)
3. **Full Virtualization:** Unmodified guest OS
4. **Paravirtualization:** Modified guest OS with hypercalls
5. **Containers:** Share host kernel, not full VMs
6. **Hardware-Assisted:** Intel VT-x, AMD-V

**Common Questions:**
- Differentiate Type 1 and Type 2 hypervisors
- Explain full virtualization vs paravirtualization
- What is hardware-assisted virtualization?
- Compare VMs and containers

## Summary

```
+----------------------------------------------------------+
|                  VM TYPES SUMMARY                         |
+----------------------------------------------------------+
|                                                          |
|  HYPERVISOR TYPES:                                       |
|  - Type 1 (Bare-metal): Direct on hardware               |
|  - Type 2 (Hosted): On host operating system             |
|                                                          |
|  VIRTUALIZATION TECHNIQUES:                              |
|  - Full: Unmodified guest, binary translation/HW-assist  |
|  - Paravirtualization: Modified guest, hypercalls        |
|  - Containers: Shared kernel, process isolation          |
|                                                          |
|  HARDWARE SUPPORT:                                       |
|  - Intel VT-x, AMD-V                                     |
|  - VMX root/non-root modes                               |
|  - VM Entry/VM Exit                                      |
|                                                          |
|  PROCESS VMs:                                            |
|  - JVM, .NET CLR                                         |
|  - Platform independence                                 |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Type 1 hypervisors** run directly on hardware (better performance)
2. **Type 2 hypervisors** run on host OS (easier to use)
3. **Full virtualization** allows unmodified guest OS
4. **Paravirtualization** requires modified guest but faster
5. **Containers** share kernel and are very lightweight
6. **Hardware-assisted** virtualization (VT-x, AMD-V) improves performance
7. **Process VMs** (JVM, CLR) provide platform independence
8. Choose virtualization type based on requirements
