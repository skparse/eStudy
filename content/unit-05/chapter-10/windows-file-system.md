---
title: "Windows File System"
lastUpdated: "2026-02-10"
---

# Windows File System

## NTFS (New Technology File System)

**NTFS** is the primary file system for Windows NT and later versions. It provides advanced features for reliability, security, and large volume support.

```
+----------------------------------------------------------+
|                    NTFS OVERVIEW                          |
+----------------------------------------------------------+
|                                                          |
|  Key Features:                                           |
|  +--------------------------------------------------+   |
|  | Max file size      | 16 EB (theoretical)          |   |
|  |                    | 256 TB (implementation)       |   |
|  | Max volume size    | 256 TB                       |   |
|  | Max filename       | 255 characters               |   |
|  | Journaling         | Yes (transactional)          |   |
|  | Compression        | Per-file/folder              |   |
|  | Encryption         | EFS (Encrypting File System) |   |
|  | Security           | ACLs (Access Control Lists)  |   |
|  | Hard links         | Yes                          |   |
|  | Soft links         | Yes (symlinks, junctions)    |   |
|  | Quotas             | Per-user disk quotas         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  NTFS Versions:                                          |
|  - NTFS 1.0: Windows NT 3.1                              |
|  - NTFS 1.2: Windows NT 4.0                              |
|  - NTFS 3.0: Windows 2000                                |
|  - NTFS 3.1: Windows XP and later                        |
|                                                          |
+----------------------------------------------------------+
```

## NTFS Structure

```
+----------------------------------------------------------+
|                   NTFS STRUCTURE                          |
+----------------------------------------------------------+
|                                                          |
|  Volume Layout:                                          |
|  +--------------------------------------------------+   |
|  | Boot   | MFT    | MFT    | File    | File        |   |
|  | Sector | Zone   | Mirror | Data    | Data        |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Boot Sector:                                            |
|  +--------------------------------------------------+   |
|  | - Volume size                                     |   |
|  | - Cluster size                                    |   |
|  | - MFT location                                    |   |
|  | - MFT mirror location                             |   |
|  | - Volume serial number                            |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Cluster:                                                |
|  - Basic allocation unit (like block in ext4)            |
|  - Size: 512 bytes to 64 KB                              |
|  - Default: 4 KB for volumes < 16 TB                     |
|                                                          |
+----------------------------------------------------------+
```

## Master File Table (MFT)

