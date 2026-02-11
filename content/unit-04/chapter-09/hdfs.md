---
title: HDFS (Hadoop Distributed File System)
lastUpdated: 2024-01-15
---

# HDFS (Hadoop Distributed File System)

## Introduction to HDFS

**HDFS (Hadoop Distributed File System)** is a distributed, scalable, and fault-tolerant file system designed to store very large files across machines in a large cluster.

### HDFS Design Goals

```
+--------------------------------------------------+
|              HDFS Design Goals                    |
+--------------------------------------------------+
|                                                   |
| 1. Store very large files (GB to PB)             |
| 2. Streaming data access (write-once, read-many) |
| 3. Run on commodity hardware                     |
| 4. Provide high fault tolerance                  |
| 5. Optimize for batch processing                 |
|                                                   |
| NOT designed for:                                |
| - Low-latency data access                        |
| - Many small files                               |
| - Multiple writers                               |
| - Random writes to files                         |
|                                                   |
+--------------------------------------------------+
```

---

## HDFS Architecture

### Master-Slave Architecture

```
+--------------------------------------------------+
|                 HDFS Architecture                 |
+--------------------------------------------------+
|                                                   |
|              +------------------+                 |
|              |    NameNode      |                 |
|              |    (Master)      |                 |
|              | - Namespace      |                 |
|              | - Block mapping  |                 |
|              +------------------+                 |
|               /       |        \                 |
|              /        |         \                |
|  +----------+   +----------+   +----------+      |
|  | DataNode |   | DataNode |   | DataNode |      |
|  | (Slave)  |   | (Slave)  |   | (Slave)  |      |
|  |          |   |          |   |          |      |
|  | Block 1  |   | Block 1  |   | Block 2  |      |
|  | Block 2  |   | Block 3  |   | Block 3  |      |
|  | Block 3  |   | Block 2  |   | Block 1  |      |
|  +----------+   +----------+   +----------+      |
|                                                   |
+--------------------------------------------------+
```

### Components

| Component | Function |
|-----------|----------|
| **NameNode** | Manages filesystem namespace and metadata |
| **DataNode** | Stores actual data blocks |
| **Secondary NameNode** | Checkpoints NameNode state |
| **Client** | Interacts with HDFS |

---

## NameNode

### NameNode Functions

```
+--------------------------------------------------+
|              NameNode Responsibilities            |
+--------------------------------------------------+
|                                                   |
| Metadata Management:                             |
| - File and directory namespace                   |
| - File-to-block mapping                          |
| - Block-to-DataNode mapping                      |
|                                                   |
| Namespace Operations:                            |
| - Open, close, rename files/directories          |
| - Create, delete files                           |
|                                                   |
| Block Management:                                |
| - Block replication decisions                    |
| - Handle DataNode registrations                  |
| - Process block reports                          |
|                                                   |
+--------------------------------------------------+
```

### NameNode Data Structures

```
NameNode stores two files:

1. FsImage (Namespace Image):
   - Complete filesystem namespace
   - File-to-block mappings
   - Stored on disk

2. EditLog (Transaction Log):
   - Records all changes to filesystem
   - Append-only log
   - Used for recovery

+------------------+     +------------------+
|    FsImage       |     |    EditLog       |
| (Snapshot)       |     | (Changes)        |
+------------------+     +------------------+
         |                        |
         v                        v
+------------------------------------------+
|          Current State = FsImage + Edits |
+------------------------------------------+
```

---

## DataNode

### DataNode Functions

```
+--------------------------------------------------+
|              DataNode Responsibilities            |
+--------------------------------------------------+
|                                                   |
| Storage:                                         |
| - Store data blocks on local filesystem          |
| - Serve read/write requests from clients         |
|                                                   |
| Communication:                                   |
| - Send heartbeats to NameNode (every 3 seconds) |
| - Send block reports (every 6 hours)            |
|                                                   |
| Block Operations:                                |
| - Create, delete, replicate blocks               |
| - Validate block checksums                       |
|                                                   |
+--------------------------------------------------+
```

