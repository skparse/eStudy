---
title: Cloud Deployment Models
lastUpdated: 2024-01-15
---

# Cloud Deployment Models

## Overview

Cloud deployment models define where cloud infrastructure is located and who has access.

```
Cloud Deployment Models:
+--------+   +--------+   +--------+   +----------+
| Public |   |Private |   | Hybrid |   |Community |
| Cloud  |   | Cloud  |   | Cloud  |   |  Cloud   |
+--------+   +--------+   +--------+   +----------+
```

---

## Public Cloud

### Definition

Cloud resources owned and operated by third-party provider, shared among multiple customers.

```
+------------------------------------------+
|           Public Cloud Provider           |
|                                           |
|  +-------+  +-------+  +-------+         |
|  | Org A |  | Org B |  | Org C |  ...    |
|  +-------+  +-------+  +-------+         |
|                                           |
|  Shared infrastructure, isolated data    |
+------------------------------------------+
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Ownership | Third-party provider |
| Access | Via Internet |
| Cost Model | Pay-per-use |
| Scalability | Virtually unlimited |
| Multi-tenant | Shared resources |

### Examples

| Provider | Services |
|----------|----------|
| AWS | EC2, S3, Lambda |
| Microsoft Azure | VMs, Blob Storage |
| Google Cloud | Compute Engine, GCS |
| IBM Cloud | Cloud servers |

### Advantages

- No capital expenditure
- High scalability
- No maintenance
- Geographic distribution
- Automatic updates

### Disadvantages

- Less control
- Security concerns
- Compliance challenges
- Vendor lock-in
- Latency for sensitive apps

---

## Private Cloud

### Definition

Cloud infrastructure operated solely for a single organization.

```
+------------------------------------------+
|           Organization's Data Center      |
|                                           |
|  +----------------------------------+    |
|  |         Private Cloud            |    |
|  |  +-------+ +-------+ +-------+  |    |
|  |  | Dept A| | Dept B| | Dept C| |    |
|  |  +-------+ +-------+ +-------+  |    |
|  +----------------------------------+    |
|                                           |
|  Single organization, private infra      |
+------------------------------------------+
```

### Types

| Type | Location |
|------|----------|
| On-premises | Organization's data center |
| Hosted | Third-party facility |
| Virtual Private | Isolated section in public cloud |

### Characteristics

| Feature | Description |
|---------|-------------|
| Ownership | Organization or provider |
| Access | Private network |
| Cost Model | Capital + operational |
| Control | Full control |
| Security | Enhanced |

### Technologies

| Technology | Description |
|------------|-------------|
| VMware vSphere | Virtualization platform |
| OpenStack | Open-source cloud platform |
| Microsoft Azure Stack | Private Azure |
| CloudFoundry | PaaS platform |

### Advantages

- Full control
- Enhanced security
- Compliance easier
- Customization
- Predictable performance

### Disadvantages

- High upfront cost
- Maintenance burden
- Limited scalability
- Requires expertise
- Single point of failure

---

## Hybrid Cloud

### Definition

Combination of public and private clouds working together.

```
+------------------------------------------+
|              Hybrid Cloud                 |
|                                           |
|  +----------------+  +----------------+  |
|  | Private Cloud  |  | Public Cloud   |  |
|  | (Sensitive     |==| (Scalable      |  |
|  |  workloads)    |  |  workloads)    |  |
|  +----------------+  +----------------+  |
|                                           |
|  Connected via VPN or dedicated link     |
+------------------------------------------+
```

### Use Cases

| Use Case | Private | Public |
|----------|---------|--------|
| Sensitive Data | Stored securely | Never sent |
| Development | - | Testing environments |
| Production | Core apps | Cloud bursting |
| Backup | Primary | Secondary |

### Cloud Bursting

```
Normal Load:        [Private Cloud handles]

Peak Load:          [Private] + [Overflow to Public]

Example:
- E-commerce during Black Friday
- Tax filing deadline
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Flexibility | Best of both worlds |
| Cost | Optimized spending |
| Security | Sensitive data in private |
| Scalability | Burst to public |

### Advantages

- Flexibility
- Cost optimization
- Scalability
- Security for sensitive data
- Gradual cloud adoption

### Disadvantages

- Complex management
- Integration challenges
- Networking complexity
- Potential security gaps
- Multiple vendors

---

## Community Cloud

### Definition

Cloud infrastructure shared by organizations with common concerns (security, compliance, jurisdiction).

```
+------------------------------------------+
|           Community Cloud                 |
|                                           |
|  +-------+  +-------+  +-------+         |
|  | Hosp A|  | Hosp B|  | Hosp C|         |
|  +-------+  +-------+  +-------+         |
|                                           |
|  Shared by healthcare organizations      |
|  Common compliance: HIPAA                |
+------------------------------------------+
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Ownership | Community members or provider |
| Access | Limited to community |
| Cost | Shared among members |
| Governance | Collaborative |

### Examples

| Community | Members |
|-----------|---------|
| Healthcare | Hospitals, clinics |
| Government | Government agencies |
| Financial | Banks, insurance |
| Research | Universities, labs |

### Advantages

- Shared costs
- Common compliance
- Industry collaboration
- Better than public for compliance
- Cheaper than private

### Disadvantages

- Limited scalability
- Governance challenges
- Shared responsibility
- Less flexible

---

## Deployment Model Comparison

| Aspect | Public | Private | Hybrid | Community |
|--------|--------|---------|--------|-----------|
| Cost | Low | High | Medium | Shared |
| Control | Low | High | Medium | Medium |
| Security | Medium | High | High | High |
| Scalability | High | Limited | High | Medium |
| Compliance | Difficult | Easy | Flexible | Industry-specific |
| Management | Provider | Organization | Both | Shared |

---

## Choosing a Deployment Model

| Requirement | Recommended |
|-------------|-------------|
| Maximum scalability | Public |
| Data security critical | Private |
| Variable workloads | Hybrid |
| Industry compliance | Community/Private |
| Low budget | Public |
| Full control needed | Private |

---

## Previous Year Questions

> **UGC-NET 2023**: Cloud infrastructure shared by multiple organizations:
>
> **Answer**: **Public Cloud** (or Community Cloud if same industry)

> **GATE 2023**: Combination of public and private cloud:
>
> **Answer**: **Hybrid Cloud**

> **UGC-NET 2022**: AWS, Azure are examples of:
>
> **Answer**: **Public Cloud**

> **UGC-NET 2021**: Most secure deployment model:
>
> **Answer**: **Private Cloud**

---

*Add your own notes below:*
