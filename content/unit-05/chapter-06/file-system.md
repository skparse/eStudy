---
title: "File System Concepts"
lastUpdated: "2026-02-10"
---

# File System Concepts

## Introduction

A **file system** provides mechanisms for storing, organizing, and accessing data on storage devices. It manages how data is stored and retrieved.

```
+----------------------------------------------------------+
|                      USER                                 |
+----------------------------------------------------------+
                         |
                         v
+----------------------------------------------------------+
|                  FILE SYSTEM                              |
| +------------------------------------------------------+ |
| |              Logical File System                     | |
| | (File names, directories, protection)                | |
| +------------------------------------------------------+ |
| |           File Organization Module                   | |
| | (Logical blocks to physical blocks)                  | |
| +------------------------------------------------------+ |
| |            Basic File System                         | |
| | (Issue commands to device drivers)                   | |
| +------------------------------------------------------+ |
| |               I/O Control                            | |
| | (Device drivers, interrupt handlers)                 | |
| +------------------------------------------------------+ |
+----------------------------------------------------------+
                         |
                         v
+----------------------------------------------------------+
|                  STORAGE DEVICES                          |
|               (Hard disk, SSD, etc.)                      |
+----------------------------------------------------------+
```

## File Concept

A **file** is a named collection of related information stored on secondary storage.

### File Attributes

```
+------------------------------------------+
|              FILE ATTRIBUTES              |
+------------------------------------------+
| Name:        document.txt                |
| Type:        Text file (.txt)            |
| Location:    Pointer to device location  |
| Size:        2048 bytes                  |
| Protection:  rwxr-xr-- (owner/group/other)|
| Time:        Created: 2024-01-15 10:30   |
|              Modified: 2024-02-01 14:22  |
|              Accessed: 2024-02-10 09:15  |
| Owner:       user123                     |
+------------------------------------------+
```

### File Types

| Extension | Type | Description |
|-----------|------|-------------|
| .exe, .com | Executable | Ready-to-run program |
| .obj, .o | Object | Compiled, not linked |
| .c, .java, .py | Source code | Source programs |
| .txt, .doc | Text | Text documents |
| .jpg, .png, .gif | Image | Image files |
| .mp3, .wav | Audio | Sound files |
| .zip, .tar | Archive | Compressed files |

### File Operations

```
+------------------+------------------------------------------+
|    Operation     |              Description                 |
+------------------+------------------------------------------+
| Create           | Allocate space, make directory entry     |
| Write            | Write data at current position           |
| Read             | Read data at current position            |
| Reposition (Seek)| Move file pointer to specific location   |
| Delete           | Free space, remove directory entry       |
| Truncate         | Keep attributes, remove contents         |
| Open             | Load file info into memory               |
| Close            | Free memory structures                   |
+------------------+------------------------------------------+
```

### Open File Table

```
System-Wide Open File Table:
+-------+----------+--------+--------+
| Entry | Location | Size   | Ref    |
|       | on Disk  |        | Count  |
+-------+----------+--------+--------+
|   0   | 5000     | 2048   |   2    |
|   1   | 8500     | 4096   |   1    |
|   2   | 1200     | 512    |   3    |
+-------+----------+--------+--------+

Per-Process Open File Table:
+--------+---------+------------+-----------+
| Index  | System  | File       | Access    |
|        | Entry   | Pointer    | Mode      |
+--------+---------+------------+-----------+
|   3    |    0    |    500     | Read      |
|   4    |    2    |    200     | Write     |
+--------+---------+------------+-----------+
```

---

## Directory Structure

A **directory** is a container that holds files and other directories.

### Single-Level Directory

```
+----------------------------------------------------+
|                   DIRECTORY                         |
+----------------------------------------------------+
| file1 | file2 | file3 | file4 | file5 | file6     |
+----------------------------------------------------+

Simple but:
- Naming conflicts between users
- No organization
```

### Two-Level Directory

```
Master File Directory (MFD)
+----------------+----------------+----------------+
|    User 1      |    User 2      |    User 3      |
+----------------+----------------+----------------+
       |                |                |
       v                v                v
+----------+      +----------+      +----------+
| file1    |      | file1    |      | fileA    |
| file2    |      | test     |      | fileB    |
| doc      |      | doc      |      | fileC    |
+----------+      +----------+      +----------+

User 1's file1 different from User 2's file1
Path: /User1/file1
```

### Tree-Structured Directory

```
                    / (root)
                    |
        +-----------+-----------+
        |           |           |
       bin        home        usr
        |           |           |
   +----+----+   +--+--+     +--+--+
   |    |    |   |     |     |     |
  ls   cp   mv user1 user2  lib  share
                 |     |
              +--+--+  +--+
              |     |     |
            docs  code  file1
              |
           +--+--+
           |     |
        a.txt  b.pdf
```

**Absolute Path:** /home/user1/docs/a.txt
**Relative Path:** (from /home/user1) docs/a.txt

### Acyclic-Graph Directory

Allows shared subdirectories and files using **links**.

