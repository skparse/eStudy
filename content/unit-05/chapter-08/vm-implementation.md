---
title: "VM Implementation"
lastUpdated: "2026-02-10"
---

# VM Implementation

## Overview of VM Implementation

Implementing a Virtual Machine involves managing CPU virtualization, memory virtualization, and I/O virtualization to create an isolated execution environment.

```
+----------------------------------------------------------+
|               VM IMPLEMENTATION LAYERS                    |
+----------------------------------------------------------+
|                                                          |
|  +--------------------------------------------------+   |
|  |                   GUEST VM                        |   |
|  |  +---------------------------------------------+ |   |
|  |  |              Guest Applications             | |   |
|  |  +---------------------------------------------+ |   |
|  |  |              Guest OS Kernel                | |   |
|  |  +---------------------------------------------+ |   |
|  |  |           Virtual Hardware                  | |   |
|  |  | (vCPU, vRAM, vNIC, vDisk)                  | |   |
|  |  +---------------------------------------------+ |   |
|  +--------------------------------------------------+   |
|                          |                               |
|  +--------------------------------------------------+   |
|  |               VIRTUAL MACHINE MONITOR             |   |
|  | +-------+ +--------+ +--------+ +---------+      |   |
|  | |  CPU  | | Memory | |  I/O   | |  Inter- |      |   |
|  | |Virtual| | Virtual| |Virtual | |  rupt   |      |   |
|  | +-------+ +--------+ +--------+ +---------+      |   |
|  +--------------------------------------------------+   |
|                          |                               |
|  +--------------------------------------------------+   |
|  |              PHYSICAL HARDWARE                    |   |
|  |  CPU | RAM | NIC | Disk | Interrupt Controller   |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## CPU Virtualization Implementation

### Trap-and-Emulate

```
+----------------------------------------------------------+
|                  TRAP-AND-EMULATE                         |
+----------------------------------------------------------+
|                                                          |
|  Classic virtualization technique:                       |
|                                                          |
|  1. Guest runs in user mode (deprivileged)               |
|  2. Privileged instructions cause trap to VMM            |
|  3. VMM emulates the instruction                         |
|  4. VMM returns control to guest                         |
|                                                          |
|  Guest (User Mode)                    VMM (Kernel Mode)  |
|  +---------------+                    +---------------+  |
|  | movl %eax, %cr3 |                 |               |  |
|  | (privileged)  | --- Trap! ------->| Emulate       |  |
|  +---------------+                    | instruction   |  |
|                                       | Update shadow |  |
|                                       | page table    |  |
|  +---------------+ <-- Return -------+---------------+  |
|  | Continue      |                                      |
|  | execution     |                                      |
|  +---------------+                                      |
|                                                          |
+----------------------------------------------------------+
```

**Challenge with x86:**
```
Problem: Some sensitive instructions don't trap

Example: POPF instruction
- Modifies interrupt flag
- Doesn't trap in user mode
- Silently fails

Solution: Binary translation or hardware support
```

### Binary Translation Implementation

```
+----------------------------------------------------------+
|              BINARY TRANSLATION                           |
+----------------------------------------------------------+
|                                                          |
|  VMM translates guest code on-the-fly:                   |
|                                                          |
|  Original Guest Code:       Translated Code:             |
|  +------------------+       +------------------+         |
|  | push %ebp        |       | push %ebp        |         |
|  | mov %esp, %ebp   |       | mov %esp, %ebp   |         |
|  | cli              | --->  | call vmm_cli     |         |
|  | mov %cr3, %eax   |       | call vmm_read_cr3|         |
|  | sti              |       | call vmm_sti     |         |
|  | pop %ebp         |       | pop %ebp         |         |
|  | ret              |       | ret              |         |
|  +------------------+       +------------------+         |
|                                                          |
|  Translation Cache:                                      |
|  +------------------------------------------+            |
|  | Guest Address | Translated Block Address |            |
|  +------------------------------------------+            |
|  | 0x0040100     | 0x7F001000               |            |
|  | 0x0040180     | 0x7F001200               |            |
|  +------------------------------------------+            |
|                                                          |
+----------------------------------------------------------+
```

**Translation Process:**
```
1. Fetch block of guest instructions
2. Decode and analyze each instruction
3. If privileged/sensitive:
   - Replace with call to VMM handler
