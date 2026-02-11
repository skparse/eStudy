---
title: "Linux File Systems"
lastUpdated: "2026-02-10"
---

# Linux File Systems

## Virtual File System (VFS)

The **Virtual File System (VFS)** is an abstraction layer that provides a uniform interface for all file systems in Linux.

```
+----------------------------------------------------------+
|               VIRTUAL FILE SYSTEM (VFS)                   |
+----------------------------------------------------------+
|                                                          |
|  User Applications                                       |
|  +--------------------------------------------------+   |
|  |    open()    read()    write()    close()         |   |
|  +--------------------------------------------------+   |
|                          |                               |
|              System Call Interface                       |
|                          |                               |
|  +--------------------------------------------------+   |
|  |                VFS LAYER                          |   |
|  |  +--------------------------------------------+  |   |
|  |  | Common file operations interface           |  |   |
|  |  | - struct file_operations                   |  |   |
|  |  | - struct inode_operations                  |  |   |
|  |  | - struct super_operations                  |  |   |
|  |  +--------------------------------------------+  |   |
|  +--------------------------------------------------+   |
|       |         |         |         |                    |
|  +--------+ +--------+ +--------+ +--------+            |
|  |  ext4  | |  XFS   | |  NFS   | | procfs |            |
|  +--------+ +--------+ +--------+ +--------+            |
|  | Actual file system implementations |                 |
|  +------------------------------------+                  |
|                          |                               |
|  +--------------------------------------------------+   |
|  |              Block Layer / Network               |   |
|  +--------------------------------------------------+   |
|                          |                               |
|  +--------------------------------------------------+   |
|  |              Storage Devices                      |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## VFS Objects

```
+----------------------------------------------------------+
|                    VFS OBJECTS                            |
+----------------------------------------------------------+
|                                                          |
|  1. SUPERBLOCK                                           |
|     - Represents a mounted filesystem                    |
|     - Contains filesystem metadata                       |
|     - One per mounted filesystem                         |
|                                                          |
|  2. INODE                                                |
|     - Represents a file (metadata)                       |
|     - Contains file attributes                           |
|     - Unique within a filesystem                         |
|                                                          |
|  3. DENTRY (Directory Entry)                             |
|     - Maps filename to inode                             |
|     - Part of path lookup cache                          |
|     - Enables fast path resolution                       |
|                                                          |
|  4. FILE                                                 |
|     - Represents an open file                            |
|     - Contains file position, access mode                |
|     - Process-specific                                   |
|                                                          |
|  Relationship:                                           |
|  Process -> File -> Dentry -> Inode -> Data Blocks       |
|                                                          |
+----------------------------------------------------------+
```

## Common Linux File Systems

### ext4 (Fourth Extended Filesystem)

```
+----------------------------------------------------------+
|               EXT4 FILE SYSTEM                            |
+----------------------------------------------------------+
|                                                          |
|  Default filesystem for most Linux distributions         |
|                                                          |
|  Features:                                               |
|  +--------------------------------------------------+   |
|  | Max file size      | 16 TB                        |   |
|  | Max volume size    | 1 EB (exabyte)               |   |
|  | Max filename       | 255 bytes                    |   |
|  | Journaling         | Yes (metadata + optional data)|  |
|  | Extents            | Yes (contiguous block ranges)|   |
|  | Delayed allocation | Yes (performance optimization)|  |
|  +--------------------------------------------------+   |
|                                                          |
|  Structure:                                              |
|  +--------------------------------------------------+   |
|  | Boot Block | Block Group 0 | Block Group 1 | ... |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Block Group:                                            |
|  +--------------------------------------------------+   |
|  | Super | Group | Block | Inode | Inode | Data    |   |
|  | Block | Desc  | Bitmap| Bitmap| Table | Blocks  |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

### XFS

