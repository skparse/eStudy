---
title: "Distributed File Systems"
lastUpdated: "2026-02-10"
---

# Distributed File Systems

## Introduction to Distributed File Systems

A **Distributed File System (DFS)** allows users to access files stored on remote servers as if they were local files.

```
+----------------------------------------------------------+
|           DISTRIBUTED FILE SYSTEM OVERVIEW                |
+----------------------------------------------------------+
|                                                          |
|  Local File System:         Distributed File System:     |
|  +------------+             +------------+               |
|  |   Client   |             |  Client 1  |               |
|  |  +------+  |             |   |        |               |
|  |  | File |  |             +---+--------+               |
|  |  +------+  |                 |                        |
|  +------------+                 |                        |
|  Files on local disk            | Network                |
|                                 |                        |
|                             +---+--------+               |
|                             |  Server    |               |
|                             |  +------+  |               |
|                             |  | Files|  |               |
|                             |  +------+  |               |
|                             +------------+               |
|                             Files accessed transparently |
|                                                          |
+----------------------------------------------------------+
```

## DFS Requirements

```
+----------------------------------------------------------+
|              DFS REQUIREMENTS                             |
+----------------------------------------------------------+
|                                                          |
|  1. TRANSPARENCY                                         |
|     - Access transparency: Same API as local files       |
|     - Location transparency: Path independent of server  |
|     - Migration transparency: Files can move             |
|                                                          |
|  2. PERFORMANCE                                          |
|     - Caching for fast access                            |
|     - Minimal network overhead                           |
|                                                          |
|  3. SCALABILITY                                          |
|     - Handle many clients and files                      |
|     - Distribute load                                    |
|                                                          |
|  4. RELIABILITY                                          |
|     - Data not lost on failures                          |
|     - Replication for availability                       |
|                                                          |
|  5. CONSISTENCY                                          |
|     - Multiple clients see consistent data               |
|     - Handle concurrent updates                          |
|                                                          |
+----------------------------------------------------------+
```

## Network File System (NFS)

```
+----------------------------------------------------------+
|              NETWORK FILE SYSTEM (NFS)                    |
+----------------------------------------------------------+
|                                                          |
|  Developed by Sun Microsystems (1984)                    |
|  Most widely used DFS in Unix/Linux                      |
|                                                          |
|  Architecture:                                           |
|  +--------------------------------------------------+   |
|  |   CLIENT                    |      SERVER         |   |
|  | +-------------+             |  +-------------+    |   |
|  | | Application |             |  |   NFS       |    |   |
|  | +-------------+             |  |   Server    |    |   |
|  |       |                     |  +-------------+    |   |
|  |       v                     |        ^            |   |
|  | +-------------+             |        |            |   |
|  | |     VFS     |             |  +-------------+    |   |
|  | +-------------+             |  |  Local FS   |    |   |
|  |       |                     |  |  (ext4,XFS) |    |   |
|  |       v                     |  +-------------+    |   |
|  | +-------------+   RPC/XDR   |        ^            |   |
|  | | NFS Client  |------------>|        |            |   |
|  | +-------------+             |  +-------------+    |   |
|  |                             |  |    Disk     |    |   |
|  |                             |  +-------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### NFS Protocol

```
+----------------------------------------------------------+
|                    NFS PROTOCOL                           |
+----------------------------------------------------------+
|                                                          |
|  NFS Operations:                                         |
|  +--------------------------------------------------+   |
|  | LOOKUP    | Resolve filename to file handle       |   |
|  | READ      | Read bytes from file                  |   |
|  | WRITE     | Write bytes to file                   |   |
|  | CREATE    | Create new file                       |   |
|  | REMOVE    | Delete file                           |   |
|  | GETATTR   | Get file attributes                   |   |
|  | SETATTR   | Set file attributes                   |   |
|  | READDIR   | Read directory contents               |   |
|  | MKDIR     | Create directory                      |   |
|  | RMDIR     | Remove directory                      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  File Handle:                                            |
|  +--------------------------------------------------+   |
|  | - Opaque reference to file on server              |   |
|  | - Contains: filesystem ID, inode number, etc.     |   |
|  | - Client stores and uses for subsequent ops       |   |
|  | - Server stateless - no open() needed             |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Stateless Server:                                       |
|  +--------------------------------------------------+   |
|  | - Server doesn't track client state               |   |
|  | - Each request contains all needed information    |   |
|  | - Easy recovery: restart and continue             |   |
|  | - Challenge: no file locks, consistency           |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### NFS Mount

