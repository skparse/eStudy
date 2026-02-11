---
title: "Protection Mechanisms"
lastUpdated: "2026-02-10"
---

# Protection Mechanisms

## Introduction to Protection

**Protection** refers to mechanisms for controlling access of programs, processes, or users to resources defined by a computer system.

```
+----------------------------------------------------------+
|                    PROTECTION GOALS                       |
+----------------------------------------------------------+
|                                                          |
|  1. PREVENT unauthorized access to resources             |
|  2. ENSURE programs use resources only as intended       |
|  3. DETECT and CORRECT errors in access rights           |
|  4. IMPROVE system reliability and security              |
|                                                          |
+----------------------------------------------------------+
```

## Protection vs Security

| Aspect | Protection | Security |
|--------|-----------|----------|
| Focus | Internal threats | External threats |
| Scope | Access control within system | Defense against attacks |
| Mechanism | Hardware/OS support | Encryption, authentication |
| Goal | Correct resource usage | Prevent malicious access |

```
+------------------------+    +------------------------+
|      PROTECTION        |    |       SECURITY         |
+------------------------+    +------------------------+
| - Access rights        |    | - Authentication       |
| - Domain enforcement   |    | - Encryption           |
| - Capability lists     |    | - Firewalls            |
| - Access matrix        |    | - Intrusion detection  |
+------------------------+    +------------------------+
         |                              |
         +------------------------------+
                      |
              Secure System
```

## Protection Domains

A **protection domain** specifies the resources a process may access and what operations it can perform.

### Domain Structure

```
+----------------------------------------------------------+
|                   PROTECTION DOMAIN                       |
+----------------------------------------------------------+
|                                                          |
|  Domain = Set of (Object, Access Rights) pairs           |
|                                                          |
|  Domain D1: {(File1, {read}), (File2, {read,write}),    |
|              (Printer1, {print})}                        |
|                                                          |
|  Domain D2: {(File2, {read}), (File3, {execute}),       |
|              (Memory[0-100], {read,write})}              |
|                                                          |
+----------------------------------------------------------+
```

### Domain Visualization

```
+------------+     +------------+     +------------+
|  Domain 1  |     |  Domain 2  |     |  Domain 3  |
+------------+     +------------+     +------------+
| File1: R   |     | File2: R   |     | File3: RWX |
| File2: RW  |     | File3: X   |     | Printer: P |
| Printer: P |     | Mem: RW    |     | Network: S |
+------------+     +------------+     +------------+

Process can operate in one domain at a time
May switch domains during execution
```

### Domain Implementation

#### 1. User-based Domain

```
Each user = One domain

User Alice:              User Bob:
+---------------+        +---------------+
| Domain_Alice  |        | Domain_Bob    |
+---------------+        +---------------+
| /home/alice/* |        | /home/bob/*   |
| /shared/* (R) |        | /shared/* (R) |
| Printer1      |        | Printer2      |
+---------------+        +---------------+
```

#### 2. Process-based Domain

```
Each process = One domain

Process P1:              Process P2:
+---------------+        +---------------+
| Domain_P1     |        | Domain_P2     |
+---------------+        +---------------+
| File1: RW     |        | File2: R      |
| File2: R      |        | File3: RWX    |
| Memory: RW    |        | Socket: RW    |
+---------------+        +---------------+
```

#### 3. Procedure-based Domain

```
Each procedure = One domain (Most granular)

+------------+  +------------+  +------------+
| Procedure1 |  | Procedure2 |  | Procedure3 |
+------------+  +------------+  +------------+
| Stack: RW  |  | Heap: RW   |  | File: R    |
| Local vars |  | Alloc mem  |  | Config     |
+------------+  +------------+  +------------+
```

### UNIX Domain Example

```
UNIX uses User ID (UID) + Group ID (GID) for domains

User logged in: UID = 1000, GID = 100

+------------------------------------------+
|              UNIX Domain                  |
+------------------------------------------+
| Files owned by UID 1000: Full access     |
| Files in GID 100: Group permissions      |
| Other files: World permissions           |
| Setuid programs: Switch to file owner    |
+------------------------------------------+

Domain switching via setuid:
+----------+        +-----------+
| UID 1000 | ---->  | UID 0     |
| (User)   | setuid | (Root)    |
+----------+ passwd +-----------+
```

## Access Matrix

The **access matrix** is a model that describes protection in systems. It specifies rights each domain has over each object.

### Access Matrix Structure

```
                        OBJECTS
                 File1  File2  File3  Printer  Memory
              +------+------+------+--------+--------+
   Domain1   | R    | RW   |      | Print  |        |
   (User A)  +------+------+------+--------+--------+
   Domain2   |      | R    | X    |        | RW     |
D  (User B)  +------+------+------+--------+--------+
O  Domain3   | RW   |      | RWX  | Print  |        |
M  (User C)  +------+------+------+--------+--------+
A  Domain4   |      |      |      |        | R      |
I  (Guest)   +------+------+------+--------+--------+
N
S   R = Read, W = Write, X = Execute
```

