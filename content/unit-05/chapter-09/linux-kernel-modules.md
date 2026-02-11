---
title: "Linux Kernel and Modules"
lastUpdated: "2026-02-10"
---

# Linux Kernel and Modules

## Linux Kernel Overview

The **Linux kernel** is the core of the Linux operating system. It manages hardware resources and provides services to user programs.

```
+----------------------------------------------------------+
|                  LINUX KERNEL OVERVIEW                    |
+----------------------------------------------------------+
|                                                          |
|  Kernel Source Location: /usr/src/linux                  |
|  Kernel Image: /boot/vmlinuz-<version>                   |
|  Modules: /lib/modules/<version>/                        |
|                                                          |
|  Kernel Version Format: Major.Minor.Patch                |
|  Example: 5.15.0                                         |
|  - 5: Major version                                      |
|  - 15: Minor version (even = stable)                     |
|  - 0: Patch level                                        |
|                                                          |
|  Check version: uname -r                                 |
|  Output: 5.15.0-generic                                  |
|                                                          |
+----------------------------------------------------------+
```

## Kernel Types

```
+----------------------------------------------------------+
|                    KERNEL TYPES                           |
+----------------------------------------------------------+
|                                                          |
|  1. MONOLITHIC KERNEL                                    |
|     - All services in single binary                      |
|     - Direct function calls (fast)                       |
|     - Large memory footprint                             |
|                                                          |
|  2. MODULAR MONOLITHIC (Linux approach)                  |
|     - Core kernel + loadable modules                     |
|     - Best of both worlds                                |
|     - Modules loaded on demand                           |
|                                                          |
|  Linux Kernel Structure:                                 |
|  +--------------------------------------------------+   |
|  |            CORE KERNEL (vmlinuz)                  |   |
|  | +----------------------------------------------+ |   |
|  | | Process | Memory | VFS | Network | Core     | |   |
|  | | Sched   | Mgmt   |     | Stack   | Drivers  | |   |
|  | +----------------------------------------------+ |   |
|  +--------------------------------------------------+   |
|       |         |         |         |                    |
|  +--------+ +--------+ +--------+ +--------+            |
|  | Module | | Module | | Module | | Module |            |
|  | (ext4) | | (usb)  | | (wifi) | | (gpu)  |            |
|  +--------+ +--------+ +--------+ +--------+            |
|  Loadable Kernel Modules (LKMs)                         |
|                                                          |
+----------------------------------------------------------+
```

## Loadable Kernel Modules (LKMs)

```
+----------------------------------------------------------+
|            LOADABLE KERNEL MODULES                        |
+----------------------------------------------------------+
|                                                          |
|  Advantages:                                             |
|  - Load only when needed (save memory)                   |
|  - No reboot required to add functionality               |
|  - Easy to update drivers                                |
|  - Keeps base kernel small                               |
|                                                          |
|  Module Location:                                        |
|  /lib/modules/$(uname -r)/                               |
|      |                                                   |
|      +-- kernel/                                         |
|          +-- drivers/                                    |
|          |   +-- net/                                    |
|          |   +-- usb/                                    |
|          |   +-- gpu/                                    |
|          +-- fs/                                         |
|          |   +-- ext4/                                   |
|          |   +-- nfs/                                    |
|          +-- net/                                        |
|          +-- sound/                                      |
|                                                          |
|  Module File Extension: .ko (kernel object)              |
|                                                          |
+----------------------------------------------------------+
```

## Module Management Commands

### Listing Modules

```
+----------------------------------------------------------+
|                 LISTING MODULES                           |
+----------------------------------------------------------+
|                                                          |
|  lsmod - List loaded modules                             |
|                                                          |
|  $ lsmod                                                 |
|  Module                  Size  Used by                   |
|  nvidia_drm             73728  4                         |
|  nvidia_modeset       1183744  5 nvidia_drm              |
|  nvidia              35356672  156 nvidia_modeset        |
|  snd_hda_intel          53248  3                         |
|  ext4                  770048  2                         |
|  ...                                                     |
|                                                          |
|  Columns:                                                |
|  - Module: Module name                                   |
|  - Size: Memory used (bytes)                             |
|  - Used by: Modules depending on this one               |
|                                                          |
|  lsmod reads from: /proc/modules                         |
|                                                          |
+----------------------------------------------------------+
```

