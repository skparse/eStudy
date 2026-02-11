---
title: "Linux Architecture"
lastUpdated: "2026-02-10"
---

# Linux Architecture

## Introduction to Linux

**Linux** is a free, open-source, Unix-like operating system kernel first released by Linus Torvalds in 1991. Combined with GNU tools, it forms a complete operating system.

```
+----------------------------------------------------------+
|                    LINUX HISTORY                          |
+----------------------------------------------------------+
|                                                          |
|  1969: UNIX created at Bell Labs                         |
|  1983: GNU Project started by Richard Stallman           |
|  1991: Linux kernel released by Linus Torvalds           |
|  1992: Linux combined with GNU (GNU/Linux)               |
|  Today: Powers servers, mobile (Android), embedded       |
|                                                          |
|  +-------+     +-------+     +---------------+           |
|  | UNIX  | --> | MINIX | --> | LINUX         |           |
|  | (1969)|     | (1987)|     | (1991)        |           |
|  +-------+     +-------+     +---------------+           |
|                              Inspired by MINIX           |
|                              POSIX compliant             |
|                                                          |
+----------------------------------------------------------+
```

## Linux System Architecture

```
+----------------------------------------------------------+
|               LINUX SYSTEM ARCHITECTURE                   |
+----------------------------------------------------------+
|                                                          |
|  +--------------------------------------------------+   |
|  |                USER SPACE                         |   |
|  | +----------------------------------------------+ |   |
|  | |            User Applications                 | |   |
|  | | (Firefox, LibreOffice, Games, etc.)         | |   |
|  | +----------------------------------------------+ |   |
|  | +----------------------------------------------+ |   |
|  | |            System Libraries                  | |   |
|  | | (glibc - GNU C Library)                     | |   |
|  | +----------------------------------------------+ |   |
|  | +----------------------------------------------+ |   |
|  | |         Shell & System Utilities             | |   |
|  | | (bash, ls, cp, grep, etc.)                  | |   |
|  | +----------------------------------------------+ |   |
|  +--------------------------------------------------+   |
|                          |                               |
|              System Call Interface                       |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                KERNEL SPACE                       |   |
|  | +----------------------------------------------+ |   |
|  | |              Linux Kernel                    | |   |
|  | | +----------+ +----------+ +----------------+ | |   |
|  | | | Process  | | Memory   | | File System    | | |   |
|  | | | Manager  | | Manager  | | (VFS)          | | |   |
|  | | +----------+ +----------+ +----------------+ | |   |
|  | | +----------+ +----------+ +----------------+ | |   |
|  | | | Network  | | Device   | | I/O Subsystem  | | |   |
|  | | | Stack    | | Drivers  | |                | | |   |
|  | | +----------+ +----------+ +----------------+ | |   |
|  | +----------------------------------------------+ |   |
|  +--------------------------------------------------+   |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                 HARDWARE                          |   |
|  | CPU | Memory | Disk | Network | Peripherals       |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Kernel Architecture Types

### Monolithic Kernel (Linux)

```
+----------------------------------------------------------+
|               MONOLITHIC KERNEL (LINUX)                   |
+----------------------------------------------------------+
|                                                          |
|                     USER SPACE                           |
|  +--------------------------------------------------+   |
|  |    Applications    |    System Programs           |   |
|  +--------------------------------------------------+   |
|                          |                               |
|              System Call Interface                       |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                 KERNEL SPACE                      |   |
|  |                                                   |   |
|  |  +---------------------------------------------+ |   |
|  |  |          MONOLITHIC KERNEL                  | |   |
|  |  |                                             | |   |
|  |  | Process | Memory | File | Network | Device | |   |
|  |  | Mgmt    | Mgmt   | Sys  | Stack   | Drivers| |   |
|  |  |                                             | |   |
|  |  | All components run in kernel space          | |   |
|  |  | Single address space, direct function calls| |   |
|  |  +---------------------------------------------+ |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Advantages:                                             |
|  - Fast (no IPC between components)                      |
|  - Direct function calls                                 |
|                                                          |
|  Disadvantages:                                          |
|  - Larger kernel size                                    |
|  - One bug can crash entire system                       |
|                                                          |
+----------------------------------------------------------+
```

### Comparison with Microkernel

```
MONOLITHIC (Linux):           MICROKERNEL (Minix, QNX):
+-------------------+         +-------------------+
|    User Space     |         |    User Space     |
+-------------------+         | +-----+ +-----+   |
|                   |         | |File | |Net  |   |
| +---------------+ |         | |Sys  | |Stack|   |
| |    Kernel     | |         | +-----+ +-----+   |
| | All services  | |         +-------------------+
| | in kernel     | |         |    Microkernel    |
| +---------------+ |         | (Minimal services)|
+-------------------+         +-------------------+