```
+----------------------------------------------------------+
|               MASTER FILE TABLE (MFT)                     |
+----------------------------------------------------------+
|                                                          |
|  MFT is the heart of NTFS - contains all file metadata   |
|                                                          |
|  MFT Structure:                                          |
|  +--------------------------------------------------+   |
|  | MFT Entry 0  | $MFT (MFT itself)                  |   |
|  | MFT Entry 1  | $MFTMirr (MFT mirror)              |   |
|  | MFT Entry 2  | $LogFile (Transaction log)         |   |
|  | MFT Entry 3  | $Volume (Volume information)       |   |
|  | MFT Entry 4  | $AttrDef (Attribute definitions)   |   |
|  | MFT Entry 5  | . (Root directory)                 |   |
|  | MFT Entry 6  | $Bitmap (Cluster allocation)       |   |
|  | MFT Entry 7  | $Boot (Boot sector)                |   |
|  | MFT Entry 8  | $BadClus (Bad clusters)            |   |
|  | MFT Entry 9  | $Secure (Security descriptors)     |   |
|  | MFT Entry 10 | $UpCase (Uppercase table)          |   |
|  | MFT Entry 11 | $Extend (Extended metadata)        |   |
|  | MFT Entry 12+| User files and directories         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  MFT Entry Structure (1 KB each):                        |
|  +--------------------------------------------------+   |
|  | +--------------------------------------------+    |   |
|  | |              MFT RECORD HEADER             |    |   |
|  | | - Signature ("FILE")                       |    |   |
|  | | - Sequence number                          |    |   |
|  | | - Link count                               |    |   |
|  | | - Flags (in use, directory)                |    |   |
|  | +--------------------------------------------+    |   |
|  | |           ATTRIBUTE 1                      |    |   |
|  | | ($STANDARD_INFORMATION)                    |    |   |
|  | +--------------------------------------------+    |   |
|  | |           ATTRIBUTE 2                      |    |   |
|  | | ($FILE_NAME)                               |    |   |
|  | +--------------------------------------------+    |   |
|  | |           ATTRIBUTE 3                      |    |   |
|  | | ($DATA or $INDEX_ROOT)                     |    |   |
|  | +--------------------------------------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## NTFS Attributes

```
+----------------------------------------------------------+
|                   NTFS ATTRIBUTES                         |
+----------------------------------------------------------+
|                                                          |
|  Every file is a collection of attributes                |
|                                                          |
|  Common Attributes:                                      |
|  +--------------------------------------------------+   |
|  | $STANDARD_INFORMATION                             |   |
|  | - Creation time, modification time                |   |
|  | - Access time, MFT change time                    |   |
|  | - File attributes (hidden, system, etc.)          |   |
|  | - Owner ID, security ID                           |   |
|  +--------------------------------------------------+   |
|  | $FILE_NAME                                        |   |
|  | - File name (Unicode)                             |   |
|  | - Parent directory reference                      |   |
|  | - Name types (DOS 8.3, Win32, both)               |   |
|  +--------------------------------------------------+   |
|  | $DATA                                             |   |
|  | - File content (may have multiple named streams)  |   |
|  | - Unnamed stream = default file content           |   |
|  +--------------------------------------------------+   |
|  | $INDEX_ROOT, $INDEX_ALLOCATION                    |   |
|  | - Directory entries (B+ tree)                     |   |
|  +--------------------------------------------------+   |
|  | $SECURITY_DESCRIPTOR                              |   |
|  | - Access Control List (ACL)                       |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Resident vs Non-Resident:                               |
|  - Resident: Data stored in MFT record                   |
|  - Non-Resident: Data stored in clusters                 |
|  - Small files (<900 bytes) can be fully resident        |
|                                                          |
+----------------------------------------------------------+
```

## Alternate Data Streams (ADS)

```
+----------------------------------------------------------+
|              ALTERNATE DATA STREAMS (ADS)                 |
+----------------------------------------------------------+
|                                                          |
|  NTFS files can have multiple data streams               |
|                                                          |
|  File Structure:                                         |
|  +--------------------------------------------------+   |
|  | document.txt                                      |   |
|  | +--------------------------------------------+    |   |
|  | | $DATA (unnamed - main content)             |    |   |
|  | | "This is the main file content..."         |    |   |
|  | +--------------------------------------------+    |   |
|  | | $DATA:hidden (named stream)                |    |   |
|  | | "This is hidden data..."                   |    |   |
|  | +--------------------------------------------+    |   |
|  | | $DATA:Zone.Identifier (IE/Edge marker)     |    |   |
|  | | "[ZoneTransfer]\nZoneId=3"                 |    |   |
|  | +--------------------------------------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Usage:                                                  |
|  +--------------------------------------------------+   |
|  | Create:  echo "hidden" > file.txt:hidden          |   |
|  | Read:    more < file.txt:hidden                   |   |
|  | List:    dir /r                                   |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Zone.Identifier:                                        |
|  - Added by browsers for downloaded files                |
|  - ZoneId=3 means Internet zone (triggers warning)       |
|                                                          |
+----------------------------------------------------------+
```

## NTFS Journaling

```
+----------------------------------------------------------+
|                   NTFS JOURNALING                         |
+----------------------------------------------------------+
|                                                          |
|  $LogFile - Transaction log for metadata                 |
|                                                          |
|  Purpose:                                                |
|  - Ensures file system consistency                       |
|  - Quick recovery after crash                            |
|  - Logs metadata changes before applying                 |
|                                                          |
|  Operation:                                              |
|  +--------------------------------------------------+   |
|  | 1. Write intent to $LogFile                       |   |
|  | 2. Perform actual metadata change                 |   |
|  | 3. Mark transaction complete in $LogFile          |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Recovery:                                               |
|  +--------------------------------------------------+   |
|  | On mount after crash:                             |   |
|  | - Read $LogFile                                   |   |
|  | - Redo completed transactions                     |   |
|  | - Undo incomplete transactions                    |   |
|  | - Mark volume clean                               |   |
|  +--------------------------------------------------+   |
|                                                          |
|  $UsnJrnl (USN Journal):                                 |
|  - Records changes to files and directories              |
|  - Used by backup software, search indexing              |
|  - Stores: Change type, filename, timestamp              |
|                                                          |
+----------------------------------------------------------+
```

## NTFS Permissions

```
+----------------------------------------------------------+
|                  NTFS PERMISSIONS                         |
+----------------------------------------------------------+
|                                                          |
|  Basic Permissions:                                      |
|  +--------------------------------------------------+   |
|  | Full Control     | All permissions                |   |
|  | Modify           | Read, write, execute, delete   |   |
|  | Read & Execute   | Read and run files             |   |
|  | List Contents    | View folder contents           |   |
|  | Read             | View file contents             |   |
|  | Write            | Modify file contents           |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Advanced Permissions:                                   |
|  +--------------------------------------------------+   |
|  | Traverse Folder / Execute File                    |   |
|  | List Folder / Read Data                           |   |
|  | Read Attributes                                   |   |
|  | Read Extended Attributes                          |   |
|  | Create Files / Write Data                         |   |
|  | Create Folders / Append Data                      |   |
|  | Write Attributes                                  |   |
|  | Write Extended Attributes                         |   |
|  | Delete Subfolders and Files                       |   |
|  | Delete                                            |   |
|  | Read Permissions                                  |   |
|  | Change Permissions                                |   |
|  | Take Ownership                                    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Permission Inheritance:                                 |
|  - Permissions flow from parent to child                 |
|  - Can be blocked at any level                           |
|  - Explicit permissions override inherited               |
|                                                          |
+----------------------------------------------------------+
```

## NTFS Encryption (EFS)

```
+----------------------------------------------------------+
|         ENCRYPTING FILE SYSTEM (EFS)                      |
+----------------------------------------------------------+
|                                                          |
|  EFS provides file-level encryption                      |
|                                                          |
|  How it works:                                           |
|  +--------------------------------------------------+   |
|  | 1. User marks file for encryption                 |   |
|  | 2. EFS generates File Encryption Key (FEK)        |   |
|  | 3. File content encrypted with FEK (AES)          |   |
|  | 4. FEK encrypted with user's public key           |   |
|  | 5. Encrypted FEK stored in $EFS attribute         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Encryption Structure:                                   |
|  +--------------------------------------------------+   |
|  | $DATA (encrypted file content)                    |   |
|  |     |                                             |   |
|  |     | Encrypted with FEK                          |   |
|  |     v                                             |   |
|  | $EFS Attribute:                                   |   |
|  | +--------------------------------------------+    |   |
|  | | FEK encrypted with User A's public key    |    |   |
|  | | FEK encrypted with User B's public key    |    |   |
|  | | FEK encrypted with Recovery Agent's key   |    |   |
|  | +--------------------------------------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Commands:                                               |
|  - cipher /e filename   - Encrypt                        |
|  - cipher /d filename   - Decrypt                        |
|  - cipher /u            - Update encryption keys         |
|                                                          |
+----------------------------------------------------------+
```

## NTFS Compression

```
+----------------------------------------------------------+
|                  NTFS COMPRESSION                         |
+----------------------------------------------------------+
|                                                          |
|  NTFS can compress files and folders transparently       |
|                                                          |
|  Compression Characteristics:                            |
|  +--------------------------------------------------+   |
|  | - Per-file or per-folder setting                  |   |
|  | - LZ77 algorithm (lossless)                       |   |
|  | - 16-cluster compression units                    |   |
|  | - Transparent to applications                     |   |
|  | - CPU overhead on access                          |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Sparse Files:                                           |
|  +--------------------------------------------------+   |
|  | - Files with large regions of zeros               |   |
|  | - Only non-zero clusters stored                   |   |
|  | - Used by databases, VM disk images               |   |
|  |                                                   |   |
|  | Logical view:  [Data][000000000][Data][0000]      |   |
|  | Physical:      [Data]           [Data]            |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Enable Compression:                                     |
|  - GUI: File Properties > Advanced > Compress            |
|  - CLI: compact /c filename                              |
|                                                          |
+----------------------------------------------------------+
```

## FAT32 vs NTFS

```
+----------------------------------------------------------+
|                  FAT32 vs NTFS                            |
+----------------------------------------------------------+
|                                                          |
|  +------------------+---------------+------------------+  |
|  | Feature          | FAT32         | NTFS             |  |
|  +------------------+---------------+------------------+  |
|  | Max file size    | 4 GB          | 16 TB+           |  |
|  | Max volume       | 2 TB          | 256 TB           |  |
|  | Journaling       | No            | Yes              |  |
|  | Security/ACLs    | No            | Yes              |  |
|  | Encryption       | No            | EFS              |  |
|  | Compression      | No            | Yes              |  |
|  | Hard links       | No            | Yes              |  |
|  | Quotas           | No            | Yes              |  |
|  | Compatibility    | Universal     | Windows/Linux    |  |
|  | Use case         | USB drives,   | System drives,   |  |
|  |                  | memory cards  | data volumes     |  |
|  +------------------+---------------+------------------+  |
|                                                          |
|  exFAT (Extended FAT):                                   |
|  - Designed for flash drives                             |
|  - Max file size: 16 EB                                  |
|  - No journaling or security                             |
|  - Good for SD cards, USB drives                         |
|                                                          |
+----------------------------------------------------------+
```

## ReFS (Resilient File System)

```
+----------------------------------------------------------+
|                        ReFS                               |
+----------------------------------------------------------+
|                                                          |
|  Microsoft's modern file system (Windows Server)         |
|                                                          |
|  Features:                                               |
|  +--------------------------------------------------+   |
|  | Data integrity     | Checksums for metadata/data  |   |
|  | Automatic repair   | Detect and fix corruption    |   |
|  | Storage Spaces     | Integration for virtualized  |   |
|  |                    | storage                       |   |
|  | Large volumes      | Up to 1 YB (yottabyte)       |   |
|  | No file size limit | Practical limit by volume    |   |
|  +--------------------------------------------------+   |
|                                                          |
|  What ReFS lacks (vs NTFS):                              |
|  - File-level encryption (EFS)                           |
|  - Compression                                           |
|  - Disk quotas                                           |
|  - Hard links                                            |
|  - Boot volume support                                   |
|                                                          |
|  Use Case:                                               |
|  - Storage Spaces Direct                                 |
|  - Hyper-V workloads                                     |
|  - Large data archives                                   |
|                                                          |
+----------------------------------------------------------+
```

## Exam Tips

1. **MFT:** Contains metadata for all files on NTFS
2. **$DATA attribute:** Contains actual file content
3. **ADS:** Files can have multiple data streams
4. **$LogFile:** Transaction log for journaling
5. **EFS:** File-level encryption using public key
6. **FAT32:** 4 GB max file size, universal compatibility

**Common Questions:**
- What is MFT in NTFS?
- Explain NTFS permissions
- Difference between FAT32 and NTFS
- What are Alternate Data Streams?

## Summary

```
+----------------------------------------------------------+
|            WINDOWS FILE SYSTEM SUMMARY                    |
+----------------------------------------------------------+
|                                                          |
|  NTFS:                                                   |
|  - Primary Windows file system                           |
|  - Journaling for reliability                            |
|  - Security (ACLs), encryption (EFS), compression        |
|                                                          |
|  MFT:                                                    |
|  - Contains all file metadata                            |
|  - Files are collections of attributes                   |
|  - Small files can be resident in MFT                    |
|                                                          |
|  KEY FEATURES:                                           |
|  - Alternate Data Streams (ADS)                          |
|  - Transaction logging ($LogFile)                        |
|  - Per-file/folder permissions                           |
|  - Encryption and compression                            |
|                                                          |
|  OTHER FILE SYSTEMS:                                     |
|  - FAT32: Universal, limited features                    |
|  - exFAT: Flash drives, large files                      |
|  - ReFS: Data integrity, large volumes                   |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **NTFS** is the primary file system for modern Windows
2. **MFT** (Master File Table) stores all file metadata
3. Files are collections of **attributes** ($DATA, $FILE_NAME, etc.)
4. **ADS** allows multiple data streams per file
5. **Journaling** ($LogFile) ensures consistency
6. **EFS** provides file-level encryption
7. **NTFS permissions** use Access Control Lists
8. **FAT32** has universal compatibility but limited features
