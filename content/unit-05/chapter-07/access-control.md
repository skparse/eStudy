---
title: "Access Control"
lastUpdated: "2026-02-10"
---

# Access Control

## Introduction to Access Control

**Access Control** is the process of granting or denying requests to access resources. It determines who can access what resources and what operations they can perform.

```
+----------------------------------------------------------+
|                    ACCESS CONTROL                         |
+----------------------------------------------------------+
|                                                          |
|   Subject                    Object                       |
|   (Who)                      (What)                       |
|  +-------+                  +-------+                     |
|  | User  |  --- Request --> | File  |                     |
|  |Process|      (Read)      |Device |                     |
|  +-------+                  +-------+                     |
|       |                         |                         |
|       +----------+--------------+                         |
|                  |                                        |
|          +----------------+                               |
|          | Access Control |                               |
|          |    Decision    |                               |
|          +----------------+                               |
|                  |                                        |
|          +-------+-------+                                |
|          |               |                                |
|        ALLOW          DENY                                |
|                                                          |
+----------------------------------------------------------+
```

## Access Control Components

### 1. Subjects (Active Entities)

```
Subjects - Who is requesting access:
+------------------+
| Users            | - Human users with accounts
| Processes        | - Programs executing on behalf of users
| Services         | - System services and daemons
| Threads          | - Execution units within processes
+------------------+
```

### 2. Objects (Passive Entities)

```
Objects - What is being accessed:
+------------------+
| Files            | - Data files, directories
| Devices          | - Printers, disks, network interfaces
| Memory           | - Memory segments, shared memory
| Processes        | - For inter-process control
| Network          | - Sockets, ports, connections
+------------------+
```

### 3. Operations (Actions)

```
Operations - What can be done:
+------------------+
| Read             | - View contents
| Write            | - Modify contents
| Execute          | - Run as program
| Delete           | - Remove object
| Create           | - Make new object
| Append           | - Add to object
+------------------+
```

## Access Control Models

### 1. Discretionary Access Control (DAC)

```
+----------------------------------------------------------+
|            DISCRETIONARY ACCESS CONTROL (DAC)             |
+----------------------------------------------------------+
|                                                          |
|  Owner of resource decides who can access it             |
|                                                          |
|      Owner (Alice)                                       |
|      +---------+                                         |
|      |  File   |                                         |
|      +---------+                                         |
|           |                                              |
|     Sets permissions                                     |
|           |                                              |
|     +-----+-----+-----+                                  |
|     |           |     |                                  |
|   Bob:R    Carol:RW  Dave:-                              |
|                                                          |
|  Owner has discretion over access                        |
|                                                          |
+----------------------------------------------------------+
```

**Characteristics:**
- Owner controls access to resources
- Access rights can be transferred
- Flexible but less secure
- Identity-based decisions

**UNIX Example:**
```
-rw-r--r-- 1 alice staff 1024 Jan 10 document.txt
 |  |  |
 |  |  +-- Others: read
 |  +----- Group (staff): read
 +-------- Owner (alice): read, write

chmod commands:
chmod 755 file    # rwxr-xr-x
chmod u+w file    # Add write for owner
chmod g-r file    # Remove read for group
chmod o= file     # Remove all for others
```

**Advantages:**
- Flexible
- Easy to understand
- Users control own resources

**Disadvantages:**
- Subject to Trojan horse attacks
- Difficult to ensure consistent policies
- No centralized control

### 2. Mandatory Access Control (MAC)

```
+----------------------------------------------------------+
|            MANDATORY ACCESS CONTROL (MAC)                 |
+----------------------------------------------------------+
|                                                          |
|  System enforces access based on security labels         |
|                                                          |
|     Subject Labels          Object Labels                |
|     +--------------+        +--------------+             |
|     | User: Alice  |        | File: Secret |             |
|     | Clearance:   |        | Class: Secret|             |
|     | SECRET       |        |              |             |
|     +--------------+        +--------------+             |
|            |                       |                     |
|            +----------+------------+                     |
|                       |                                  |
|               +--------------+                           |
|               | MAC Policy   |                           |
|               | Engine       |                           |
|               +--------------+                           |
|                       |                                  |
|              Check: Can SECRET                           |
|              user read SECRET file?                      |
|              YES - Allow                                 |
|                                                          |
+----------------------------------------------------------+
```

**Security Labels:**
```
Classification Levels (hierarchical):
+------------------------+
| TOP SECRET             | Highest
+------------------------+
| SECRET                 |
+------------------------+
| CONFIDENTIAL           |
+------------------------+
| UNCLASSIFIED           | Lowest
+------------------------+

Categories (compartments):
+-------------------+
| Nuclear           |
| Intelligence      |
| Military          |
| Financial         |
+-------------------+
```