### Loading Modules

```
+----------------------------------------------------------+
|                  LOADING MODULES                          |
+----------------------------------------------------------+
|                                                          |
|  insmod - Insert module (low-level)                      |
|  +--------------------------------------------------+   |
|  | $ sudo insmod /path/to/module.ko                  |   |
|  |                                                   |   |
|  | - Requires full path                              |   |
|  | - No dependency resolution                        |   |
|  | - Fails if dependencies not loaded                |   |
|  +--------------------------------------------------+   |
|                                                          |
|  modprobe - Insert module (recommended)                  |
|  +--------------------------------------------------+   |
|  | $ sudo modprobe module_name                       |   |
|  |                                                   |   |
|  | - Searches standard paths                         |   |
|  | - Automatic dependency resolution                 |   |
|  | - Uses /lib/modules/$(uname -r)/                  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Example:                                                |
|  $ sudo modprobe usb_storage                             |
|  (Loads usb_storage and all its dependencies)            |
|                                                          |
|  With parameters:                                        |
|  $ sudo modprobe module_name param=value                 |
|                                                          |
+----------------------------------------------------------+
```

### Removing Modules

```
+----------------------------------------------------------+
|                  REMOVING MODULES                         |
+----------------------------------------------------------+
|                                                          |
|  rmmod - Remove module (low-level)                       |
|  +--------------------------------------------------+   |
|  | $ sudo rmmod module_name                          |   |
|  |                                                   |   |
|  | - Removes single module                           |   |
|  | - Fails if module in use                          |   |
|  | - No dependency handling                          |   |
|  +--------------------------------------------------+   |
|                                                          |
|  modprobe -r - Remove module (recommended)               |
|  +--------------------------------------------------+   |
|  | $ sudo modprobe -r module_name                    |   |
|  |                                                   |   |
|  | - Removes module and unused dependencies          |   |
|  | - Cleaner unload                                  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Example:                                                |
|  $ sudo modprobe -r usb_storage                          |
|  (Removes usb_storage and any orphaned dependencies)     |
|                                                          |
+----------------------------------------------------------+
```

### Module Information

```
+----------------------------------------------------------+
|                MODULE INFORMATION                         |
+----------------------------------------------------------+
|                                                          |
|  modinfo - Display module information                    |
|                                                          |
|  $ modinfo ext4                                          |
|  filename:       /lib/modules/.../fs/ext4/ext4.ko        |
|  license:        GPL                                     |
|  description:    Fourth Extended Filesystem              |
|  author:         Remy Card, Stephen Tweedie, etc.        |
|  srcversion:     ABC123DEF456...                         |
|  depends:        mbcache,jbd2,crc16                      |
|  intree:         Y                                       |
|  vermagic:       5.15.0 SMP mod_unload                   |
|  parm:           commit:int                              |
|                                                          |
|  Key fields:                                             |
|  - filename: Path to module file                         |
|  - depends: Required modules (dependencies)              |
|  - parm: Module parameters                               |
|                                                          |
+----------------------------------------------------------+
```

## Module Dependencies

```
+----------------------------------------------------------+
|                MODULE DEPENDENCIES                        |
+----------------------------------------------------------+
|                                                          |
|  Dependency File: /lib/modules/$(uname -r)/modules.dep   |
|                                                          |
|  Content Example:                                        |
|  kernel/fs/ext4/ext4.ko: kernel/fs/jbd2/jbd2.ko         |
|      kernel/fs/mbcache.ko kernel/lib/crc16.ko           |
|                                                          |
|  Interpretation:                                         |
|  ext4.ko depends on jbd2.ko, mbcache.ko, crc16.ko       |
|                                                          |
|  Dependency Tree:                                        |
|         ext4                                             |
|        / | \                                             |
|       /  |  \                                            |
|     jbd2 mbcache crc16                                   |
|                                                          |
|  depmod - Generate modules.dep                           |
|  $ sudo depmod -a                                        |
|  (Regenerates dependency information)                    |
|                                                          |
+----------------------------------------------------------+
```

## Module Configuration

### modprobe.conf