4. If safe:
   - Keep original instruction
5. Store translated block in cache
6. Execute translated code
7. On cache miss, translate new block
```

### Hardware-Assisted Implementation (Intel VT-x)

```
+----------------------------------------------------------+
|              INTEL VT-x IMPLEMENTATION                    |
+----------------------------------------------------------+
|                                                          |
|  New CPU Modes:                                          |
|  +------------------------+                              |
|  | VMX Root Mode          | VMM runs here (privileged)   |
|  | - Full hardware control|                              |
|  | - VMXON/VMXOFF         |                              |
|  +------------------------+                              |
|  | VMX Non-Root Mode      | Guest runs here              |
|  | - Ring 0-3 available   | Full privilege within VM     |
|  | - Certain ops cause    |                              |
|  |   VM Exit              |                              |
|  +------------------------+                              |
|                                                          |
|  VMCS (Virtual Machine Control Structure):               |
|  +----------------------------------------+              |
|  | Guest State Area:                       |              |
|  | - Registers (RAX, RBX, ...)            |              |
|  | - Segment registers                     |              |
|  | - Control registers (CR0, CR3, CR4)    |              |
|  | - IDTR, GDTR, LDTR, TR                 |              |
|  +----------------------------------------+              |
|  | Host State Area:                        |              |
|  | - Registers restored on VM Exit         |              |
|  +----------------------------------------+              |
|  | VM Execution Control:                   |              |
|  | - Which operations cause VM Exit        |              |
|  | - Exception bitmap                      |              |
|  | - I/O bitmap                            |              |
|  +----------------------------------------+              |
|  | VM Exit Information:                    |              |
|  | - Exit reason                           |              |
|  | - Exit qualification                    |              |
|  +----------------------------------------+              |
|                                                          |
+----------------------------------------------------------+
```

**VM Entry and VM Exit:**
```
VM Entry (VMM -> Guest):
+-------+                      +-------+
|  VMM  | --- VMLAUNCH/------> | Guest |
|       |     VMRESUME         |       |
+-------+                      +-------+
   |
   | 1. Save VMM state
   | 2. Load guest state from VMCS
   | 3. Enter non-root mode
   | 4. Execute guest code

VM Exit (Guest -> VMM):
+-------+                      +-------+
| Guest | ---- VM Exit ------> |  VMM  |
|       |                      |       |
+-------+                      +-------+
   |
   | 1. Save guest state to VMCS
   | 2. Load VMM state
   | 3. Enter root mode
   | 4. VMM handles exit reason
```

## Memory Virtualization Implementation

### Shadow Page Tables

```
+----------------------------------------------------------+
|               SHADOW PAGE TABLES                          |
+----------------------------------------------------------+
|                                                          |
|  Three address spaces:                                   |
|  - Guest Virtual Address (GVA)                           |
|  - Guest Physical Address (GPA)                          |
|  - Host Physical Address (HPA)                           |
|                                                          |
|  Guest Page Table:          Shadow Page Table:           |
|  GVA -> GPA                 GVA -> HPA                   |
|  +-------------+            +-------------+              |
|  | GVA | GPA   |            | GVA | HPA   |              |
|  +-------------+            +-------------+              |
|  | 0x1000|0x5000|   --->    | 0x1000|0x8000|              |
|  | 0x2000|0x6000|   VMM     | 0x2000|0x9000|              |
|  +-------------+  creates   +-------------+              |
|                                                          |
|  How it works:                                           |
|  1. Guest modifies page table (writes to GPA)            |
|  2. VMM traps the write                                  |
|  3. VMM updates shadow page table with HPA               |
|  4. Hardware uses shadow page table                      |
|                                                          |
+----------------------------------------------------------+
```

**Shadow Page Table Maintenance:**
```
Guest Page Table Change:
+--------+    Write to    +--------+
| Guest  | -------------> | Guest  |
| Code   |   Page Table   |  PT    |
+--------+                +--------+
              |
              | Trap (write-protected)
              v
         +--------+
         |  VMM   |
         +--------+
              |
              | Update
              v
         +--------+
         | Shadow |
         |   PT   |
         +--------+
              |
              | Hardware MMU uses
              v
         +--------+
         |Physical|
         | Memory |
         +--------+