```
              / (root)
                |
        +-------+-------+
        |               |
      user1           user2
        |               |
     +--+--+         +--+--+
     |     |         |     |
   docs   shared --> shared
            |
         +--+--+
         |     |
      a.txt  b.txt

'shared' directory accessible from both user1 and user2
```

**Types of Links:**

```
Hard Link:
+--------+     +--------+
| inode  |<----| link 1 |
| (data) |<----| link 2 |
+--------+     +--------+

Same inode, multiple directory entries

Symbolic (Soft) Link:
+--------+     +--------+     +--------+
| file   |<----| inode  |<----| symlink|
| (data) |     | (ptr)  |     | (path) |
+--------+     +--------+     +--------+

Symlink contains path to original file
```

---

## File Allocation Methods

How to allocate disk blocks to files?

### 1. Contiguous Allocation

Each file occupies contiguous blocks on disk.

```
Directory Entry:
+----------+------------+--------+
| Filename | Start Block| Length |
+----------+------------+--------+
| file1    |     0      |   3    |
| file2    |     6      |   2    |
| file3    |    10      |   4    |
+----------+------------+--------+

Disk:
+---+---+---+---+---+---+---+---+---+---+---+---+---+---+
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |10 |11 |12 |13 |
+---+---+---+---+---+---+---+---+---+---+---+---+---+---+
|<-- file1 -->|     free  |<file2>|free |<-- file3 -->|
```

**Advantages:**
- Simple implementation
- Excellent read performance (sequential access)
- Easy random access: block[i] = start + i

**Disadvantages:**
- External fragmentation
- File size must be known in advance
- Difficult to grow files

### 2. Linked Allocation

Each block contains pointer to next block.

```
Directory Entry:
+----------+-------+-----+
| Filename | Start | End |
+----------+-------+-----+
| file1    |   9   | 25  |
+----------+-------+-----+

Disk Blocks:
+-----+     +-----+     +-----+     +-----+
|  9  |---->| 16  |---->|  1  |---->| 25  |----> NULL
|data |     |data |     |data |     |data |
+-----+     +-----+     +-----+     +-----+

Block 9 points to 16, 16 points to 1, 1 points to 25
```

**Advantages:**
- No external fragmentation
- File can grow easily
- No need to know size in advance

**Disadvantages:**
- Poor random access (must traverse list)
- Space wasted for pointers
- Reliability issues (broken link = lost data)

### File Allocation Table (FAT)

Variation of linked allocation with a separate table.

```
FAT Table:              File: start = 217
+---------+-------+
| Block   | Next  |     217 --> 618 --> 339 --> EOF
+---------+-------+
|   ...   |       |
|   217   |  618  |
|   ...   |       |
|   339   |  EOF  |
|   ...   |       |
|   618   |  339  |
|   ...   |       |
+---------+-------+
```

### 3. Indexed Allocation

Each file has an index block containing pointers to data blocks.

```
Directory Entry:
+----------+-------------+
| Filename | Index Block |
+----------+-------------+
| file1    |     19      |
+----------+-------------+

Index Block 19:         Data Blocks:
+-----+                 +-------+
| 0   | --> block 1     | Block |
+-----+                 |   1   |
| 1   | --> block 10    +-------+
+-----+                 | Block |
| 2   | --> block 25    |  10   |
+-----+                 +-------+
| 3   | --> block 3     | Block |
+-----+                 |  25   |
| ... |                 +-------+
| -1  | (null)          | Block |
+-----+                 |   3   |
                        +-------+
```

**Advantages:**
- No external fragmentation
- Good random access
- Easy file growth

**Disadvantages:**
- Overhead of index block
- Limited by index block size

### Multilevel Index

For large files, use multiple levels of index blocks.

```
                    +-------------+
                    | Index Block |
                    | (Level 1)   |
                    +-------------+
                    /      |      \
                   /       |       \
           +--------+ +--------+ +--------+
           | Index  | | Index  | | Index  |
           | (L2)   | | (L2)   | | (L2)   |
           +--------+ +--------+ +--------+
           /  |  \      / | \
          /   |   \    /  |  \
       +---+---+---+ +---+---+---+
       |   |   |   | |   |   |   |
       Data blocks   Data blocks
```

### Combined Scheme (Unix inode)

```
+------------------------+
|        inode           |
+------------------------+
| Direct blocks (12)     |---> Data blocks
+------------------------+
| Single indirect        |---> Index block --> Data
+------------------------+
| Double indirect        |---> Index --> Index --> Data
+------------------------+
| Triple indirect        |---> Index --> Index --> Index --> Data
+------------------------+

Example (4KB blocks, 4-byte pointers):
- Direct: 12 x 4KB = 48KB
- Single indirect: 1024 x 4KB = 4MB
- Double indirect: 1024 x 1024 x 4KB = 4GB
- Triple indirect: 1024 x 1024 x 1024 x 4KB = 4TB
```

### Allocation Comparison

| Method | Sequential | Random | Fragmentation |
|--------|------------|--------|---------------|
| Contiguous | Excellent | Excellent | External |
| Linked | Good | Poor | None |
| Indexed | Good | Good | None |

---

## Free Space Management

How to track which blocks are free?

### 1. Bit Vector (Bitmap)