```
+----------------------------------------------------------+
|               MODULE CONFIGURATION                        |
+----------------------------------------------------------+
|                                                          |
|  Configuration Files:                                    |
|  /etc/modprobe.conf          (legacy)                    |
|  /etc/modprobe.d/*.conf      (modern)                    |
|                                                          |
|  Common Directives:                                      |
|                                                          |
|  1. alias - Create module alias                          |
|     alias eth0 e1000                                     |
|     (eth0 -> e1000 driver)                              |
|                                                          |
|  2. options - Set module parameters                      |
|     options snd-hda-intel power_save=1                   |
|                                                          |
|  3. install - Custom install command                     |
|     install module_name /sbin/custom_script.sh           |
|                                                          |
|  4. blacklist - Prevent module loading                   |
|     blacklist nouveau                                    |
|                                                          |
|  Example /etc/modprobe.d/blacklist-nouveau.conf:         |
|  +--------------------------------------------------+   |
|  | blacklist nouveau                                 |   |
|  | options nouveau modeset=0                         |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### Automatic Loading

```
+----------------------------------------------------------+
|              AUTOMATIC MODULE LOADING                     |
+----------------------------------------------------------+
|                                                          |
|  /etc/modules-load.d/*.conf                              |
|  Modules listed here load at boot                        |
|                                                          |
|  Example /etc/modules-load.d/mymodules.conf:             |
|  +--------------------------------------------------+   |
|  | # Load these modules at boot                      |   |
|  | loop                                              |   |
|  | vboxdrv                                           |   |
|  +--------------------------------------------------+   |
|                                                          |
|  udev - Dynamic device management                        |
|  - Detects hardware at boot                              |
|  - Loads appropriate modules automatically               |
|  - Rules in /etc/udev/rules.d/                           |
|                                                          |
|  initramfs - Initial RAM filesystem                      |
|  - Contains essential modules for boot                   |
|  - Loaded before root filesystem                         |
|  - Update: update-initramfs -u                           |
|                                                          |
+----------------------------------------------------------+
```

## Writing a Simple Kernel Module

```c
+----------------------------------------------------------+
|             SIMPLE KERNEL MODULE EXAMPLE                  |
+----------------------------------------------------------+

/* hello.c - Simple kernel module */
#include <linux/init.h>
#include <linux/module.h>
#include <linux/kernel.h>

MODULE_LICENSE("GPL");
MODULE_AUTHOR("Your Name");
MODULE_DESCRIPTION("A simple hello world module");
MODULE_VERSION("1.0");

/* Called when module is loaded */
static int __init hello_init(void) {
    printk(KERN_INFO "Hello, World!\n");
    return 0;  /* 0 = success */
}

/* Called when module is unloaded */
static void __exit hello_exit(void) {
    printk(KERN_INFO "Goodbye, World!\n");
}

module_init(hello_init);
module_exit(hello_exit);

/* Makefile */
obj-m += hello.o

all:
    make -C /lib/modules/$(shell uname -r)/build \
        M=$(PWD) modules

clean:
    make -C /lib/modules/$(shell uname -r)/build \
        M=$(PWD) clean

/* Build and test */
$ make
$ sudo insmod hello.ko
$ dmesg | tail -1
[12345.678901] Hello, World!
$ sudo rmmod hello
$ dmesg | tail -1
[12345.789012] Goodbye, World!
```

## Module Parameters

```c
+----------------------------------------------------------+
|                 MODULE PARAMETERS                         |
+----------------------------------------------------------+

/* Module with parameters */
#include <linux/moduleparam.h>

static int myint = 420;
static char *mystring = "default";

/* Declare parameters */
module_param(myint, int, S_IRUSR | S_IWUSR);
MODULE_PARM_DESC(myint, "An integer parameter");

module_param(mystring, charp, S_IRUSR);
MODULE_PARM_DESC(mystring, "A string parameter");

/* Usage */
$ sudo modprobe mymodule myint=100 mystring="hello"

/* View parameter values at runtime */
$ cat /sys/module/mymodule/parameters/myint
100