```
+----------------------------------------------------------+
|                     NFS MOUNT                             |
+----------------------------------------------------------+
|                                                          |
|  Mounting remote filesystem:                             |
|                                                          |
|  Server exports:                                         |
|  /etc/exports:                                           |
|  /data    192.168.1.0/24(rw,sync,no_subtree_check)      |
|                                                          |
|  Client mounts:                                          |
|  mount -t nfs server:/data /mnt/remote                   |
|                                                          |
|  After mount:                                            |
|  +--------------------------------------------------+   |
|  |   CLIENT                                          |   |
|  |   /                                               |   |
|  |   +-- home/                                       |   |
|  |   +-- mnt/                                        |   |
|  |       +-- remote/ <--- Mounted NFS share          |   |
|  |           +-- file1.txt                           |   |
|  |           +-- file2.txt                           |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Automount:                                              |
|  /etc/fstab:                                             |
|  server:/data  /mnt/remote  nfs  defaults  0  0          |
|                                                          |
+----------------------------------------------------------+
```

### NFS Caching

```
+----------------------------------------------------------+
|                     NFS CACHING                           |
+----------------------------------------------------------+
|                                                          |
|  Client-side caching for performance:                    |
|                                                          |
|  +--------------------------------------------------+   |
|  |   CLIENT                                          |   |
|  | +--------------------------------------------+    |   |
|  | |           File Cache                       |    |   |
|  | | +-------+  +-------+  +-------+            |    |   |
|  | | | File A|  | File B|  | Dir X |            |    |   |
|  | | +-------+  +-------+  +-------+            |    |   |
|  | +--------------------------------------------+    |   |
|  |                    |                          |   |
|  |                    | Cache miss               |   |
|  |                    v                          |   |
|  +--------------------------------------------------+   |
|                    Network                               |
|  +--------------------------------------------------+   |
|  |   SERVER                                          |   |
|  |       |                                           |   |
|  |       v                                           |   |
|  |   +--------+                                      |   |
|  |   | Disk   |                                      |   |
|  |   +--------+                                      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Cache Consistency:                                      |
|  - Close-to-open consistency                             |
|  - On file close: write changes to server                |
|  - On file open: check if server version newer           |
|  - Time-based attribute validation                       |
|                                                          |
+----------------------------------------------------------+
```

## Andrew File System (AFS)

```
+----------------------------------------------------------+
|             ANDREW FILE SYSTEM (AFS)                      |
+----------------------------------------------------------+
|                                                          |
|  Developed at Carnegie Mellon University (1983)          |
|  Designed for large-scale distributed computing          |
|                                                          |
|  Key Features:                                           |
|  +--------------------------------------------------+   |
|  | - Whole-file caching on local disk                |   |
|  | - Callbacks for consistency                       |   |
|  | - Scalability through volume distribution         |   |
|  | - Kerberos authentication                         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Cache Consistency with Callbacks:                       |
|  +--------------------------------------------------+   |
|  | 1. Client A opens file, server registers callback |   |
|  | 2. Client B modifies file                         |   |
|  | 3. Server calls back to A: "file changed!"        |   |
|  | 4. Client A invalidates cached copy               |   |
|  | 5. On next access, A fetches new version          |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Comparison with NFS:                                    |
|  +----------------+---------------+-------------------+  |
|  | Feature        | NFS           | AFS               |  |
|  +----------------+---------------+-------------------+  |
|  | Caching        | Block-based   | Whole-file        |  |
|  | Consistency    | Time-based    | Callbacks         |  |
|  | Scalability    | Limited       | High              |  |
|  | Authentication | Unix UIDs     | Kerberos          |  |
|  +----------------+---------------+-------------------+  |
|                                                          |
+----------------------------------------------------------+
```

## Google File System (GFS)