### Heartbeat Mechanism

```
DataNode --> NameNode Communication:

Every 3 seconds:
+----------+      Heartbeat       +----------+
| DataNode | ------------------> | NameNode |
|          | <------------------ |          |
+----------+    Commands         +----------+

Heartbeat contains:
- Storage capacity
- Used storage
- Number of active connections

Commands may include:
- Replicate block to another DataNode
- Delete local block
- Re-register with NameNode
```

---

## Block Storage

### Block Concept

```
+--------------------------------------------------+
|              HDFS Block Storage                   |
+--------------------------------------------------+
|                                                   |
| File: /user/data/bigfile.txt (400 MB)           |
|                                                   |
| Block Size: 128 MB                               |
|                                                   |
| +------------+  +------------+  +------------+   |
| |  Block 1   |  |  Block 2   |  |  Block 3   |   |
| |  128 MB    |  |  128 MB    |  |  128 MB    |   |
| +------------+  +------------+  +------------+   |
|                                                   |
|                 +------------+                    |
|                 |  Block 4   |                    |
|                 |   16 MB    |                    |
|                 +------------+                    |
|                                                   |
+--------------------------------------------------+

Default Block Size:
- Hadoop 1.x: 64 MB
- Hadoop 2.x+: 128 MB (configurable)
```

### Why Large Blocks?

| Reason | Explanation |
|--------|-------------|
| **Reduce metadata** | Fewer blocks = less NameNode memory |
| **Reduce seeks** | Large sequential reads are efficient |
| **Network efficiency** | Fewer connections for large transfers |
| **MapReduce alignment** | One map task per block |

---

## Block Replication

### Replication Strategy

```
Default Replication Factor: 3

Replica Placement:
+------------------+    +------------------+
|      Rack 1      |    |      Rack 2      |
|                  |    |                  |
| +------+         |    |         +------+ |
| |Node 1|         |    |         |Node 3| |
| |Block |         |    |         |Block | |
| +------+         |    |         +------+ |
|                  |    |                  |
| +------+         |    |                  |
| |Node 2|         |    |                  |
| |Block |         |    |                  |
| +------+         |    |                  |
+------------------+    +------------------+

Strategy:
1st replica: On the same node as writer (or random)
2nd replica: On different node in same rack
3rd replica: On node in different rack
```

### Rack Awareness

```
+--------------------------------------------------+
|              Rack Awareness                       |
+--------------------------------------------------+
|                                                   |
| Goals:                                           |
| - Survive rack failure                           |
| - Minimize network bandwidth                     |
|                                                   |
| Trade-offs:                                      |
| - 2 replicas in same rack = faster writes        |
| - 1 replica in different rack = fault tolerance  |
|                                                   |
| Benefits:                                        |
| - One replica survives rack failure              |
| - Read from closest replica                      |
|                                                   |
+--------------------------------------------------+
```

---

## HDFS Read Operation

### Read Flow

```
+--------------------------------------------------+
|                HDFS Read Flow                     |
+--------------------------------------------------+
|                                                   |
|  Client                    NameNode              |
|    |                          |                  |
|    | 1. Open file             |                  |
|    |------------------------->|                  |
|    |                          |                  |
|    | 2. Return block locations|                  |
|    |<-------------------------|                  |
|    |                          |                  |
|    |                                             |
|    |   DataNode 1                                |
|    |      |                                      |
|    | 3. Read block 1                             |
|    |----->|                                      |
|    |<-----|                                      |
|    |                                             |
|    |   DataNode 2                                |
|    |      |                                      |
|    | 4. Read block 2                             |
|    |----->|                                      |
|    |<-----|                                      |
|    |                                             |
|    | 5. Close file                               |
|    |                                             |
+--------------------------------------------------+
```

### Read Steps

