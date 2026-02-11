---
title: "Windows System Components"
lastUpdated: "2026-02-10"
---

# Windows System Components

## Windows Services

**Windows Services** are long-running executables that perform specific functions and can be started automatically at system boot.

```
+----------------------------------------------------------+
|                   WINDOWS SERVICES                        |
+----------------------------------------------------------+
|                                                          |
|  Characteristics:                                        |
|  - Run in background without user interaction            |
|  - Can start before user logs in                         |
|  - Run under special accounts (LocalSystem, etc.)        |
|  - Controlled by Service Control Manager (SCM)           |
|                                                          |
|  Service States:                                         |
|  +--------------------------------------------------+   |
|  | Running      | Service is executing               |   |
|  | Stopped      | Service is not running             |   |
|  | Paused       | Service temporarily suspended      |   |
|  | Start Pending| Service is starting                |   |
|  | Stop Pending | Service is stopping                |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Startup Types:                                          |
|  +--------------------------------------------------+   |
|  | Automatic    | Starts at system boot              |   |
|  | Automatic    | Starts when triggered              |   |
|  | (Delayed)    |                                    |   |
|  | Manual       | Starts on demand                   |   |
|  | Disabled     | Cannot be started                  |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### Service Control Manager (SCM)

```
+----------------------------------------------------------+
|            SERVICE CONTROL MANAGER (SCM)                  |
+----------------------------------------------------------+
|                                                          |
|  SCM (services.exe) manages all Windows services         |
|                                                          |
|  Functions:                                              |
|  +--------------------------------------------------+   |
|  | - Start, stop, pause services                     |   |
|  | - Query service status                            |   |
|  | - Enumerate services                              |   |
|  | - Configure service startup                       |   |
|  | - Handle service failures                         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Service Database: HKEY_LOCAL_MACHINE\SYSTEM\            |
|                    CurrentControlSet\Services            |
|                                                          |
|  Management Tools:                                       |
|  - services.msc (GUI)                                    |
|  - sc.exe (command line)                                 |
|  - PowerShell: Get-Service, Start-Service               |
|                                                          |
|  Example Commands:                                       |
|  +--------------------------------------------------+   |
|  | sc query                  | List all services     |   |
|  | sc query wuauserv         | Query specific service|   |
|  | sc start wuauserv         | Start service         |   |
|  | sc stop wuauserv          | Stop service          |   |
|  | sc config wuauserv start= auto | Set startup     |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### svchost.exe

```
+----------------------------------------------------------+
|                     SVCHOST.EXE                           |
+----------------------------------------------------------+
|                                                          |
|  Generic host process for services running from DLLs     |
|                                                          |
|  Why Multiple svchost.exe?                               |
|  - Many services implemented as DLLs                     |
|  - DLLs need host process to run                         |
|  - Grouped by service type for isolation                 |
|                                                          |
|  Service Groups:                                         |
|  +--------------------------------------------------+   |
|  | svchost.exe -k netsvcs    | Network services     |   |
|  | svchost.exe -k LocalService | Local services     |   |
|  | svchost.exe -k NetworkService | Network service |   |
|  | svchost.exe -k LocalSystemNetworkRestricted      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  View which services each svchost hosts:                 |
|  > tasklist /svc /fi "imagename eq svchost.exe"         |
|                                                          |
|  Modern Windows (10/11):                                 |
|  - Services run in individual svchost processes          |
|  - Better isolation and reliability                      |
|                                                          |
+----------------------------------------------------------+
```

## Windows Registry

```
+----------------------------------------------------------+
|                   WINDOWS REGISTRY                        |
+----------------------------------------------------------+
|                                                          |
|  Hierarchical database storing configuration settings    |
|                                                          |
|  Root Keys (Hives):                                      |
|  +--------------------------------------------------+   |
|  | HKEY_CLASSES_ROOT  | File associations, COM        |   |
|  | (HKCR)             | (Merged from HKLM and HKCU)   |   |
|  +--------------------------------------------------+   |
|  | HKEY_CURRENT_USER  | Current user settings         |   |
|  | (HKCU)             |                               |   |
|  +--------------------------------------------------+   |
|  | HKEY_LOCAL_MACHINE | System-wide settings          |   |
|  | (HKLM)             |                               |   |
|  +--------------------------------------------------+   |
|  | HKEY_USERS         | All user profiles             |   |
|  | (HKU)              |                               |   |
|  +--------------------------------------------------+   |
|  | HKEY_CURRENT_CONFIG| Current hardware profile      |   |
|  | (HKCC)             |                               |   |
|  +--------------------------------------------------+   |
|                                                          |
|  HKLM Structure:                                         |
|  HKEY_LOCAL_MACHINE                                      |
|  +-- HARDWARE        (Hardware configuration)            |
|  +-- SAM             (Security Accounts Manager)         |
|  +-- SECURITY        (Security settings)                 |
|  +-- SOFTWARE        (Installed software)                |
|  +-- SYSTEM          (System configuration)              |
|      +-- CurrentControlSet                               |
|          +-- Control                                     |
|          +-- Services                                    |
|                                                          |
+----------------------------------------------------------+
```

