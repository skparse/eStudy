---
title: Virtualization
lastUpdated: 2024-01-15
---

# Virtualization

## Overview

**Virtualization** creates virtual versions of computing resources (servers, storage, networks) using software.

```
Physical Server:            Virtualized Server:
+-------------+            +-------------+
|   App A     |            | VM1 | VM2 | VM3 |
+-------------+            +-----+-----+-----+
|     OS      |            | OS  | OS  | OS  |
+-------------+            +-----+-----+-----+
|  Hardware   |            |   Hypervisor    |
+-------------+            +-----------------+
                           |    Hardware     |
                           +-----------------+
```

---

## Types of Virtualization

| Type | Description |
|------|-------------|
| Server | Multiple VMs on one physical server |
| Desktop | Virtual desktops delivered remotely |
| Network | Virtualize network functions |
| Storage | Abstract storage from physical disks |
| Application | Run apps in isolated environments |

---

## Hypervisor

**Hypervisor** (Virtual Machine Monitor) creates and manages virtual machines.

### Type 1: Bare Metal

```
+-------+  +-------+  +-------+
|  VM1  |  |  VM2  |  |  VM3  |
+-------+  +-------+  +-------+
+-----------------------------+
|      Type 1 Hypervisor      |
|   (VMware ESXi, Hyper-V)    |
+-----------------------------+
|         Hardware            |
+-----------------------------+

Runs directly on hardware
Used in enterprise/data centers
```

### Type 2: Hosted

```
+-------+  +-------+
|  VM1  |  |  VM2  |
+-------+  +-------+
+-----------------------------+
|      Type 2 Hypervisor      |
| (VirtualBox, VMware Workstation)
+-----------------------------+
|      Host Operating System  |
+-----------------------------+
|         Hardware            |
+-----------------------------+

Runs on host OS
Used for development, testing
```

### Hypervisor Examples

| Type | Examples |
|------|----------|
| Type 1 | VMware ESXi, Microsoft Hyper-V, Xen, KVM |
| Type 2 | VirtualBox, VMware Workstation, Parallels |

---

## Virtual Machine (VM)

### VM Components

| Component | Description |
|-----------|-------------|
| vCPU | Virtual CPU |
| vRAM | Virtual memory |
| vNIC | Virtual network interface |
| Virtual Disk | Disk image file |

### VM Benefits

| Benefit | Description |
|---------|-------------|
| Consolidation | Multiple VMs per server |
| Isolation | VMs are independent |
| Portability | Move VMs between hosts |
| Snapshots | Point-in-time backups |
| Scalability | Easy to add resources |

---

## Containers

### Containers vs VMs

```
VMs:                          Containers:
+-----+ +-----+ +-----+      +-----+ +-----+ +-----+
|App A| |App B| |App C|      |App A| |App B| |App C|
+-----+ +-----+ +-----+      +-----+ +-----+ +-----+
| OS  | | OS  | | OS  |      |Bins | |Bins | |Bins |
+-----+ +-----+ +-----+      +-----+ +-----+ +-----+
+--------------------+       +--------------------+
|    Hypervisor      |       | Container Runtime  |
+--------------------+       +--------------------+
|      Hardware      |       |   Host OS          |
+--------------------+       +--------------------+
                             |    Hardware        |
                             +--------------------+

VMs: Full OS per instance
Containers: Share host OS kernel
```

### Container Technologies

| Technology | Description |
|------------|-------------|
| Docker | Popular container platform |
| Kubernetes | Container orchestration |
| Podman | Docker alternative |
| containerd | Container runtime |

### Container Benefits

| Benefit | Description |
|---------|-------------|
| Lightweight | Share OS kernel |
| Fast startup | Seconds vs minutes |
| Portable | Run anywhere |
| Efficient | Less resource usage |
| Consistent | Same environment everywhere |

---

## VM vs Container Comparison

| Feature | VM | Container |
|---------|-----|-----------|
| Boot Time | Minutes | Seconds |
| Size | GBs | MBs |
| Isolation | Strong | Process-level |
| OS | Any | Same as host |
| Performance | Near-native | Native |
| Use Case | Legacy apps | Microservices |

---

## Virtualization Benefits

| Benefit | Description |
|---------|-------------|
| Cost Reduction | Fewer physical servers |
| Energy Savings | Less power, cooling |
| Flexibility | Easy provisioning |
| Disaster Recovery | VM replication |
| High Availability | Live migration |
| Testing | Isolated environments |

---

## Live Migration

```
Host A                       Host B
+-------+                   +-------+
|  VM   |  === Migrate ===> |  VM   |
+-------+                   +-------+
| Hyper |                   | Hyper |
+-------+                   +-------+

VM moves without downtime
Memory, state transferred
```

---

## Network Virtualization

### Virtual Switches

```
+-------+  +-------+  +-------+
|  VM1  |  |  VM2  |  |  VM3  |
+---+---+  +---+---+  +---+---+
    |          |          |
+---+----------+----------+---+
|      Virtual Switch         |
+-----------------------------+
            |
+-----------------------------+
|     Physical Network        |
+-----------------------------+
```

### Software-Defined Networking (SDN)

| Component | Description |
|-----------|-------------|
| Control Plane | Centralized controller |
| Data Plane | Switches, routers |
| API | Programmable interface |

---

## Storage Virtualization

```
+------+  +------+  +------+
| Disk |  | Disk |  | Disk |
+------+  +------+  +------+
    |         |         |
+---+---------+---------+---+
|    Storage Virtualization  |
|      (Virtual Pool)        |
+----------------------------+
         |
    Virtual Disks
    /     |     \
+----+ +----+ +----+
|VM1 | |VM2 | |VM3 |
+----+ +----+ +----+
```

### Types

| Type | Description |
|------|-------------|
| Block | SAN virtualization |
| File | NAS virtualization |
| Object | Cloud storage |

---

## Previous Year Questions

> **UGC-NET 2023**: Hypervisor running directly on hardware:
>
> **Answer**: **Type 1 (Bare Metal)**

> **GATE 2023**: Containers share:
>
> **Answer**: **Host OS kernel**

> **UGC-NET 2022**: Example of Type 1 hypervisor:
>
> **Answer**: **VMware ESXi, Microsoft Hyper-V**

> **UGC-NET 2021**: Main benefit of virtualization:
>
> **Answer**: **Server consolidation, cost reduction**

---

*Add your own notes below:*