```

### Extended Page Tables (EPT) / Nested Page Tables (NPT)

```
+----------------------------------------------------------+
|           EXTENDED PAGE TABLES (Intel EPT)                |
+----------------------------------------------------------+
|                                                          |
|  Hardware handles two-level address translation:         |
|                                                          |
|  Guest Virtual        Guest Physical       Host Physical |
|  Address (GVA)        Address (GPA)        Address (HPA) |
|       |                    |                    |        |
|       v                    v                    v        |
|  +---------+          +---------+          +---------+  |
|  | Guest   |          |   EPT   |          | Physical|  |
|  | Page    |--------->| (VMM    |--------->|  Memory |  |
|  | Table   |          | managed)|          |         |  |
|  +---------+          +---------+          +---------+  |
|                                                          |
|  GVA -> GPA (Guest PT)                                   |
|  GPA -> HPA (EPT - set up by VMM)                        |
|                                                          |
|  Benefits:                                               |
|  - No trap on guest page table changes                   |
|  - Hardware performs translation                         |
|  - Simpler VMM implementation                            |
|                                                          |
|  Overhead:                                               |
|  - Two page table walks (can be 24 memory accesses)      |
|  - TLB helps cache translations                          |
|                                                          |
+----------------------------------------------------------+
```

**Memory Mapping Example:**
```
Guest Virtual    Guest Physical    Host Physical
    0x1000    ->     0x5000     ->    0x8000

Guest Page Table:
+------------------+
| GVA    | GPA     |
| 0x1000 | 0x5000  |
+------------------+

EPT:
+------------------+
| GPA    | HPA     |
| 0x5000 | 0x8000  |
+------------------+