### Registry Data Types

```
+----------------------------------------------------------+
|                REGISTRY DATA TYPES                        |
+----------------------------------------------------------+
|                                                          |
|  +--------------------------------------------------+   |
|  | REG_SZ           | String                         |   |
|  | REG_EXPAND_SZ    | Expandable string (%PATH%)     |   |
|  | REG_MULTI_SZ     | Multi-string                   |   |
|  | REG_DWORD        | 32-bit number                  |   |
|  | REG_QWORD        | 64-bit number                  |   |
|  | REG_BINARY       | Binary data                    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Registry Tools:                                         |
|  - regedit.exe (GUI editor)                              |
|  - reg.exe (command line)                                |
|  - PowerShell: Get-ItemProperty, Set-ItemProperty       |
|                                                          |
|  Example Commands:                                       |
|  +--------------------------------------------------+   |
|  | reg query HKLM\SOFTWARE\Microsoft                 |   |
|  | reg add HKLM\SOFTWARE\Test /v Value /t REG_SZ    |   |
|  |         /d "data"                                 |   |
|  | reg delete HKLM\SOFTWARE\Test /v Value           |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Registry Files (Hives):                                 |
|  - C:\Windows\System32\config\                           |
|    - SAM, SECURITY, SOFTWARE, SYSTEM                     |
|  - C:\Users\<user>\NTUSER.DAT (per-user)                 |
|                                                          |
+----------------------------------------------------------+
```

## Dynamic Link Libraries (DLLs)

```
+----------------------------------------------------------+
|            DYNAMIC LINK LIBRARIES (DLLs)                  |
+----------------------------------------------------------+
|                                                          |
|  DLLs contain code and data shared by multiple programs  |
|                                                          |
|  Benefits:                                               |
|  +--------------------------------------------------+   |
|  | Memory efficiency | Shared code in memory         |   |
|  | Modularity       | Separate components            |   |
|  | Easy updates     | Update DLL without recompile   |   |
|  | Code reuse       | Common functionality           |   |
|  +--------------------------------------------------+   |
|                                                          |
|  DLL Loading:                                            |
|  +--------------------------------------------------+   |
|  | Application     |                                 |   |
|  |     |           |                                 |   |
|  |     | LoadLibrary() or implicit                   |   |
|  |     v           |                                 |   |
|  | +----------+    |                                 |   |
|  | | DLL      |    |                                 |   |
|  | +----------+    |                                 |   |
|  |     |           |                                 |   |
|  |     | GetProcAddress()                            |   |
|  |     v           |                                 |   |
|  | Call function   |                                 |   |
|  +--------------------------------------------------+   |
|                                                          |
|  DLL Search Order:                                       |
|  1. Known DLLs (pre-loaded)                              |
|  2. Application directory                                |
|  3. System directory (C:\Windows\System32)               |
|  4. Windows directory (C:\Windows)                       |
|  5. Current directory                                    |
|  6. PATH directories                                     |
|                                                          |
+----------------------------------------------------------+
```

### Important System DLLs