```
+----------------------------------------------------------+
|             GOOGLE FILE SYSTEM (GFS)                      |
+----------------------------------------------------------+
|                                                          |
|  Designed for Google's large-scale data processing       |
|                                                          |
|  Architecture:                                           |
|  +--------------------------------------------------+   |
|  |                                                   |   |
|  |  Client                                           |   |
|  |    |                                              |   |
|  |    | 1. Metadata request                          |   |
|  |    v                                              |   |
|  |  +------------+                                   |   |
|  |  |   Master   |  (Single master, replicated log)  |   |
|  |  | - Namespace|                                   |   |
|  |  | - Chunk    |                                   |   |
|  |  |   locations|                                   |   |
|  |  +------------+                                   |   |
|  |        |                                          |   |
|  |        | 2. Chunk locations                       |   |
|  |        v                                          |   |
|  |  Client                                           |   |
|  |    |                                              |   |
|  |    | 3. Data request                              |   |
|  |    v                                              |   |
|  |  +--------+  +--------+  +--------+               |   |
|  |  | Chunk  |  | Chunk  |  | Chunk  |               |   |
|  |  | Server |  | Server |  | Server |               |   |
|  |  +--------+  +--------+  +--------+               |   |
|  |                                                   |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Chunks:                                                 |
|  - Files split into 64 MB chunks                         |
|  - Each chunk replicated 3 times                         |
|  - Identified by 64-bit chunk handle                     |
|                                                          |
+----------------------------------------------------------+
```

### GFS Design Principles

```
+----------------------------------------------------------+
|              GFS DESIGN PRINCIPLES                        |
+----------------------------------------------------------+
|                                                          |
|  1. COMPONENT FAILURES ARE NORM                          |
|     - Hardware fails frequently                          |
|     - Built-in fault tolerance                           |
|                                                          |
|  2. HUGE FILES                                           |
|     - Multi-GB files common                              |
|     - Large chunk size (64 MB)                           |
|                                                          |
|  3. APPEND-MOSTLY WORKLOAD                               |
|     - Files written once, read many times                |
|     - Append operations optimized                        |
|     - Random writes rare                                 |
|                                                          |
|  4. RELAXED CONSISTENCY                                  |
|     - Simplified design                                  |
|     - Atomic appends guaranteed                          |
|                                                          |
+----------------------------------------------------------+
```

## Hadoop Distributed File System (HDFS)

```
+----------------------------------------------------------+
|      HADOOP DISTRIBUTED FILE SYSTEM (HDFS)                |
+----------------------------------------------------------+
|                                                          |
|  Open-source implementation inspired by GFS              |
|                                                          |
|  Architecture:                                           |
|  +--------------------------------------------------+   |
|  |                                                   |   |
|  |   +-----------+                                   |   |
|  |   | NameNode  |  Master (metadata)                |   |
|  |   +-----------+                                   |   |
|  |        |                                          |   |
|  |    +---+---+                                      |   |
|  |    |       |                                      |   |
|  |    v       v                                      |   |
|  | +------+ +------+ +------+                       |   |
|  | |Data  | |Data  | |Data  |  Slaves (data)        |   |
|  | |Node 1| |Node 2| |Node 3|                       |   |
|  | +------+ +------+ +------+                       |   |
|  |                                                   |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Components:                                             |
|  +--------------------------------------------------+   |
|  | NameNode | - Namespace (directory tree)           |   |
|  |          | - File -> Block mapping               |   |
|  |          | - Block -> DataNode mapping            |   |
|  +--------------------------------------------------+   |
|  | DataNode | - Store actual data blocks             |   |
|  |          | - Heartbeat to NameNode                |   |
|  |          | - Report block status                  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Block Size: 128 MB (configurable)                       |
|  Replication: 3 copies (configurable)                    |
|                                                          |
+----------------------------------------------------------+
```

### HDFS Write Process