Total translation: GVA 0x1000 -> HPA 0x8000
```

## I/O Virtualization Implementation

### Device Emulation

```
+----------------------------------------------------------+
|                 DEVICE EMULATION                          |
+----------------------------------------------------------+
|                                                          |
|  VMM emulates complete hardware device                   |
|                                                          |
|  +--------+                                              |
|  | Guest  |                                              |
|  | Driver |  I/O instruction                            |
|  +--------+  (e.g., outb to port 0x3F8)                 |
|       |                                                  |
|       | Trap (I/O port access)                           |
|       v                                                  |
|  +-----------+                                           |
|  |    VMM    |                                           |
|  | Emulator  |  Emulates serial port behavior            |
|  | (Virtual  |                                           |
|  |  Device)  |                                           |
|  +-----------+                                           |
|       |                                                  |
|       | Actual I/O (if needed)                           |
|       v                                                  |
|  +-----------+                                           |
|  | Physical  |                                           |
|  |  Device   |                                           |
|  +-----------+                                           |
|                                                          |
|  Pros: Compatible with unmodified drivers                |
|  Cons: Slow (every I/O traps to VMM)                    |
|                                                          |
+----------------------------------------------------------+
```

### Paravirtualized I/O (virtio)

```
+----------------------------------------------------------+
|              PARAVIRTUALIZED I/O (virtio)                 |
+----------------------------------------------------------+
|                                                          |
|  Optimized guest-VMM communication interface             |
|                                                          |
|  +------------------+                                    |
|  | Guest OS         |                                    |
|  | +-------------+  |                                    |
|  | |virtio driver|  |  Uses virtqueues                   |
|  | +-------------+  |                                    |
|  +------------------+                                    |
|           |                                              |
|           | Shared memory (virtqueues)                   |
|           v                                              |
|  +------------------+                                    |
|  | VMM (virtio      |                                    |
|  | backend)         |  Processes requests efficiently    |
|  +------------------+                                    |
|           |                                              |
|           v                                              |
|  +------------------+                                    |
|  | Physical Device  |                                    |
|  +------------------+                                    |
|                                                          |
|  Virtqueue Structure:                                    |
|  +------------------------------------------+            |
|  | Descriptor Table | Available Ring | Used Ring |      |
|  +------------------------------------------+            |
|  | Buffer addresses | Guest adds     | VMM adds  |      |
|  | and lengths      | descriptors    | completed |      |
|  +------------------------------------------+            |
|                                                          |
+----------------------------------------------------------+
```

### Direct Device Assignment (Passthrough)

```
+----------------------------------------------------------+
|              DIRECT DEVICE ASSIGNMENT                     |
+----------------------------------------------------------+
|                                                          |
|  Physical device dedicated to single VM                  |
|                                                          |
|  +--------+                                              |
|  | Guest  |                                              |
|  | Driver |  Direct access (no VMM involvement)         |
|  +--------+                                              |
|       |                                                  |
|       | IOMMU provides isolation                         |
|       v                                                  |
|  +----------+                                            |
|  |  IOMMU   |  Translates guest physical to host        |
|  | (VT-d)   |  physical for DMA                         |
|  +----------+                                            |
|       |                                                  |
|       v                                                  |
|  +----------+                                            |
|  | Physical |  Dedicated to this VM                     |
|  |  Device  |                                            |
|  +----------+                                            |
|                                                          |
|  IOMMU (Intel VT-d, AMD IOMMU):                          |
|  - Translates device DMA addresses                       |
|  - Isolates device memory access                         |
|  - Prevents guest accessing other memory                 |
|                                                          |
+----------------------------------------------------------+
```

### SR-IOV (Single Root I/O Virtualization)

```
+----------------------------------------------------------+
|                       SR-IOV                              |
+----------------------------------------------------------+
|                                                          |
|  Hardware creates virtual functions from physical device |
|                                                          |
|  +--------+  +--------+  +--------+                      |
|  |  VM1   |  |  VM2   |  |  VM3   |                      |
|  | Driver |  | Driver |  | Driver |                      |
|  +--------+  +--------+  +--------+                      |
|       |           |           |                          |
|       v           v           v                          |
|  +--------+  +--------+  +--------+                      |
|  |  VF1   |  |  VF2   |  |  VF3   |  Virtual Functions   |
|  +--------+  +--------+  +--------+                      |
|       |           |           |                          |
|       +-----+-----+-----+-----+                          |
|             |                                            |
|  +---------------------+                                 |
|  |    Physical NIC     |  Physical Function (PF)        |
|  |    (SR-IOV enabled) |                                |
|  +---------------------+                                 |
|                                                          |
|  Benefits:                                               |
|  - Near-native performance                               |
|  - Multiple VMs share one device                         |
|  - Hardware handles multiplexing                         |
|                                                          |
+----------------------------------------------------------+
```

## Interrupt Virtualization

```
+----------------------------------------------------------+
|              INTERRUPT VIRTUALIZATION                     |
+----------------------------------------------------------+
|                                                          |
|  Physical Interrupt Flow:                                |
|  Device -> APIC -> CPU -> OS Interrupt Handler           |
|                                                          |
|  Virtual Interrupt Flow:                                 |
|  Device -> APIC -> CPU -> VMM -> Inject to Guest         |
|                                                          |
|  Injection Process:                                      |
|  1. Physical interrupt occurs                            |
|  2. VMM intercepts (VM Exit)                             |
|  3. VMM determines target VM                             |
|  4. VMM injects virtual interrupt                        |
|  5. Guest handles interrupt                              |
|                                                          |
|  Posted Interrupts (Intel):                              |
|  - Hardware delivers interrupts directly to VM           |
|  - Reduces VM exits for interrupts                       |
|  - Posted Interrupt Descriptor stores pending interrupts |
|                                                          |
|  +------------------------------------------+            |
|  | Posted Interrupt Descriptor              |            |
|  | - Notification vector                    |            |
|  | - Outstanding notification bit           |            |
|  | - Posted interrupt request bitmap        |            |
|  +------------------------------------------+            |
|                                                          |
+----------------------------------------------------------+
```

## VM Migration Implementation

```
+----------------------------------------------------------+
|                  LIVE MIGRATION                           |
+----------------------------------------------------------+
|                                                          |
|  Move running VM from one host to another                |
|                                                          |
|  Host A                           Host B                 |
|  +--------+                       +--------+             |
|  | VM     |   1. Pre-copy        | VM      |             |
|  | Memory |   ---------->         | Memory  |             |
|  +--------+   (iterative)        +--------+             |
|       |                               |                  |
|       | 2. Stop VM                    |                  |
|       |                               |                  |
|  +--------+   3. Copy remaining  +--------+             |
|  | Final  |   ---------->         | Final   |             |
|  | Pages  |   (dirty pages)      | Pages   |             |
|  +--------+                       +--------+             |
|       |                               |                  |
|       |       4. Resume VM            |                  |
|       |       on Host B               v                  |
|       |                          +--------+             |
|  +--------+   5. Redirect        | VM     |             |
|  | (Done) |      connections     | Running|             |
|  +--------+                       +--------+             |
|                                                          |
|  Techniques:                                             |
|  - Pre-copy: Iteratively copy memory, then brief pause   |
|  - Post-copy: Pause, copy state, fetch pages on demand   |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **Trap-and-Emulate:** Guest runs deprivileged, traps on privileged ops
2. **Binary Translation:** Rewrite sensitive instructions
3. **Hardware-Assisted:** VT-x provides VMX root/non-root modes
4. **VMCS:** Stores guest and host state for VT-x
5. **Shadow Page Tables:** VMM maintains GVA->HPA mapping
6. **EPT/NPT:** Hardware two-level address translation
7. **virtio:** Paravirtualized I/O for better performance
8. **SR-IOV:** Hardware creates virtual functions