1. Client contacts NameNode for file metadata
2. NameNode returns block locations (sorted by proximity)
3. Client reads blocks directly from DataNodes
4. Client verifies checksums
5. If checksum fails, try next replica

---

## HDFS Write Operation

### Write Flow

```
+--------------------------------------------------+
|                HDFS Write Flow                    |
+--------------------------------------------------+
|                                                   |
|  Client                    NameNode              |
|    |                          |                  |
|    | 1. Create file           |                  |
|    |------------------------->|                  |
|    |                          |                  |
|    | 2. Return DataNodes      |                  |
|    |<-------------------------|                  |
|    |                          |                  |
|    |   DN1     DN2     DN3                       |
|    |    |       |       |                        |
|    | 3. Write packet pipeline                    |
|    |--->|------>|------>|                        |
|    |    |       |       |                        |
|    | 4. ACK pipeline                             |
|    |<---|<------|<------|                        |
|    |                                             |
|    | 5. Block complete                           |
|    |------------------------->|                  |
|    |                          |                  |
|    | 6. Close file            |                  |
|    |------------------------->|                  |
|                                                   |
+--------------------------------------------------+
```

### Write Steps

1. Client requests NameNode to create file
2. NameNode allocates block and returns DataNode list
3. Client writes data in packets to first DataNode
4. DataNodes form a pipeline (forward to next)
5. ACKs flow back through pipeline
6. Client notifies NameNode when block is complete

---

## Secondary NameNode

### Secondary NameNode Function

```
+--------------------------------------------------+
|            Secondary NameNode                     |
+--------------------------------------------------+
|                                                   |
| Purpose: Checkpoint NameNode state               |
| NOT a hot standby (despite name)                 |
|                                                   |
| Process:                                         |
|                                                   |
| NameNode              Secondary NameNode         |
|     |                        |                   |
|     | 1. Copy EditLog        |                   |
|     |----------------------->|                   |
|     |                        |                   |
|     | 2. Copy FsImage        |                   |
|     |----------------------->|                   |
|     |                        |                   |
|     |            3. Merge FsImage + EditLog      |
|     |                        |                   |
|     | 4. Return new FsImage  |                   |
|     |<-----------------------|                   |
|     |                        |                   |
|                                                   |
| Result: Smaller EditLog, faster recovery         |
|                                                   |
+--------------------------------------------------+
```

---

## HDFS High Availability

### HA Architecture

```
+--------------------------------------------------+
|              HDFS High Availability               |
+--------------------------------------------------+
|                                                   |
|  +----------+           +----------+             |
|  | Active   |           | Standby  |             |
|  | NameNode | <-------> | NameNode |             |
|  +----------+           +----------+             |
|       |                      |                   |
|       v                      v                   |
|  +----------------------------------+            |
|  |      Shared EditLog Storage      |            |
|  |   (Journal Nodes or NFS)         |            |
|  +----------------------------------+            |
|                                                   |
|  +----------------------------------+            |
|  |           Zookeeper              |            |
|  |    (Failover Controller)         |            |
|  +----------------------------------+            |
|                                                   |
+--------------------------------------------------+
```

### HA Components

| Component | Purpose |
|-----------|---------|
| **Active NameNode** | Serves client requests |
| **Standby NameNode** | Ready to take over |
| **Journal Nodes** | Shared edit log storage |
| **Zookeeper** | Failure detection and failover |
| **ZKFC** | Zookeeper Failover Controller |

---

## HDFS Federation

### Federation Architecture