```
+----------------------------------------------------------+
|                  HDFS WRITE PROCESS                       |
+----------------------------------------------------------+
|                                                          |
|  1. Client requests to create file                       |
|  +--------------------------------------------------+   |
|  | Client ---> NameNode: "Create /user/data.txt"     |   |
|  +--------------------------------------------------+   |
|                                                          |
|  2. NameNode returns DataNode list for blocks            |
|  +--------------------------------------------------+   |
|  | NameNode ---> Client: "Write to DN1, DN2, DN3"    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  3. Client writes with pipeline replication              |
|  +--------------------------------------------------+   |
|  |                                                   |   |
|  | Client --> DN1 --> DN2 --> DN3                    |   |
|  |   (data)  (data)  (data)                         |   |
|  |                                                   |   |
|  | DN3 --> DN2 --> DN1 --> Client                    |   |
|  |  (ack)  (ack)  (ack)  (ack)                      |   |
|  |                                                   |   |
|  +--------------------------------------------------+   |
|                                                          |
|  4. Client reports completion to NameNode                |
|  +--------------------------------------------------+   |
|  | Client ---> NameNode: "Write complete"            |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Consistency Models

```
+----------------------------------------------------------+
|                 CONSISTENCY MODELS                        |
+----------------------------------------------------------+
|                                                          |
|  STRICT CONSISTENCY:                                     |
|  - All reads see most recent write                       |
|  - Impossible in distributed systems (latency)           |
|                                                          |
|  SEQUENTIAL CONSISTENCY:                                 |
|  - Operations appear in program order                    |
|  - All processes see same order                          |
|                                                          |
|  EVENTUAL CONSISTENCY:                                   |
|  - If no new updates, all replicas converge              |
|  - Temporary inconsistency acceptable                    |
|  - Used by DNS, many NoSQL databases                     |
|                                                          |
|  CLOSE-TO-OPEN CONSISTENCY (NFS):                        |
|  +--------------------------------------------------+   |
|  | Process A:           Process B:                   |   |
|  | open(file)           open(file)                   |   |
|  | write(data)              |                        |   |
|  | close(file)  ------>     | sees data              |   |
|  |              flush       |                        |   |
|  +--------------------------------------------------+   |
|  Changes visible after close/before open                 |
|                                                          |
|  SESSION CONSISTENCY (AFS):                              |
|  - Writes visible to same session immediately            |
|  - Other sessions see after file close                   |
|                                                          |
+----------------------------------------------------------+
```

## DFS Comparison

| Feature | NFS | AFS | GFS/HDFS |
|---------|-----|-----|----------|
| Scale | Medium | Large | Very Large |
| Caching | Block | Whole-file | No client cache |
| Consistency | Close-to-open | Callbacks | Relaxed |
| Replication | Optional | Yes | Yes (3 copies) |
| Use Case | General | Campus | Big Data |

## Exam Tips

1. **NFS:** Stateless server, file handles, mount-based
2. **AFS:** Whole-file caching, callbacks for consistency
3. **GFS/HDFS:** Large chunks (64-128 MB), 3x replication
4. **Consistency:** Close-to-open (NFS), callbacks (AFS)
5. **NameNode (HDFS):** Metadata only, single point of failure

**Common Questions:**
- Explain NFS architecture
- Compare NFS and AFS
- How does HDFS achieve fault tolerance?
- What are consistency models in DFS?

## Summary

```
+----------------------------------------------------------+
|          DISTRIBUTED FILE SYSTEMS SUMMARY                 |
+----------------------------------------------------------+
|                                                          |
|  NFS:                                                    |
|  - Client/server model, RPC-based                        |
|  - Stateless server, file handles                        |
|  - Block caching, close-to-open consistency              |
|                                                          |
|  AFS:                                                    |
|  - Whole-file caching on local disk                      |
|  - Callback mechanism for consistency                    |
|  - Better scalability than NFS                           |
|                                                          |
|  GFS/HDFS:                                               |
|  - Designed for big data workloads                       |
|  - Large chunks (64-128 MB)                              |
|  - Automatic replication (3 copies)                      |
|  - Master (metadata) + Workers (data)                    |
|                                                          |
|  CONSISTENCY:                                            |
|  - Strict (impossible in DFS)                            |
|  - Sequential, eventual, close-to-open                   |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **DFS** provides transparent access to remote files
2. **NFS** uses stateless server with file handles
3. **AFS** uses callbacks for better consistency
4. **GFS/HDFS** designed for very large files and fault tolerance
5. **Caching** is essential for DFS performance
6. **Replication** provides fault tolerance
7. **Consistency models** trade off consistency for performance
8. **HDFS** is standard for Hadoop/Big Data applications