**Bell-LaPadula Model (Confidentiality):**
```
+----------------------------------------------------------+
|              BELL-LaPADULA MODEL                          |
+----------------------------------------------------------+
|                                                          |
|  Simple Security Property ("No Read Up")                 |
|  - Subject can only READ objects at same or lower level  |
|                                                          |
|  *-Property ("No Write Down")                            |
|  - Subject can only WRITE to same or higher level        |
|                                                          |
|     TOP SECRET  +---------+                              |
|                 | Object  | <-- Can write                |
|     SECRET      +---------+                              |
|                 | Subject | <-- Current level            |
|                 +---------+                              |
|                 | Object  | <-- Can read                 |
|     CONFIDENTIAL+---------+                              |
|                                                          |
|  Goal: Prevent information leakage to lower levels       |
+----------------------------------------------------------+
```

**Biba Model (Integrity):**
```
+----------------------------------------------------------+
|                    BIBA MODEL                             |
+----------------------------------------------------------+
|                                                          |
|  Simple Integrity Property ("No Read Down")              |
|  - Subject can only READ objects at same or higher level |
|                                                          |
|  *-Integrity Property ("No Write Up")                    |
|  - Subject can only WRITE to same or lower level         |
|                                                          |
|     HIGH INTEGRITY +---------+                           |
|                    | Object  | <-- Can read              |
|     MEDIUM         +---------+                           |
|                    | Subject | <-- Current level         |
|                    +---------+                           |
|                    | Object  | <-- Can write             |
|     LOW INTEGRITY  +---------+                           |
|                                                          |
|  Goal: Prevent corruption from less trusted sources      |
+----------------------------------------------------------+
```

**Comparison:**
| Model | Property | Goal |
|-------|----------|------|
| Bell-LaPadula | No read up, No write down | Confidentiality |
| Biba | No read down, No write up | Integrity |

**Examples:**
- SELinux (Security-Enhanced Linux)
- AppArmor
- Windows Mandatory Integrity Control

### 3. Role-Based Access Control (RBAC)

```
+----------------------------------------------------------+
|            ROLE-BASED ACCESS CONTROL (RBAC)               |
+----------------------------------------------------------+
|                                                          |
|  Users --> Roles --> Permissions                          |
|                                                          |
|   Users:         Roles:           Permissions:           |
|  +--------+     +----------+     +---------------+       |
|  | Alice  |---->| Manager  |---->| Read reports  |       |
|  +--------+     +----------+     | Approve budget|       |
|                       |          +---------------+       |
|  +--------+           |                                  |
|  | Bob    |-----------+                                  |
|  +--------+                                              |
|                                                          |
|  +--------+     +----------+     +---------------+       |
|  | Carol  |---->| Employee |---->| Read own data |       |
|  +--------+     +----------+     | Submit request|       |
|  +--------+           |          +---------------+       |
|  | Dave   |-----------+                                  |
|  +--------+                                              |
|                                                          |
+----------------------------------------------------------+
```

**RBAC Components:**

```
+------------------------------------------+
|            RBAC MODEL                     |
+------------------------------------------+
|                                          |
|  USERS        ROLES        PERMISSIONS   |
|    |            |               |        |
|    |  User      |  Role         |        |
|    +--Assignment+-+Permission   |        |
|                   Assignment----+        |
|                                          |
|  SESSION: Active roles for user          |
|                                          |
+------------------------------------------+
```

**Role Hierarchy:**
```
                +---------------+
                |     Admin     |
                | (all rights)  |
                +---------------+
                   /         \
                  /           \
    +---------------+     +---------------+
    |   Manager     |     |  Developer    |
    +---------------+     +---------------+
         |                      |
    +---------------+     +---------------+
    |   Employee    |     |   Tester      |
    +---------------+     +---------------+
              \              /
               \            /
            +---------------+
            |    Intern     |
            | (basic rights)|
            +---------------+

Higher roles inherit permissions of lower roles
```

**Separation of Duties:**
```
Static Separation:
- User cannot be assigned conflicting roles
- Example: Cannot be both Requestor and Approver

Dynamic Separation:
- User cannot activate conflicting roles in same session
- Example: Can be Requestor OR Approver, not both at once

+------------------+------------------+
| Conflicting Roles                   |
+------------------+------------------+
| Accounts Payable | Accounts Receivable|
| Cashier          | Cash Auditor     |
| Purchase Request | Purchase Approve |
+------------------+------------------+
```

**Advantages:**
- Easier administration
- Principle of least privilege
- Separation of duties
- Scalable

### 4. Attribute-Based Access Control (ABAC)