```
+--------------------------------------------------+
|              HDFS Federation                      |
+--------------------------------------------------+
|                                                   |
|  +----------+  +----------+  +----------+        |
|  |NameNode 1|  |NameNode 2|  |NameNode 3|        |
|  |/user     |  |/data     |  |/apps     |        |
|  +----------+  +----------+  +----------+        |
|       |             |             |              |
|       v             v             v              |
|  +-----------------------------------------+     |
|  |         Shared DataNode Pool            |     |
|  |                                         |     |
|  | +-----+ +-----+ +-----+ +-----+ +-----+ |     |
|  | | DN1 | | DN2 | | DN3 | | DN4 | | DN5 | |     |
|  | +-----+ +-----+ +-----+ +-----+ +-----+ |     |
|  +-----------------------------------------+     |
|                                                   |
| Benefits:                                        |
| - Horizontal scaling of namespace                |
| - Isolation between namespaces                   |
| - Better performance                             |
|                                                   |
+--------------------------------------------------+
```

---

## HDFS Commands

### Basic Commands

```bash
# List directory
$ hdfs dfs -ls /user/

# Create directory
$ hdfs dfs -mkdir /user/newdir

# Copy local file to HDFS
$ hdfs dfs -put localfile.txt /user/data/

# Copy HDFS file to local
$ hdfs dfs -get /user/data/file.txt ./

# View file contents
$ hdfs dfs -cat /user/data/file.txt

# Delete file
$ hdfs dfs -rm /user/data/file.txt

# Delete directory recursively
$ hdfs dfs -rm -r /user/data/

# Check disk usage
$ hdfs dfs -du -h /user/

# Change replication factor
$ hdfs dfs -setrep -w 2 /user/data/file.txt
```

### Admin Commands

```bash
# Check filesystem health
$ hdfs fsck /

# Report on HDFS status
$ hdfs dfsadmin -report

# Safe mode operations
$ hdfs dfsadmin -safemode enter
$ hdfs dfsadmin -safemode leave

# Refresh nodes
$ hdfs dfsadmin -refreshNodes
```

---

## HDFS Data Integrity

### Checksum Verification

```
+--------------------------------------------------+
|              Data Integrity                       |
+--------------------------------------------------+
|                                                   |
| Write Time:                                      |
| - Client computes checksum for each chunk        |
| - DataNode verifies checksum                     |
| - DataNode stores checksum in metadata file      |
|                                                   |
| Read Time:                                       |
| - DataNode verifies checksum before sending      |
| - Client verifies checksum after receiving       |
| - If mismatch, try another replica               |
|                                                   |
| Background Scanning:                             |
| - DataNode Scanner validates blocks periodically |
| - Reports corrupted blocks to NameNode           |
| - NameNode triggers re-replication               |
|                                                   |
+--------------------------------------------------+
```

---

## HDFS vs Traditional FS

| Aspect | Traditional FS | HDFS |
|--------|----------------|------|
| **Scale** | Single server | Distributed cluster |
| **Block Size** | 4 KB | 128 MB |
| **Fault Tolerance** | RAID | Replication |
| **Access** | Random | Sequential |
| **Write Model** | Multiple writes | Write-once |
| **Metadata** | Distributed | Centralized |

---

## Previous Year Questions

> **UGC-NET 2023**: The default block size in HDFS (Hadoop 2.x) is:
>
> **Answer**: 128 MB

> **UGC-NET 2022**: In HDFS, the NameNode stores:
>
> **Answer**: Filesystem metadata (namespace and block mapping)

> **GATE 2021**: The default replication factor in HDFS is:
>
> **Answer**: 3

> **UGC-NET 2020**: DataNodes in HDFS send heartbeats to NameNode every:
>
> **Answer**: 3 seconds

---

## Key Points to Remember

1. **HDFS** = distributed, fault-tolerant file system
2. **NameNode** = master, stores metadata only
3. **DataNode** = slave, stores actual data blocks
4. **Default block size** = 128 MB (Hadoop 2.x+)
5. **Default replication** = 3 copies
6. **Rack awareness** = survive rack failures
7. **Write-once** = no random writes or updates
8. **Heartbeat** = every 3 seconds from DataNode
9. **Secondary NameNode** = checkpoints, NOT standby
10. **HDFS HA** = Active/Standby NameNodes

---

*Add your own notes below:*