### Access Matrix with Domain Switching

```
                        OBJECTS                    DOMAINS
                 File1  File2  Printer  |  D1    D2    D3
              +------+------+--------+  +-----+-----+-----+
   Domain1   | RW   |      | Print  |  |     |Switch|     |
              +------+------+--------+  +-----+-----+-----+
   Domain2   |      | RW   |        |  |     |     |Switch|
              +------+------+--------+  +-----+-----+-----+
   Domain3   | R    |      |        |  |Switch|    |     |
              +------+------+--------+  +-----+-----+-----+

Switch = Permission to switch to that domain
```

### Operations on Access Matrix

```
+----------------------------------------------------------+
|           ACCESS MATRIX OPERATIONS                        |
+----------------------------------------------------------+
|                                                          |
|  1. CREATE object - Add column to matrix                 |
|  2. DELETE object - Remove column from matrix            |
|  3. CREATE domain - Add row to matrix                    |
|  4. DELETE domain - Remove row from matrix               |
|  5. GRANT right   - Insert right in matrix[i,j]          |
|  6. REVOKE right  - Remove right from matrix[i,j]        |
|  7. SWITCH        - Change process domain                |
|                                                          |
+----------------------------------------------------------+
```

## Access Matrix Implementation

### 1. Global Table

```
+----------------------------------+
|         GLOBAL TABLE             |
+----------------------------------+
| Domain  | Object  | Rights       |
+----------------------------------+
| D1      | File1   | Read         |
| D1      | File2   | Read, Write  |
| D1      | Printer | Print        |
| D2      | File2   | Read         |
| D2      | File3   | Execute      |
| D3      | File1   | Read, Write  |
| ...     | ...     | ...          |
+----------------------------------+

Simple but:
- Large table
- Slow search
- Difficult to group rights
```

### 2. Access Control Lists (ACL)

Store rights by **object** (column of access matrix).

```
File1 ACL:                    File2 ACL:
+------------------+          +------------------+
| Domain | Rights  |          | Domain | Rights  |
+------------------+          +------------------+
| D1     | R       |          | D1     | RW      |
| D3     | RW      |          | D2     | R       |
+------------------+          +------------------+

Stored with each object
Easy to determine who can access object
```

```
UNIX File ACL Example:

-rw-r--r-- 1 alice users 1024 Jan 10 file.txt
     |  |  |
     |  |  +-- Others: read
     |  +----- Group (users): read
     +-------- Owner (alice): read, write

Extended ACL:
+------------------------+
| user::rw-              |
| user:bob:r--           |
| group::r--             |
| group:developers:rw-   |
| mask::rw-              |
| other::r--             |
+------------------------+
```

### 3. Capability Lists

Store rights by **domain** (row of access matrix).

```
Domain D1 Capabilities:        Domain D2 Capabilities:
+----------------------+       +----------------------+
| Object  | Rights     |       | Object  | Rights     |
+----------------------+       +----------------------+
| File1   | Read       |       | File2   | Read       |
| File2   | Read,Write |       | File3   | Execute    |
| Printer | Print      |       | Memory  | Read,Write |
+----------------------+       +----------------------+

Each domain holds list of capabilities
Like unforgeable tickets or keys
```

```
Capability Structure:
+------------------+------------------+
|  Object Pointer  |  Access Rights   |
+------------------+------------------+
|     File1        |  R (0001)        |
+------------------+------------------+
|     File2        |  RW (0011)       |
+------------------+------------------+

Capabilities must be protected from tampering:
1. Store in kernel space
2. Encrypt with system key
3. Use hardware tags
```

### ACL vs Capability Lists

| Feature | Access Control List | Capability List |
|---------|-------------------|-----------------|
| Stored with | Object | Domain/Process |
| Answers | Who can access this? | What can I access? |
| Revocation | Easy (modify object) | Difficult |
| Transfer | N/A | Can share capabilities |
| Protection | System controls | Must prevent forgery |
| Example | UNIX permissions | POSIX capabilities |

## Capability-Based Systems

### Capability Representation

```
+------------------------------------------------+
|              CAPABILITY FORMAT                  |
+------------------------------------------------+
| Object ID | Type | Rights | Unique ID (optional)|
+------------------------------------------------+
|  32 bits  | 8b   | 16 bits|     32 bits        |
+------------------------------------------------+

Rights bits:
  Bit 0: Read
  Bit 1: Write
  Bit 2: Execute
  Bit 3: Delete
  Bit 4: Copy capability
  Bit 5: Transfer ownership
  ...
```

### Operations on Capabilities