Linux: Modular monolithic (loadable modules)
- Core is monolithic
- Can load/unload modules dynamically
```

## Linux Kernel Components

### 1. Process Management

```
+----------------------------------------------------------+
|               PROCESS MANAGEMENT                          |
+----------------------------------------------------------+
|                                                          |
|  Responsibilities:                                       |
|  - Process creation (fork, exec)                         |
|  - Process scheduling (CFS scheduler)                    |
|  - Process termination                                   |
|  - Inter-process communication                           |
|  - Signal handling                                       |
|                                                          |
|  Process Hierarchy:                                      |
|        +------+                                          |
|        | init | (PID 1 - or systemd)                     |
|        +------+                                          |
|       /   |   \                                          |
|      /    |    \                                         |
|  +-----+ +-----+ +-----+                                 |
|  |bash | |sshd | |cron |                                 |
|  +-----+ +-----+ +-----+                                 |
|      |                                                   |
|  +------+                                                |
|  | child|                                                |
|  +------+                                                |
|                                                          |
+----------------------------------------------------------+
```

### 2. Memory Management

```
+----------------------------------------------------------+
|               MEMORY MANAGEMENT                           |
+----------------------------------------------------------+
|                                                          |
|  Responsibilities:                                       |
|  - Virtual memory (paging)                               |
|  - Physical memory allocation                            |
|  - Memory mapping (mmap)                                 |
|  - Page cache                                            |
|  - Swapping                                              |
|                                                          |
|  Virtual Address Space (64-bit):                         |
|  +--------------------+ 0xFFFFFFFFFFFFFFFF               |
|  |   Kernel Space     | (Shared by all processes)        |
|  +--------------------+ 0xFFFF800000000000               |
|  |   Non-canonical    |                                  |
|  +--------------------+                                  |
|  |                    |                                  |
|  |   User Space       | (Per-process)                    |
|  |                    |                                  |
|  +--------------------+ 0x0000000000000000               |
|                                                          |
+----------------------------------------------------------+
```

### 3. File System

```
+----------------------------------------------------------+
|                   FILE SYSTEM                             |
+----------------------------------------------------------+
|                                                          |
|  Virtual File System (VFS):                              |
|  +--------------------------------------------------+   |
|  |                     VFS Layer                     |   |
|  |   Unified interface for all file systems          |   |
|  +--------------------------------------------------+   |
|       |          |          |          |                 |
|  +--------+ +--------+ +--------+ +--------+            |
|  |  ext4  | |  XFS   | |  NFS   | | procfs |            |
|  +--------+ +--------+ +--------+ +--------+            |
|  Local FS   Local FS   Network   Pseudo-FS              |
|                                                          |
|  Everything is a file:                                   |
|  - /dev/sda     (block device)                           |
|  - /proc/cpuinfo (process info)                          |
|  - /sys/...      (system info)                           |
|  - /dev/null     (null device)                           |
|                                                          |
+----------------------------------------------------------+
```

### 4. Network Stack

```
+----------------------------------------------------------+
|                   NETWORK STACK                           |
+----------------------------------------------------------+
|                                                          |
|  +--------------------------------------------------+   |
|  |              Application Layer                    |   |
|  |        (HTTP, FTP, SSH, DNS)                      |   |
|  +--------------------------------------------------+   |
|  |              Transport Layer                      |   |
|  |           (TCP, UDP, SCTP)                        |   |
|  +--------------------------------------------------+   |
|  |              Network Layer                        |   |
|  |           (IP, ICMP, Routing)                     |   |
|  +--------------------------------------------------+   |
|  |              Link Layer                           |   |
|  |         (Ethernet, WiFi, etc.)                    |   |
|  +--------------------------------------------------+   |
|  |              Device Drivers                       |   |
|  |         (Network interface drivers)               |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Socket Interface:                                       |
|  - BSD socket API                                        |
|  - socket(), bind(), listen(), accept(), connect()       |
|                                                          |
+----------------------------------------------------------+
```

### 5. Device Drivers

```
+----------------------------------------------------------+
|                   DEVICE DRIVERS                          |
+----------------------------------------------------------+
|                                                          |
|  Types:                                                  |
|  +------------------+----------------------------------+ |
|  | Character Devices| Sequential access (keyboard,    | |
|  |                  | serial ports)                   | |
|  +------------------+----------------------------------+ |
|  | Block Devices    | Random access (disks, SSDs)     | |
|  +------------------+----------------------------------+ |
|  | Network Devices  | Network interfaces              | |
|  +------------------+----------------------------------+ |
|                                                          |
|  Driver Architecture:                                    |
|  +--------------------------------------------------+   |
|  |              User Application                     |   |
|  +--------------------------------------------------+   |
|                        |                                 |
|              System Call (read/write/ioctl)              |
|                        |                                 |
|  +--------------------------------------------------+   |
|  |                VFS / Block Layer                  |   |
|  +--------------------------------------------------+   |
|                        |                                 |
|  +--------------------------------------------------+   |
|  |              Device Driver                        |   |
|  +--------------------------------------------------+   |
|                        |                                 |
|  +--------------------------------------------------+   |
|  |                Hardware                           |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Linux Directory Structure (FHS)

