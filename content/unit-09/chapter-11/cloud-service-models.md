---
title: Cloud Service Models
lastUpdated: 2024-01-15
---

# Cloud Service Models

## Overview

**Cloud computing** delivers computing services over the Internet ("the cloud").

```
+---------------------------------------------------+
|                  Cloud Computing                   |
|                                                    |
|    On-demand | Scalable | Pay-per-use | Remote    |
+---------------------------------------------------+
```

---

## Cloud Service Models

```
     You Manage                  Provider Manages
         <-------------------------->

         +---------------------------+
SaaS:    | [Applications]           |  Gmail, Salesforce
         +---------------------------+

         +---------------------------+
PaaS:    | [Applications]           |  Heroku, Google App Engine
         | [Runtime/Middleware]     |
         +---------------------------+

         +---------------------------+
IaaS:    | [Applications]           |  AWS EC2, Azure VMs
         | [Runtime/Middleware]     |
         | [OS]                     |
         +---------------------------+

On-Prem: | Everything              |  Traditional
```

---

## IaaS (Infrastructure as a Service)

### Definition

Provider manages infrastructure; user manages OS and above.

### Components Provided

| Component | Provider Manages |
|-----------|------------------|
| Servers | Physical hardware |
| Storage | Disks, SAN, NAS |
| Networking | Routers, switches |
| Virtualization | Hypervisor |

### User Manages

- Operating System
- Middleware
- Runtime
- Applications
- Data

### Examples

| Provider | Service |
|----------|---------|
| AWS | EC2, S3 |
| Azure | Virtual Machines |
| Google | Compute Engine |
| DigitalOcean | Droplets |

### Use Cases

- Development and testing
- Website hosting
- High-performance computing
- Big data analysis
- Backup and recovery

---

## PaaS (Platform as a Service)

### Definition

Provider manages infrastructure and platform; user manages applications.

### Components Provided

| Component | Provider Manages |
|-----------|------------------|
| Infrastructure | Servers, storage, network |
| Operating System | Linux, Windows |
| Middleware | Application server |
| Runtime | Java, Python, Node.js |
| Development Tools | Databases, APIs |

### User Manages

- Applications
- Data

### Examples

| Provider | Service |
|----------|---------|
| Google | App Engine |
| Heroku | Cloud Platform |
| AWS | Elastic Beanstalk |
| Microsoft | Azure App Service |
| Salesforce | Force.com |

### Use Cases

- Application development
- API development
- Database management
- Business intelligence
- IoT applications

---

## SaaS (Software as a Service)

### Definition

Provider manages everything; user only uses the application.

### Components Provided

| Component | Provider Manages |
|-----------|------------------|
| Infrastructure | All hardware |
| Platform | OS, runtime |
| Software | Application |
| Maintenance | Updates, patches |

### User Manages

- User accounts
- Configuration
- Data input

### Examples

| Category | Examples |
|----------|----------|
| Email | Gmail, Outlook 365 |
| CRM | Salesforce, HubSpot |
| Office | Google Workspace, Microsoft 365 |
| Storage | Dropbox, Google Drive |
| Video | Netflix, YouTube Premium |
| HR | Workday, SAP SuccessFactors |

### Use Cases

- Email and collaboration
- Customer relationship management
- Enterprise resource planning
- Human resource management
- Financial applications

---

## Service Model Comparison

| Aspect | IaaS | PaaS | SaaS |
|--------|------|------|------|
| Control | High | Medium | Low |
| Flexibility | High | Medium | Low |
| Complexity | High | Medium | Low |
| Cost | Variable | Medium | Predictable |
| Scalability | Manual | Automatic | Built-in |
| User | IT Admin | Developer | End User |

---

## Responsibility Model

```
                    On-Prem   IaaS    PaaS    SaaS
+----------------+
| Applications   |    U        U       U       P
+----------------+
| Data           |    U        U       U       P*
+----------------+
| Runtime        |    U        U       P       P
+----------------+
| Middleware     |    U        U       P       P
+----------------+
| O/S            |    U        U       P       P
+----------------+
| Virtualization |    U        P       P       P
+----------------+
| Servers        |    U        P       P       P
+----------------+
| Storage        |    U        P       P       P
+----------------+
| Networking     |    U        P       P       P
+----------------+

U = User manages
P = Provider manages
P* = Shared responsibility
```

---

## Other Service Models

| Model | Description |
|-------|-------------|
| FaaS | Function as a Service (Serverless) |
| DaaS | Desktop as a Service |
| BaaS | Backend as a Service |
| DBaaS | Database as a Service |
| CaaS | Container as a Service |

### FaaS (Serverless)

```
Event --> Function --> Result

Examples: AWS Lambda, Azure Functions

Benefits:
- No server management
- Auto-scaling
- Pay per execution
```

---

## Benefits of Cloud Services

| Benefit | Description |
|---------|-------------|
| Cost Savings | No upfront capital |
| Scalability | Scale up/down easily |
| Reliability | Provider handles failures |
| Mobility | Access from anywhere |
| Focus | Focus on core business |
| Updates | Automatic updates |

---

## Previous Year Questions

> **UGC-NET 2023**: Gmail is an example of:
>
> **Answer**: **SaaS (Software as a Service)**

> **GATE 2023**: In PaaS, user manages:
>
> **Answer**: **Applications and Data**

> **UGC-NET 2022**: AWS EC2 is an example of:
>
> **Answer**: **IaaS (Infrastructure as a Service)**

> **UGC-NET 2021**: Which service model provides maximum control?
>
> **Answer**: **IaaS**

---

*Add your own notes below:*