```
+----------------------------------------------------------+
|               IMPORTANT SYSTEM DLLs                       |
+----------------------------------------------------------+
|                                                          |
|  +--------------------------------------------------+   |
|  | NTDLL.DLL      | Native API, system call interface|   |
|  | KERNEL32.DLL   | Core Windows functions           |   |
|  | USER32.DLL     | User interface functions         |   |
|  | GDI32.DLL      | Graphics Device Interface        |   |
|  | ADVAPI32.DLL   | Advanced API (registry, security)|   |
|  | SHELL32.DLL    | Shell functions                  |   |
|  | MSVCRT.DLL     | C Runtime library                |   |
|  | OLE32.DLL      | COM/OLE functions                |   |
|  | RPCRT4.DLL     | RPC runtime                      |   |
|  | COMCTL32.DLL   | Common controls                  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  API Call Flow:                                          |
|  +--------------------------------------------------+   |
|  | Application calls CreateFile()                    |   |
|  |     |                                             |   |
|  |     v                                             |   |
|  | KERNEL32.DLL                                      |   |
|  |     |                                             |   |
|  |     v                                             |   |
|  | NTDLL.DLL (NtCreateFile)                          |   |
|  |     |                                             |   |
|  |     v                                             |   |
|  | System call to kernel                             |   |
|  |     |                                             |   |
|  |     v                                             |   |
|  | NTOSKRNL.EXE                                      |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Windows Executive Managers

### Process Manager

```
+----------------------------------------------------------+
|                   PROCESS MANAGER                         |
+----------------------------------------------------------+
|                                                          |
|  Manages processes and threads                           |
|                                                          |
|  Process Components:                                     |
|  +--------------------------------------------------+   |
|  | EPROCESS         | Executive process structure    |   |
|  | PEB              | Process Environment Block      |   |
|  | Address space    | Virtual memory                 |   |
|  | Handle table     | Object handles                 |   |
|  | Token            | Security context               |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Thread Components:                                      |
|  +--------------------------------------------------+   |
|  | ETHREAD          | Executive thread structure     |   |
|  | TEB              | Thread Environment Block       |   |
|  | Kernel stack     | Kernel mode stack              |   |
|  | User stack       | User mode stack                |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Process Creation:                                       |
|  1. CreateProcess() API call                             |
|  2. Open image file                                      |
|  3. Create process object                                |
|  4. Create initial thread                                |
|  5. Notify Windows subsystem                             |
|  6. Start thread execution                               |
|                                                          |
+----------------------------------------------------------+
```

### Memory Manager

```
+----------------------------------------------------------+
|                   MEMORY MANAGER                          |
+----------------------------------------------------------+
|                                                          |
|  Responsibilities:                                       |
|  +--------------------------------------------------+   |
|  | Virtual Memory   | Address space management       |   |
|  | Paging           | Page in/out                    |   |
|  | Working Set      | Resident pages                 |   |
|  | Memory Pools     | Kernel allocations             |   |
|  | Section Objects  | Shared memory, file mapping    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Memory Types:                                           |
|  +--------------------------------------------------+   |
|  | Private Memory   | Process-specific               |   |
|  | Shared Memory    | Memory-mapped files, sections  |   |
|  | Paged Pool       | Pageable kernel memory         |   |
|  | Non-paged Pool   | Always in physical memory      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Page States:                                            |
|  +--------------------------------------------------+   |
|  | Free             | Available for allocation       |   |
|  | Reserved         | Reserved, not committed        |   |
|  | Committed        | Backed by page file/memory     |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### I/O Manager

```
+----------------------------------------------------------+
|                     I/O MANAGER                           |
+----------------------------------------------------------+
|                                                          |
|  Manages all I/O operations in Windows                   |
|                                                          |
|  I/O Request Packet (IRP):                               |
|  +--------------------------------------------------+   |
|  | +--------------------------------------------+    |   |
|  | |                IRP HEADER                  |    |   |
|  | | - Major function code (IRP_MJ_READ, etc.)  |    |   |
|  | | - Minor function code                      |    |   |
|  | | - I/O status block                         |    |   |
|  | | - User buffer                              |    |   |
|  | +--------------------------------------------+    |   |
|  | |              IO_STACK_LOCATION             |    |   |
|  | | (One per driver in stack)                  |    |   |
|  | +--------------------------------------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  I/O Flow:                                               |
|  +--------------------------------------------------+   |
|  | Application (ReadFile)                            |   |
|  |       |                                           |   |
|  |       v                                           |   |
|  | I/O Manager creates IRP                           |   |
|  |       |                                           |   |
|  |       v                                           |   |
|  | File System Driver                                |   |
|  |       |                                           |   |
|  |       v                                           |   |
|  | Volume Manager                                    |   |
|  |       |                                           |   |
|  |       v                                           |   |
|  | Disk Driver                                       |   |
|  |       |                                           |   |
|  |       v                                           |   |
|  | Hardware                                          |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### Object Manager

```
+----------------------------------------------------------+
|                   OBJECT MANAGER                          |
+----------------------------------------------------------+
|                                                          |
|  Manages kernel objects consistently                     |
|                                                          |
|  Functions:                                              |
|  +--------------------------------------------------+   |
|  | - Create and delete objects                       |   |
|  | - Manage object names                             |   |
|  | - Track object references                         |   |
|  | - Enforce security                                |   |
|  | - Handle management                               |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Handle Table:                                           |
|  +--------------------------------------------------+   |
|  | Process Handle Table                              |   |
|  | +------+--------------------------------+         |   |
|  | |Handle| Object Pointer | Access Rights |         |   |
|  | +------+--------------------------------+         |   |
|  | | 0x4  | 0xFFFF8000... | READ,WRITE     |         |   |
|  | | 0x8  | 0xFFFF8000... | READ           |         |   |
|  | | 0xC  | 0xFFFF8000... | ALL_ACCESS     |         |   |
|  | +------+--------------------------------+         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Object Namespace (\):                                   |
|  +--------------------------------------------------+   |
|  | \Device\HarddiskVolume1                           |   |
|  | \Device\Tcp                                       |   |
|  | \BaseNamedObjects\MyMutex                         |   |
|  | \Sessions\1\BaseNamedObjects\MyEvent              |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Windows Driver Model