**Common Questions:**
- Explain trap-and-emulate
- How does shadow page table work?
- What is VMCS in VT-x?
- Compare device emulation vs SR-IOV

## Summary

```
+----------------------------------------------------------+
|              VM IMPLEMENTATION SUMMARY                    |
+----------------------------------------------------------+
|                                                          |
|  CPU VIRTUALIZATION:                                     |
|  - Trap-and-Emulate (classic)                            |
|  - Binary Translation (software, VMware)                 |
|  - Hardware-Assisted (VT-x, AMD-V)                       |
|                                                          |
|  MEMORY VIRTUALIZATION:                                  |
|  - Shadow Page Tables (software)                         |
|  - EPT/NPT (hardware-assisted)                           |
|                                                          |
|  I/O VIRTUALIZATION:                                     |
|  - Emulation (full compatibility, slow)                  |
|  - Paravirtualization (virtio, fast)                     |
|  - Passthrough (native, dedicated)                       |
|  - SR-IOV (shared, near-native)                          |
|                                                          |
|  KEY STRUCTURES:                                         |
|  - VMCS (VT-x guest/host state)                          |
|  - EPT (GPA to HPA mapping)                              |
|  - Virtqueues (PV I/O communication)                     |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Trap-and-emulate** is classic but x86 has non-trapping sensitive instructions
2. **Binary translation** rewrites guest code at runtime
3. **Hardware-assisted** (VT-x) provides clean separation with VMCS
4. **Shadow page tables** maintained by VMM for memory virtualization
5. **EPT/NPT** provides hardware two-level translation
6. **Device emulation** is compatible but slow
7. **virtio** offers optimized paravirtualized I/O
8. **SR-IOV** provides near-native performance with sharing