```
+----------------------------------------------------------+
|                   XFS FILE SYSTEM                         |
+----------------------------------------------------------+
|                                                          |
|  High-performance journaling filesystem                  |
|                                                          |
|  Features:                                               |
|  +--------------------------------------------------+   |
|  | Max file size      | 8 EB                         |   |
|  | Max volume size    | 8 EB                         |   |
|  | Journaling         | Yes (metadata)               |   |
|  | B+ tree            | Used for all metadata        |   |
|  | Online resize      | Expand only (no shrink)      |   |
|  | Defragmentation    | Online defrag supported      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Best for:                                               |
|  - Large files                                           |
|  - High I/O parallelism                                  |
|  - Enterprise workloads                                  |
|                                                          |
|  Default on: RHEL, CentOS, Rocky Linux                   |
|                                                          |
+----------------------------------------------------------+
```

### Btrfs (B-tree File System)

```
+----------------------------------------------------------+
|                  BTRFS FILE SYSTEM                        |
+----------------------------------------------------------+
|                                                          |
|  Modern copy-on-write (COW) filesystem                   |
|                                                          |
|  Features:                                               |
|  +--------------------------------------------------+   |
|  | Snapshots          | Instant, space-efficient     |   |
|  | Subvolumes         | Multiple root directories    |   |
|  | RAID support       | Built-in RAID 0,1,5,6,10     |   |
|  | Compression        | zlib, lzo, zstd              |   |
|  | Checksums          | Data integrity verification  |   |
|  | Online defrag      | Yes                          |   |
|  | Online resize      | Expand and shrink            |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Copy-on-Write:                                          |
|  +-------------------+                                   |
|  | Original Block    |                                   |
|  +-------------------+                                   |
|           |                                              |
|           | Write                                        |
|           v                                              |
|  +-------------------+                                   |
|  | New Block         | (Old block preserved)             |
|  +-------------------+                                   |
|                                                          |
|  Default on: openSUSE, Fedora (optional)                 |
|                                                          |
+----------------------------------------------------------+
```

### Other File Systems

```
+----------------------------------------------------------+
|               OTHER FILE SYSTEMS                          |
+----------------------------------------------------------+
|                                                          |
|  ext2:                                                   |
|  - No journaling (ext4 without journal)                  |
|  - Good for flash drives (less writes)                   |
|                                                          |
|  ext3:                                                   |
|  - ext2 + journaling                                     |
|  - Predecessor to ext4                                   |
|                                                          |
|  ZFS:                                                    |
|  - Enterprise features (from Solaris)                    |
|  - RAID-Z, compression, snapshots                        |
|  - Not in mainline kernel (licensing)                    |
|                                                          |
|  F2FS (Flash-Friendly FS):                               |
|  - Optimized for NAND flash                              |
|  - Used in Android, SSDs                                 |
|                                                          |
|  ReiserFS:                                               |
|  - Good for small files                                  |
|  - Legacy, not recommended                               |
|                                                          |
+----------------------------------------------------------+
```

## Inode Structure

```
+----------------------------------------------------------+
|                    INODE STRUCTURE                        |
+----------------------------------------------------------+
|                                                          |
|  Inode contains file metadata (NOT the filename)         |
|                                                          |
|  +--------------------------------------------------+   |
|  | Field              | Description                  |   |
|  +--------------------------------------------------+   |
|  | Mode               | File type and permissions    |   |
|  | Owner UID          | User ID of owner             |   |
|  | Group GID          | Group ID                     |   |
|  | Size               | File size in bytes           |   |
|  | Timestamps         | atime, mtime, ctime          |   |
|  | Link count         | Number of hard links         |   |
|  | Block pointers     | Pointers to data blocks      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Block Pointers (ext4):                                  |
|  +--------------------------------------------------+   |
|  | Direct blocks (0-11)   | Point to data blocks     |   |
|  | Single indirect (12)   | Points to block of ptrs  |   |
|  | Double indirect (13)   | Two levels of indirection|   |
|  | Triple indirect (14)   | Three levels             |   |
|  +--------------------------------------------------+   |
|                                                          |
|  View inode: ls -i filename                              |
|              stat filename                               |
|                                                          |
+----------------------------------------------------------+
```