```
+----------------------------------------------------------+
|                WINDOWS DRIVER MODEL                       |
+----------------------------------------------------------+
|                                                          |
|  Driver Types:                                           |
|  +--------------------------------------------------+   |
|  | Kernel-mode drivers                               |   |
|  | - Run in Ring 0                                   |   |
|  | - Full hardware access                            |   |
|  | - Can crash system                                |   |
|  +--------------------------------------------------+   |
|  | User-mode drivers (UMDF)                          |   |
|  | - Run in Ring 3                                   |   |
|  | - Limited access                                  |   |
|  | - Safer, isolated crashes                         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Driver Stack:                                           |
|  +--------------------------------------------------+   |
|  | +--------------------------------------------+    |   |
|  | |         Upper Filter Drivers               |    |   |
|  | +--------------------------------------------+    |   |
|  | |         Function Driver                    |    |   |
|  | +--------------------------------------------+    |   |
|  | |         Lower Filter Drivers               |    |   |
|  | +--------------------------------------------+    |   |
|  | |         Bus Driver                         |    |   |
|  | +--------------------------------------------+    |   |
|  | |         Hardware                           |    |   |
|  | +--------------------------------------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Driver Frameworks:                                      |
|  - WDM (Windows Driver Model) - Legacy                   |
|  - KMDF (Kernel-Mode Driver Framework) - Recommended     |
|  - UMDF (User-Mode Driver Framework) - Safest            |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **SCM (services.exe):** Manages Windows services
2. **svchost.exe:** Hosts DLL-based services
3. **Registry:** HKLM for system, HKCU for user settings
4. **DLLs:** Shared code libraries loaded at runtime
5. **IRP:** I/O Request Packet used for I/O operations
6. **Handle Table:** Maps handles to kernel objects

**Common Questions:**
- What is the Windows Registry?
- Explain Service Control Manager
- What is svchost.exe?
- How does the I/O Manager work?

## Summary

```
+----------------------------------------------------------+
|         WINDOWS SYSTEM COMPONENTS SUMMARY                 |
+----------------------------------------------------------+
|                                                          |
|  SERVICES:                                               |
|  - Managed by SCM (services.exe)                         |
|  - svchost.exe hosts DLL services                        |
|  - Startup types: Automatic, Manual, Disabled            |
|                                                          |
|  REGISTRY:                                               |
|  - HKLM: System-wide settings                            |
|  - HKCU: User-specific settings                          |
|  - Stores configuration and settings                     |
|                                                          |
|  DLLs:                                                   |
|  - Shared code libraries                                 |
|  - Loaded dynamically at runtime                         |
|  - NTDLL, KERNEL32, USER32 are key DLLs                  |
|                                                          |
|  EXECUTIVE MANAGERS:                                     |
|  - Process Manager: Processes and threads                |
|  - Memory Manager: Virtual memory                        |
|  - I/O Manager: I/O operations via IRPs                  |
|  - Object Manager: Kernel objects                        |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Windows Services** run in background, managed by SCM
2. **svchost.exe** hosts multiple DLL-based services
3. **Registry** is hierarchical database for configuration
4. **DLLs** provide shared code and functionality
5. **NTDLL.DLL** bridges user mode to kernel mode
6. **I/O Manager** uses IRPs for all I/O operations
7. **Object Manager** provides uniform object handling
8. **WDM/KMDF/UMDF** are driver development frameworks