```
+----------------------------------------------------------+
|          FILESYSTEM HIERARCHY STANDARD (FHS)              |
+----------------------------------------------------------+
|                                                          |
|  /                     Root directory                    |
|  |                                                       |
|  +-- bin/              Essential user commands           |
|  +-- boot/             Boot loader files, kernel         |
|  +-- dev/              Device files                      |
|  +-- etc/              System configuration              |
|  +-- home/             User home directories             |
|  +-- lib/              Essential shared libraries        |
|  +-- media/            Mount point for removable media   |
|  +-- mnt/              Temporary mount point             |
|  +-- opt/              Optional application software     |
|  +-- proc/             Virtual filesystem (process info) |
|  +-- root/             Root user's home directory        |
|  +-- run/              Runtime variable data             |
|  +-- sbin/             System binaries                   |
|  +-- srv/              Service data                      |
|  +-- sys/              Virtual filesystem (kernel info)  |
|  +-- tmp/              Temporary files                   |
|  +-- usr/              Secondary hierarchy               |
|  |   +-- bin/          User commands                     |
|  |   +-- lib/          Libraries                         |
|  |   +-- local/        Local software                    |
|  +-- var/              Variable data (logs, spool)       |
|      +-- log/          Log files                         |
|      +-- tmp/          Preserved temp files              |
|                                                          |
+----------------------------------------------------------+
```

## System Call Interface

```
+----------------------------------------------------------+
|               SYSTEM CALL INTERFACE                       |
+----------------------------------------------------------+
|                                                          |
|  System Call Flow:                                       |
|                                                          |
|  User Program                                            |
|  +----------------+                                      |
|  | read(fd,buf,n) | Library call (glibc)                 |
|  +----------------+                                      |
|          |                                               |
|          v                                               |
|  +----------------+                                      |
|  | syscall(SYS_   | Wrapper function                     |
|  |   read,...)    |                                      |
|  +----------------+                                      |
|          |                                               |
|          | Software interrupt (int 0x80 or syscall)      |
|          v                                               |
|  +----------------+ ---------------------------------    |
|  | System Call    | KERNEL SPACE                         |
|  | Handler        |                                      |
|  +----------------+                                      |
|          |                                               |
|          v                                               |
|  +----------------+                                      |
|  | sys_read()     | Actual kernel function               |
|  +----------------+                                      |
|          |                                               |
|          v                                               |
|  +----------------+                                      |
|  | Return value   | Passed back to user space            |
|  +----------------+                                      |
|                                                          |
+----------------------------------------------------------+
```