```
Bitmap: 1 = free, 0 = allocated

Block:   0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15
Bitmap:  0  0  1  1  0  0  0  1  1  1  0  0  1  0  0  1

Free blocks: 2, 3, 7, 8, 9, 12, 15
```

**Advantages:**
- Simple and efficient
- Easy to find contiguous blocks
- Fast to find first free block

**Disadvantages:**
- Requires space (1 bit per block)
- Not practical for very large disks

### 2. Linked List

```
Free List Head --> Block 3 --> Block 7 --> Block 8 --> NULL

Each free block contains pointer to next free block
```

**Advantages:**
- No wasted space (pointers in free blocks)
- Works for any disk size

**Disadvantages:**
- Poor performance for finding contiguous space
- Traversal required

### 3. Grouping

```
First free block contains addresses of n free blocks:
+------------------------+
| Block 5 (first free)   |
| 10, 15, 22, 31, 45, 6  | <-- Addresses of 5 free blocks
|                        |     + address of next group block
+------------------------+
         |
         v
+------------------------+
| Block 6                |
| 100, 102, 105, 110, 7  |
+------------------------+
```

### 4. Counting

Store (start, count) pairs for contiguous free regions.

```
Free Space Table:
+-------+-------+
| Start | Count |
+-------+-------+
|   2   |   5   |  Blocks 2-6 free
|  15   |   3   |  Blocks 15-17 free
|  25   |  10   |  Blocks 25-34 free
+-------+-------+
```

---

## Directory Implementation

### Linear List

```
Directory stored as list of (filename, metadata) pairs:

+----------+------------+-------+-------+
| Filename | Start/Inode| Size  | Type  |
+----------+------------+-------+-------+
| file1    |    100     | 2048  | file  |
| dir1     |    200     |  512  | dir   |
| file2    |    150     | 4096  | file  |
+----------+------------+-------+-------+

Search: O(n) - must scan entire list
```

### Hash Table

```
Hash Function: hash(filename) = index

Hash Table:
+---+---+---+---+---+---+---+---+
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
+---+---+---+---+---+---+---+---+
  |       |           |
  v       v           v
file1   file2       dir1

Search: O(1) average case

Collision handling: chaining or open addressing
```

---

## Protection and Access Control

### Access Control List (ACL)

```
File: document.txt
+----------+---------------------------+
|  User    |  Permissions              |
+----------+---------------------------+
|  owner   |  read, write, execute     |
|  group   |  read                     |
|  others  |  none                     |
+----------+---------------------------+
```

### Unix-Style Permissions

```
-rwxr-xr--  1  owner  group  2048  Feb 10 10:30  file.txt
 |||
 ||+-- Others: r-- (read only)
 |+--- Group:  r-x (read, execute)
 +---- Owner:  rwx (read, write, execute)

Numeric: rwx = 7, r-x = 5, r-- = 4
         So: 754
```

### Permission Operations

```c
// Change permissions
chmod 755 file.txt      // rwxr-xr-x
chmod u+x file.txt      // Add execute for user

// Change owner
chown newuser file.txt

// Change group
chgrp newgroup file.txt
```

---

## File System Implementation

### Boot Control Block

```
+---------------------------------------------------+
|                    DISK LAYOUT                     |
+---------------------------------------------------+
| Boot Block | Superblock | Free-space | Inodes | Data |
|            |            | Mgmt       |        | Blocks|
+---------------------------------------------------+
|            |            |            |        |       |
| Bootstrap  | FS metadata| Bitmap or  | File   | Actual|
| loader     | size, #blks| free list  | metadata| data |
+---------------------------------------------------+
```

### Virtual File System (VFS)

```
User Application
       |
       v
+----------------------+
|        VFS           |
| (Common Interface)   |
+----------------------+
   |       |       |
   v       v       v
+-----+ +-----+ +-----+
| ext4| | FAT | | NFS |
+-----+ +-----+ +-----+
   |       |       |
   v       v       v
 Local   Local   Network
 Disk    USB     Server
```

---

## Summary

```
+----------------------------------------------------------+
|              FILE SYSTEM SUMMARY                          |
+----------------------------------------------------------+
|                                                          |
| Files: Named collections with attributes and operations  |
|                                                          |
| Directories: Hierarchical organization                   |
|   - Single-level, Two-level, Tree, Acyclic-graph        |
|                                                          |
| Allocation Methods:                                      |
|   +------------+  +--------+  +---------+                |
|   | Contiguous |  | Linked |  | Indexed |                |
|   +------------+  +--------+  +---------+                |
|                                                          |
| Free Space Management:                                   |
|   Bitmap, Linked List, Grouping, Counting               |
|                                                          |
| Protection: ACL, Unix permissions (rwx)                  |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Files** are named collections of data with attributes
2. **Directories** organize files hierarchically
3. **Contiguous allocation** is fast but causes external fragmentation
4. **Linked allocation** eliminates fragmentation but poor for random access
5. **Indexed allocation** balances the trade-offs
6. **Free space** tracked by bitmaps, linked lists, or counting
7. **Protection** through ACLs or Unix-style permissions
8. **VFS** provides uniform interface to different file systems