/* Parameter permissions:
   S_IRUSR - User read
   S_IWUSR - User write
   S_IRGRP - Group read
   S_IWGRP - Group write
*/
```

## Kernel Compilation

```
+----------------------------------------------------------+
|               KERNEL COMPILATION                          |
+----------------------------------------------------------+
|                                                          |
|  Steps to compile custom kernel:                         |
|                                                          |
|  1. Get source code:                                     |
|     $ wget https://kernel.org/.../linux-5.15.tar.xz      |
|     $ tar xf linux-5.15.tar.xz                           |
|     $ cd linux-5.15                                      |
|                                                          |
|  2. Configure:                                           |
|     $ make menuconfig    # Terminal-based config         |
|     or                                                   |
|     $ make xconfig       # GUI-based config              |
|     or                                                   |
|     $ make oldconfig     # Use existing .config          |
|                                                          |
|  3. Build:                                               |
|     $ make -j$(nproc)    # Compile (parallel)            |
|     $ make modules       # Compile modules               |
|                                                          |
|  4. Install:                                             |
|     $ sudo make modules_install                          |
|     $ sudo make install                                  |
|                                                          |
|  5. Update bootloader:                                   |
|     $ sudo update-grub   # Debian/Ubuntu                 |
|     or                                                   |
|     $ sudo grub2-mkconfig -o /boot/grub2/grub.cfg       |
|                                                          |
+----------------------------------------------------------+
```

## /proc and /sys Interfaces

```
+----------------------------------------------------------+
|              PROC AND SYS FILESYSTEMS                     |
+----------------------------------------------------------+
|                                                          |
|  /proc - Process and kernel information                  |
|  +--------------------------------------------------+   |
|  | /proc/modules    - Loaded modules (lsmod reads)   |   |
|  | /proc/cpuinfo    - CPU information                |   |
|  | /proc/meminfo    - Memory information             |   |
|  | /proc/version    - Kernel version                 |   |
|  | /proc/[pid]/     - Per-process information        |   |
|  +--------------------------------------------------+   |
|                                                          |
|  /sys - Kernel objects and parameters                    |
|  +--------------------------------------------------+   |
|  | /sys/module/     - Module parameters              |   |
|  | /sys/class/      - Device classes                 |   |
|  | /sys/devices/    - Device tree                    |   |
|  | /sys/block/      - Block devices                  |   |
|  | /sys/kernel/     - Kernel tunables                |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Examples:                                               |
|  $ cat /proc/version                                     |
|  Linux version 5.15.0-generic ...                        |
|                                                          |
|  $ cat /sys/module/ext4/parameters/commit               |
|  5                                                       |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **lsmod:** List loaded modules
2. **insmod:** Load module (no dependencies)
3. **modprobe:** Load module (with dependencies)
4. **rmmod:** Remove module
5. **modinfo:** Show module information
6. **depmod:** Generate dependency information

**Module Location:** /lib/modules/$(uname -r)/

**Configuration:** /etc/modprobe.d/*.conf

**Common Questions:**
- How to load/unload kernel modules?
- Difference between insmod and modprobe
- What are loadable kernel modules?
- How to view loaded modules?

## Summary

```
+----------------------------------------------------------+
|           LINUX KERNEL MODULES SUMMARY                    |
+----------------------------------------------------------+
|                                                          |
|  KERNEL MODULES (LKMs):                                  |
|  - Extend kernel functionality without reboot            |
|  - Located in /lib/modules/$(uname -r)/                  |
|  - File extension: .ko (kernel object)                   |
|                                                          |
|  COMMANDS:                                               |
|  - lsmod: List loaded modules                            |
|  - modprobe: Load/unload with dependencies               |
|  - insmod/rmmod: Low-level load/unload                   |
|  - modinfo: Module information                           |
|  - depmod: Update dependencies                           |
|                                                          |
|  CONFIGURATION:                                          |
|  - /etc/modprobe.d/*.conf: Module options                |
|  - /etc/modules-load.d/*.conf: Auto-load at boot         |
|                                                          |
|  KEY CONCEPTS:                                           |
|  - Dependencies resolved by modprobe                     |
|  - Modules can have parameters                           |
|  - Blacklist prevents loading                            |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **LKMs** allow extending kernel without reboot
2. **modprobe** is preferred over insmod (handles dependencies)
3. Modules stored in **/lib/modules/$(uname -r)/**
4. Configuration in **/etc/modprobe.d/**
5. **lsmod** shows currently loaded modules
6. **modinfo** displays module details and parameters
7. **blacklist** prevents unwanted modules from loading
8. **/proc** and **/sys** expose kernel information