**Common System Calls:**

| Category | System Calls |
|----------|-------------|
| Process | fork, exec, wait, exit, getpid |
| File | open, read, write, close, lseek |
| Directory | mkdir, rmdir, chdir, getcwd |
| File System | mount, umount, stat, chmod |
| Network | socket, bind, listen, connect, send, recv |
| Memory | mmap, munmap, brk, sbrk |
| IPC | pipe, shmget, semget, msgget |

## Linux Distributions

```
+----------------------------------------------------------+
|               LINUX DISTRIBUTIONS                         |
+----------------------------------------------------------+
|                                                          |
|  Linux Kernel + GNU Tools + Package Manager +            |
|  Configuration = Distribution                            |
|                                                          |
|  Distribution Families:                                  |
|                                                          |
|  DEBIAN-BASED:                                           |
|  +------------------+                                    |
|  | Debian           | Stable, free                       |
|  | Ubuntu           | User-friendly, popular             |
|  | Linux Mint       | Desktop-focused                    |
|  +------------------+                                    |
|  Package Manager: dpkg, apt                              |
|                                                          |
|  RED HAT-BASED:                                          |
|  +------------------+                                    |
|  | RHEL             | Enterprise, commercial             |
|  | CentOS/Rocky     | Free RHEL rebuild                  |
|  | Fedora           | Cutting-edge features              |
|  +------------------+                                    |
|  Package Manager: rpm, yum/dnf                           |
|                                                          |
|  OTHERS:                                                 |
|  +------------------+                                    |
|  | Arch Linux       | Rolling release, DIY               |
|  | openSUSE         | Stable, YaST configuration         |
|  | Gentoo           | Source-based                       |
|  | Alpine           | Lightweight, containers            |
|  +------------------+                                    |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **Linux Kernel:** Monolithic (but modular with loadable modules)
2. **FHS:** Know major directories (/etc, /var, /usr, /proc)
3. **System Calls:** Interface between user and kernel space
4. **VFS:** Abstracts different file systems
5. **Everything is a file** philosophy in Linux

**Common Questions:**
- Explain Linux architecture
- What is monolithic kernel?
- Describe Linux directory structure
- How do system calls work?

## Summary

```
+----------------------------------------------------------+
|              LINUX ARCHITECTURE SUMMARY                   |
+----------------------------------------------------------+
|                                                          |
|  ARCHITECTURE:                                           |
|  - User Space: Applications, libraries, utilities        |
|  - Kernel Space: Process, memory, file, network, device  |
|  - System Call Interface connects them                   |
|                                                          |
|  KERNEL TYPE:                                            |
|  - Monolithic kernel                                     |
|  - Loadable kernel modules                               |
|                                                          |
|  KEY COMPONENTS:                                         |
|  - Process management (CFS scheduler)                    |
|  - Memory management (paging, swapping)                  |
|  - VFS (Virtual File System)                             |
|  - Network stack (TCP/IP)                                |
|  - Device drivers                                        |
|                                                          |
|  DISTRIBUTIONS:                                          |
|  - Debian family (Ubuntu, Mint)                          |
|  - Red Hat family (RHEL, Fedora, CentOS)                 |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Linux** is a monolithic kernel with modular design
2. **User space** and **kernel space** separated by system calls
3. **VFS** provides unified interface for all file systems
4. **Everything is a file** - fundamental Unix philosophy
5. **FHS** defines standard directory structure
6. **Distributions** combine kernel with tools and package management
7. Linux powers servers, mobile (Android), embedded systems
8. Open source, freely available, highly customizable