```
1. CREATE capability
   - System creates new capability for object
   - Returns capability to process

2. COPY capability
   - Process duplicates its capability
   - May restrict rights (never expand)

3. TRANSFER capability
   - Pass capability to another process
   - Sender may lose capability

4. REVOKE capability
   - Object owner invalidates capabilities
   - Challenge: distributed revocation
```

### Linux Capabilities

```
Traditional UNIX:
+------------------+     +------------------+
|  Normal User     | vs  |  Root (UID 0)    |
|  Limited rights  |     |  ALL rights      |
+------------------+     +------------------+

Linux Capabilities divide root powers:

CAP_CHOWN        - Change file ownership
CAP_DAC_OVERRIDE - Bypass file permissions
CAP_KILL         - Send signals to any process
CAP_NET_BIND_SERVICE - Bind to ports < 1024
CAP_NET_RAW      - Use RAW sockets
CAP_SYS_ADMIN    - Various admin operations
CAP_SYS_BOOT     - Reboot system

Example: Web server needs only CAP_NET_BIND_SERVICE
         Not full root access
```

## Protection Rings

**Protection rings** provide hierarchical privilege levels.

```
+--------------------------------------------------+
|                  PROTECTION RINGS                 |
+--------------------------------------------------+
|                                                  |
|        +--------------------------------+        |
|        |     Ring 0: Kernel             |        |
|        |     (Most privileged)          |        |
|        |  +------------------------+    |        |
|        |  |  Ring 1: Device        |    |        |
|        |  |  Drivers               |    |        |
|        |  |  +-----------------+   |    |        |
|        |  |  | Ring 2: System  |   |    |        |
|        |  |  | Services        |   |    |        |
|        |  |  | +-----------+   |   |    |        |
|        |  |  | | Ring 3:   |   |   |    |        |
|        |  |  | | User Apps |   |   |    |        |
|        |  |  | | (Least    |   |   |    |        |
|        |  |  | | privilege)|   |   |    |        |
|        |  |  | +-----------+   |   |    |        |
|        |  |  +-----------------+   |    |        |
|        |  +------------------------+    |        |
|        +--------------------------------+        |
|                                                  |
+--------------------------------------------------+

Inner rings can access outer ring resources
Outer rings cannot access inner ring resources
```

### Intel x86 Protection

```
x86 CPUs provide 4 privilege levels (Rings 0-3):

Ring 0: Kernel mode
  - All instructions allowed
  - Direct hardware access
  - Memory management

Ring 3: User mode
  - Restricted instructions
  - Memory protection enforced
  - System calls to access kernel

Most OS use only Ring 0 and Ring 3
```

## Principle of Least Privilege

```
+----------------------------------------------------------+
|            PRINCIPLE OF LEAST PRIVILEGE                   |
+----------------------------------------------------------+
|                                                          |
|  Programs should be granted only the minimum privileges  |
|  necessary to complete their tasks.                      |
|                                                          |
|  +----------------+        +----------------+            |
|  |  Bad Practice  |        | Good Practice  |            |
|  +----------------+        +----------------+            |
|  | Web server     |        | Web server     |            |
|  | runs as root   |        | runs as www    |            |
|  | ALL privileges |        | LIMITED rights |            |
|  +----------------+        +----------------+            |
|                                                          |
|  Benefits:                                               |
|  - Limits damage from compromised programs               |
|  - Reduces attack surface                                |
|  - Contains security breaches                            |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **Protection Domain:** Set of (object, access rights) pairs
2. **Access Matrix:** Conceptual model; rows=domains, columns=objects
3. **ACL:** Rights stored with object; easy revocation
4. **Capability:** Rights stored with domain; unforgeable ticket
5. **Protection Rings:** Hierarchical privilege levels (Ring 0 = kernel)
6. **Least Privilege:** Grant minimum necessary rights

**Common Questions:**
- Explain access matrix and its implementation
- Compare ACL vs Capability lists
- What is principle of least privilege?
- Explain protection domains

## Summary

```
+----------------------------------------------------------+
|               PROTECTION MECHANISMS                       |
+----------------------------------------------------------+
|                                                          |
|  Domain: Collection of access rights                     |
|  Access Matrix: Rights[domain][object]                   |
|                                                          |
|  Implementations:                                        |
|  +----------------+  +----------------+                  |
|  | ACL            |  | Capabilities   |                  |
|  | Per-object     |  | Per-domain     |                  |
|  | Easy revoke    |  | Transferable   |                  |
|  +----------------+  +----------------+                  |
|                                                          |
|  Protection Rings: Ring 0 (kernel) to Ring 3 (user)      |
|  Least Privilege: Minimum necessary rights               |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Protection** controls access to system resources
2. **Domains** define what resources a process can access
3. **Access matrix** is the conceptual model for protection
4. **ACL** stores rights per object, easy to revoke access
5. **Capabilities** store rights per domain, transferable
6. **Protection rings** provide hierarchical privilege levels
7. **Principle of least privilege** limits potential damage