## File System Operations

### Mounting File Systems

```
+----------------------------------------------------------+
|                 MOUNTING FILE SYSTEMS                     |
+----------------------------------------------------------+
|                                                          |
|  mount - Attach filesystem to directory tree             |
|                                                          |
|  Commands:                                               |
|  +--------------------------------------------------+   |
|  | mount                     | List mounted FS       |   |
|  | mount /dev/sdb1 /mnt      | Mount device          |   |
|  | mount -t ext4 /dev/sdb1 /mnt | Specify type       |   |
|  | mount -o ro /dev/sdb1 /mnt   | Mount read-only    |   |
|  | umount /mnt               | Unmount               |   |
|  +--------------------------------------------------+   |
|                                                          |
|  /etc/fstab - Automatic mount configuration              |
|  +--------------------------------------------------+   |
|  | # device    mount    type  options    dump pass  |   |
|  | /dev/sda1   /        ext4  defaults   0    1     |   |
|  | /dev/sda2   /home    ext4  defaults   0    2     |   |
|  | /dev/sdb1   /data    xfs   defaults   0    2     |   |
|  | UUID=abc123 /backup  ext4  defaults   0    2     |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Mount options:                                          |
|  - defaults: rw, suid, dev, exec, auto, nouser, async    |
|  - ro/rw: read-only/read-write                           |
|  - noexec: Don't allow execution                         |
|  - nosuid: Ignore setuid bits                            |
|                                                          |
+----------------------------------------------------------+
```

### Creating File Systems

```
+----------------------------------------------------------+
|               CREATING FILE SYSTEMS                       |
+----------------------------------------------------------+
|                                                          |
|  mkfs - Make filesystem                                  |
|                                                          |
|  Commands:                                               |
|  +--------------------------------------------------+   |
|  | mkfs.ext4 /dev/sdb1      | Create ext4            |   |
|  | mkfs.xfs /dev/sdb1       | Create XFS             |   |
|  | mkfs -t ext4 /dev/sdb1   | Alternative syntax     |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Options:                                                |
|  +--------------------------------------------------+   |
|  | -L label     | Set volume label                   |   |
|  | -b blocksize | Set block size (1024, 2048, 4096)  |   |
|  | -i bytes/inode | Inode ratio                      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Example:                                                |
|  $ sudo mkfs.ext4 -L "DataDisk" /dev/sdb1               |
|                                                          |
+----------------------------------------------------------+
```

### File System Maintenance