```
+----------------------------------------------------------+
|         ATTRIBUTE-BASED ACCESS CONTROL (ABAC)             |
+----------------------------------------------------------+
|                                                          |
|  Access decision based on attributes of:                 |
|  - Subject (user attributes)                             |
|  - Object (resource attributes)                          |
|  - Environment (contextual attributes)                   |
|  - Action (requested operation)                          |
|                                                          |
|  Subject Attributes    Object Attributes                 |
|  +----------------+    +----------------+                |
|  | Role: Doctor  |    | Type: Medical  |                |
|  | Dept: Cardio  |    | Sensitivity:   |                |
|  | License: Y    |    |   High         |                |
|  +----------------+    +----------------+                |
|          |                    |                          |
|          +--------+-----------+                          |
|                   |                                      |
|          +--------+-----------+                          |
|          |                    |                          |
|  Environment          Action                             |
|  +----------------+   +----------------+                 |
|  | Time: 9am-5pm |   | Operation:     |                 |
|  | Location: Hosp|   |   Read         |                 |
|  | Device: Secure|   +----------------+                 |
|  +----------------+                                      |
|                                                          |
|  Policy: IF Subject.Role=Doctor AND                      |
|          Object.Type=Medical AND                         |
|          Environment.Location=Hospital                   |
|          THEN Allow Read                                 |
|                                                          |
+----------------------------------------------------------+
```

**ABAC Policy Example:**
```
Policy: Medical Records Access
+--------------------------------------------------+
| IF                                               |
|   Subject.role = "Doctor" AND                    |
|   Subject.department = Resource.department AND   |
|   Subject.hasLicense = true AND                  |
|   Environment.location = "Hospital" AND          |
|   Environment.time IN (6:00, 22:00) AND         |
|   Action = "Read"                                |
| THEN                                             |
|   PERMIT                                         |
+--------------------------------------------------+
```

## Access Control Comparison

| Feature | DAC | MAC | RBAC | ABAC |
|---------|-----|-----|------|------|
| Control | Owner | System | Admin | Policy |
| Flexibility | High | Low | Medium | Very High |
| Complexity | Low | Medium | Medium | High |
| Administration | Distributed | Central | Central | Central |
| Use Case | General | Military | Enterprise | Complex |

## Access Control Implementation

### Access Control List (ACL)

```
File: /home/alice/document.txt

ACL:
+------------------------+------------------------+
| Principal              | Permissions            |
+------------------------+------------------------+
| user:alice             | read, write, execute   |
| user:bob               | read                   |
| group:developers       | read, write            |
| group:others           | none                   |
+------------------------+------------------------+

Linux Extended ACL:
$ getfacl document.txt
# file: document.txt
# owner: alice
# group: developers
user::rwx
user:bob:r--
group::rw-
group:testers:r--
mask::rwx
other::---
```

### Capability-Based Access

```
Process Capabilities:
+--------------------------------+
| Process ID: 1234               |
| User: alice                    |
+--------------------------------+
| Capabilities:                  |
| +----------------------------+ |
| | Object    | Rights         | |
| +----------------------------+ |
| | File1     | Read, Write    | |
| | Printer1  | Print          | |
| | Socket    | Connect        | |
| +----------------------------+ |
+--------------------------------+
```

## Common Access Control Operations

```
+----------------------------------------------------------+
|              ACCESS CONTROL OPERATIONS                    |
+----------------------------------------------------------+
|                                                          |
|  AUTHENTICATION  -->  AUTHORIZATION  -->  AUDIT          |
|                                                          |
|  1. Who are you?   2. What can you do?  3. What did you? |
|     (Identity)        (Permissions)        (Logging)     |
|                                                          |
|  +-------------+   +---------------+   +--------------+  |
|  | Username    |   | Access Matrix |   | Log file     |  |
|  | Password    |   | Policies      |   | Timestamps   |  |
|  | Token       |   | Rules         |   | Actions      |  |
|  +-------------+   +---------------+   +--------------+  |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **DAC:** Owner controls access, flexible but vulnerable to Trojans
2. **MAC:** System enforces labels, used in military/government
3. **RBAC:** Roles group permissions, common in enterprises
4. **ABAC:** Attribute-based policies, most flexible

**Bell-LaPadula:** No Read Up, No Write Down (Confidentiality)
**Biba:** No Read Down, No Write Up (Integrity)

**Common Questions:**
- Compare DAC, MAC, RBAC
- Explain Bell-LaPadula model
- What is role hierarchy in RBAC?
- Difference between authentication and authorization

## Summary

```
+----------------------------------------------------------+
|                ACCESS CONTROL SUMMARY                     |
+----------------------------------------------------------+
|                                                          |
|  DAC: Owner-controlled, discretionary                    |
|       Example: UNIX file permissions                     |
|                                                          |
|  MAC: System-enforced labels, mandatory                  |
|       Example: SELinux, security classifications         |
|                                                          |
|  RBAC: Role-based permissions                            |
|       Example: Enterprise systems, databases             |
|                                                          |
|  ABAC: Attribute-based policies                          |
|       Example: Complex, context-aware systems            |
|                                                          |
|  Security Models:                                        |
|  - Bell-LaPadula: Confidentiality                        |
|  - Biba: Integrity                                       |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Access Control** determines who can access what resources
2. **DAC** gives owners control over their resources
3. **MAC** enforces system-wide security labels
4. **RBAC** assigns permissions through roles
5. **ABAC** uses multiple attributes for decisions
6. **Bell-LaPadula** protects confidentiality
7. **Biba** protects integrity
8. Choose model based on security requirements and complexity