```
+----------------------------------------------------------+
|              FILE SYSTEM MAINTENANCE                      |
+----------------------------------------------------------+
|                                                          |
|  fsck - File system check                                |
|  +--------------------------------------------------+   |
|  | fsck /dev/sda1           | Check filesystem       |   |
|  | fsck -y /dev/sda1        | Auto-fix               |   |
|  | e2fsck /dev/sda1         | ext2/3/4 specific      |   |
|  +--------------------------------------------------+   |
|  Note: Unmount filesystem before fsck!                   |
|                                                          |
|  tune2fs - Adjust ext4 parameters                        |
|  +--------------------------------------------------+   |
|  | tune2fs -l /dev/sda1     | List parameters        |   |
|  | tune2fs -L label /dev/sda1 | Set label            |   |
|  | tune2fs -c 30 /dev/sda1  | Check every 30 mounts  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  df - Disk space usage                                   |
|  +--------------------------------------------------+   |
|  | df -h                    | Human-readable         |   |
|  | df -T                    | Show filesystem type   |   |
|  | df -i                    | Inode usage            |   |
|  +--------------------------------------------------+   |
|                                                          |
|  du - Directory space usage                              |
|  +--------------------------------------------------+   |
|  | du -sh /home             | Summary, human-readable|   |
|  | du -h --max-depth=1      | One level deep         |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Special File Systems

```
+----------------------------------------------------------+
|               SPECIAL FILE SYSTEMS                        |
+----------------------------------------------------------+
|                                                          |
|  procfs (/proc):                                         |
|  - Process and kernel information                        |
|  - Virtual filesystem (no disk storage)                  |
|  - /proc/[pid]/ - Process directories                    |
|  - /proc/cpuinfo, /proc/meminfo, etc.                    |
|                                                          |
|  sysfs (/sys):                                           |
|  - Kernel objects and parameters                         |
|  - Device information                                    |
|  - /sys/class/, /sys/devices/, /sys/block/               |
|                                                          |
|  tmpfs:                                                  |
|  - RAM-based temporary storage                           |
|  - /tmp, /run (on many systems)                          |
|  - Data lost on reboot                                   |
|                                                          |
|  devtmpfs (/dev):                                        |
|  - Device nodes                                          |
|  - Managed by udev                                       |
|  - /dev/sda, /dev/null, /dev/zero, etc.                  |
|                                                          |
+----------------------------------------------------------+
```

## File System Comparison

| Feature | ext4 | XFS | Btrfs |
|---------|------|-----|-------|
| Max file size | 16 TB | 8 EB | 16 EB |
| Max volume | 1 EB | 8 EB | 16 EB |
| Journaling | Yes | Yes | No (COW) |
| Snapshots | No | No | Yes |
| RAID | No | No | Yes |
| Compression | No | No | Yes |
| Checksums | Metadata | Metadata | Data+Meta |
| Shrink | Yes | No | Yes |
| Maturity | High | High | Medium |
| Default on | Ubuntu, Debian | RHEL, Rocky | openSUSE |

## Exam Tips

1. **VFS:** Abstraction layer providing uniform file system interface
2. **ext4:** Most common Linux filesystem, supports journaling
3. **XFS:** High-performance, good for large files
4. **Btrfs:** Modern COW filesystem with snapshots
5. **Inode:** Contains file metadata, NOT filename
6. **/etc/fstab:** Persistent mount configuration

**Common Questions:**
- Explain VFS and its purpose
- Compare ext4 vs XFS vs Btrfs
- What is an inode?
- How to mount a filesystem?

## Summary

```
+----------------------------------------------------------+
|            LINUX FILE SYSTEMS SUMMARY                     |
+----------------------------------------------------------+
|                                                          |
|  VFS:                                                    |
|  - Unified interface for all filesystems                 |
|  - Objects: superblock, inode, dentry, file              |
|                                                          |
|  COMMON FILESYSTEMS:                                     |
|  - ext4: Default, journaling, mature                     |
|  - XFS: High-performance, large files                    |
|  - Btrfs: COW, snapshots, compression                    |
|                                                          |
|  INODE:                                                  |
|  - File metadata (not filename)                          |
|  - Permissions, ownership, timestamps, block pointers    |
|                                                          |
|  OPERATIONS:                                             |
|  - mount/umount: Attach/detach filesystems               |
|  - mkfs: Create filesystems                              |
|  - fsck: Check and repair                                |
|  - df/du: Space usage                                    |
|                                                          |
|  SPECIAL FS:                                             |
|  - /proc: Process/kernel info                            |
|  - /sys: Kernel objects                                  |
|  - tmpfs: RAM-based storage                              |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **VFS** provides uniform interface for all file systems
2. **ext4** is the default filesystem for most Linux distributions
3. **XFS** excels at handling large files and high I/O
4. **Btrfs** offers advanced features like snapshots and compression
5. **Inodes** store file metadata, directories map names to inodes
6. **/etc/fstab** configures automatic mounting at boot
7. Use **fsck** for filesystem checks (unmount first!)
8. Special filesystems (proc, sys) provide kernel information
