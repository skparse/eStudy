---
title: "Change Control"
lastUpdated: "2024-02-10"
---

# Change Control in Software Configuration Management

Change Control is the systematic process of managing all changes made to a software product to ensure that no unnecessary modifications are made, all changes are documented, and services are not unnecessarily disrupted.

---

## What is Change Control?

Change Control is a formal process used to ensure that changes to a software product are introduced in a controlled and coordinated manner.

### Core Concept

```
+------------------+     +------------------+     +------------------+
|  Change Request  |---->|  Evaluation &    |---->|  Implementation  |
|  Submission      |     |  Approval        |     |  & Verification  |
+------------------+     +------------------+     +------------------+
        |                        |                        |
        v                        v                        v
    Document             Assess Impact            Execute with
    the Need             Get Authorization        Quality Assurance
```

---

## Why Change Control?

### Without Change Control

```
+------------------+
|   Uncontrolled   |
|   Environment    |
+------------------+
        |
   +----+----+
   |    |    |
   v    v    v
 Chaos  Bugs  Conflicts
   |    |    |
   +----+----+
        |
        v
+------------------+
|   System         |
|   Instability    |
+------------------+
```

### With Change Control

| Benefit | Description |
|---------|-------------|
| **Traceability** | Track every change and its rationale |
| **Quality** | Ensure changes don't degrade system |
| **Communication** | All stakeholders informed |
| **Accountability** | Clear ownership of changes |
| **Risk Reduction** | Assess impact before implementation |
| **Compliance** | Meet regulatory requirements |

---

## Software Configuration Management (SCM) Context

Change Control is a key component of SCM, which includes:

```
+--------------------------------------------------+
|        Software Configuration Management          |
+--------------------------------------------------+
|                                                   |
|  +--------------+  +--------------+               |
|  | Configuration|  |   Change     |              |
|  | Identification|  |   Control    |              |
|  +--------------+  +--------------+               |
|                                                   |
|  +--------------+  +--------------+               |
|  | Configuration|  | Configuration|               |
|  | Status       |  | Auditing     |               |
|  | Accounting   |  |              |               |
|  +--------------+  +--------------+               |
|                                                   |
+--------------------------------------------------+
```

---

## Configuration Items (CI)

### What is a Configuration Item?

A Configuration Item is any component that needs to be managed to deliver a software product.

### Types of Configuration Items

| Type | Examples |
|------|----------|
| **Software** | Source code, executables, libraries |
| **Documentation** | Requirements, design docs, user manuals |
| **Data** | Databases, configuration files, test data |
| **Hardware** | Servers, network equipment |
| **Tools** | Compilers, IDEs, testing tools |

### CI Identification

```
CI Naming Convention:
+----------------------------------+
|  PROJECT-TYPE-NUMBER-VERSION     |
+----------------------------------+
|  Example: PROJ-SRC-001-v1.2      |
|                                  |
|  PROJ = Project identifier       |
|  SRC  = Source code              |
|  001  = Sequential number        |
|  v1.2 = Version                  |
+----------------------------------+
```

---

## Baselines

### What is a Baseline?

A baseline is a formally reviewed and agreed-upon specification or product that serves as the basis for further development.

### Types of Baselines

```
Development Timeline:
+--------+     +--------+     +--------+     +--------+
|Functional|-->| Design |-->| Product|-->|Operational|
|Baseline |   |Baseline|   |Baseline|   |Baseline   |
+--------+     +--------+     +--------+     +--------+
    |              |              |              |
Requirements   Architecture    Code         Deployed
Approved       Approved       Released      System
```

| Baseline Type | Contents | When Created |
|---------------|----------|--------------|
| **Functional** | Requirements specification | After requirements approval |
| **Allocated** | System design specification | After design approval |
| **Design** | Detailed design documents | After detailed design |
| **Product** | Tested software ready for release | After testing |
| **Operational** | Deployed system configuration | After deployment |

---

## Change Control Process

### Complete Change Control Flow

```
+------------------+
|  1. Request      |
|  Submission      |
+--------+---------+
         |
         v
+--------+---------+
|  2. Registration |
|  & Logging       |
+--------+---------+
         |
         v
+--------+---------+
|  3. Initial      |
|  Review          |
+--------+---------+
         |
    +----+----+
    |         |
    v         v
Rejected   Accepted
    |         |
    |         v
    |  +------+-------+
    |  |  4. Impact   |
    |  |  Analysis    |
    |  +------+-------+
    |         |
    |         v
    |  +------+-------+
    |  |  5. CCB      |
    |  |  Review      |
    |  +------+-------+
    |         |
    |    +----+----+
    |    |         |
    |    v         v
    | Rejected  Approved
    |    |         |
    |    |         v
    |    |  +------+-------+
    |    |  |  6. Schedule |
    |    |  |  & Assign    |
    |    |  +------+-------+
    |    |         |
    |    |         v
    |    |  +------+-------+
    |    |  |  7. Implement|
    |    |  +------+-------+
    |    |         |
    |    |         v
    |    |  +------+-------+
    |    |  |  8. Verify   |
    |    |  |  & Test      |
    |    |  +------+-------+
    |    |         |
    |    |         v
    |    |  +------+-------+
    |    |  |  9. Release  |
    |    |  +------+-------+
    |    |         |
    +----+---------+
         |
         v
+--------+---------+
|  10. Close &     |
|  Document        |
+------------------+
```

---

## Change Control Board (CCB)

### What is CCB?

The Change Control Board is a group of people responsible for evaluating, approving, rejecting, or deferring changes.

### CCB Composition

| Role | Responsibility |
|------|----------------|
| **Chairperson** | Lead meetings, final authority |
| **Project Manager** | Schedule and resource impact |
| **Technical Lead** | Technical feasibility |
| **QA Representative** | Quality impact |
| **Customer Representative** | Business needs |
| **Configuration Manager** | SCM procedures |

### CCB Meeting Process

```
1. Review pending change requests
         |
         v
2. Analyze impact assessment
         |
         v
3. Discuss alternatives
         |
         v
4. Make decision (Approve/Reject/Defer)
         |
         v
5. Assign priority and resources
         |
         v
6. Document decision
```

---

## Change Request Form

### Standard Change Request Elements

| Section | Contents |
|---------|----------|
| **Identification** | CR number, date, requestor |
| **Classification** | Type, priority, severity |
| **Description** | Problem/enhancement description |
| **Justification** | Business reason for change |
| **Impact Analysis** | Affected CIs, resources, schedule |
| **Risk Assessment** | Potential risks |
| **Test Plan** | Verification approach |
| **Approval** | Signatures, dates |

### Sample Change Request

```
+--------------------------------------------------+
|            CHANGE REQUEST FORM                    |
+--------------------------------------------------+
| CR Number: CR-2024-0156                          |
| Date: 2024-02-10                                 |
| Requestor: John Smith                            |
| Priority: High                                   |
| Type: Bug Fix                                    |
+--------------------------------------------------+
| Description:                                     |
| Login timeout occurs after 5 minutes instead    |
| of configured 30 minutes.                        |
+--------------------------------------------------+
| Impact:                                          |
| - Files: auth.c, session.c                      |
| - Effort: 8 hours                               |
| - Schedule: Can be completed in current sprint  |
+--------------------------------------------------+
| Risk: Low - isolated change                      |
+--------------------------------------------------+
| CCB Decision: APPROVED                           |
| Approved by: Jane Doe (CCB Chair)               |
| Date: 2024-02-11                                |
+--------------------------------------------------+
```

---

## Change Classification

### By Type

| Type | Description |
|------|-------------|
| **Corrective** | Bug fixes, error corrections |
| **Adaptive** | Environment changes, platform updates |
| **Perfective** | Performance improvements, new features |
| **Preventive** | Technical debt, code refactoring |

### By Priority

| Priority | Response Time | Examples |
|----------|---------------|----------|
| **Emergency** | Immediate | Security breach, system down |
| **High** | 1-2 days | Major functionality affected |
| **Medium** | 1-2 weeks | Minor issues, enhancements |
| **Low** | Next release | Nice-to-have features |

### By Severity

| Severity | Impact |
|----------|--------|
| **Critical** | System unusable |
| **Major** | Major function impaired |
| **Minor** | Minor function impaired |
| **Cosmetic** | Visual/text issues |

---

## Impact Analysis

### Impact Assessment Areas

```
+------------------+
|  IMPACT ANALYSIS |
+--------+---------+
         |
    +----+----+----+----+
    |    |    |    |    |
    v    v    v    v    v
+--++---++---++---++----+
|Tech||Sche||Cost||Risk||Qual|
|nica||dule||    ||    ||ity |
|l   ||    ||    ||    ||    |
+---++----++----++----++-----+
```

### Impact Checklist

| Area | Questions |
|------|-----------|
| **Technical** | What CIs are affected? Dependencies? |
| **Schedule** | When can change be implemented? |
| **Cost** | What resources are needed? |
| **Risk** | What could go wrong? |
| **Quality** | How to verify the change? |
| **Users** | How are users affected? |

---

## Configuration Status Accounting

### What is CSA?

Configuration Status Accounting tracks and reports the status of configuration items and change requests throughout the project lifecycle.

### CSA Reports

| Report | Contents |
|--------|----------|
| **CI Status** | Current state of all CIs |
| **Change Log** | All changes with status |
| **Baseline History** | Baseline progression |
| **Variance Report** | Deviations from baseline |
| **Audit Trail** | History of all activities |

### Sample Status Report

```
+--------------------------------------------------+
|        CONFIGURATION STATUS REPORT                |
|        Date: 2024-02-10                          |
+--------------------------------------------------+
| CHANGE REQUESTS:                                 |
| - Total: 45                                      |
| - Open: 12                                       |
| - In Progress: 8                                 |
| - Closed: 25                                     |
|                                                  |
| BY PRIORITY:                                     |
| - Emergency: 0                                   |
| - High: 3                                        |
| - Medium: 15                                     |
| - Low: 27                                        |
|                                                  |
| CURRENT BASELINE: v2.1                           |
| NEXT RELEASE: v2.2 (Scheduled: 2024-03-01)      |
+--------------------------------------------------+
```

---

## Configuration Auditing

### Types of Audits

| Audit Type | Purpose |
|------------|---------|
| **Functional Configuration Audit (FCA)** | Verify software performs as specified |
| **Physical Configuration Audit (PCA)** | Verify documentation matches software |

### Audit Process

```
1. Plan audit scope and criteria
         |
         v
2. Prepare audit checklist
         |
         v
3. Conduct audit
         |
         v
4. Document findings
         |
         v
5. Report results
         |
         v
6. Follow up on corrective actions
```

---

## Emergency Change Procedure

### Emergency Change Flow

```
+------------------+
|  Emergency       |
|  Identified      |
+--------+---------+
         |
         v
+--------+---------+
|  Verbal Approval |
|  from CCB Chair  |
+--------+---------+
         |
         v
+--------+---------+
|  Implement       |
|  Change          |
+--------+---------+
         |
         v
+--------+---------+
|  Retrospective   |
|  Documentation   |
+--------+---------+
         |
         v
+--------+---------+
|  CCB Review      |
|  (Post-hoc)      |
+------------------+
```

### Emergency Criteria

| Criteria | Description |
|----------|-------------|
| Security breach | System compromised |
| System down | Production unavailable |
| Data loss | Critical data at risk |
| Compliance | Legal/regulatory deadline |

---

## Tools for Change Control

| Tool Category | Examples |
|---------------|----------|
| **Issue Trackers** | Jira, Azure DevOps, GitHub Issues |
| **SCM Tools** | Git, SVN, Perforce |
| **Documentation** | Confluence, SharePoint |
| **Automation** | Jenkins, GitHub Actions |
| **ITSM** | ServiceNow, BMC Remedy |

---

## Exam Tips

1. **Know the Process**: Complete change control flow
2. **CCB Role**: Composition and responsibilities
3. **Configuration Items**: Types and identification
4. **Baselines**: Types and when created
5. **Change Classification**: Type, priority, severity
6. **Impact Analysis**: Key areas to assess
7. **Audits**: FCA vs PCA differences

---

## Best Practices

| Practice | Description |
|----------|-------------|
| **Document Everything** | Maintain complete records |
| **Assess Before Implementing** | Always do impact analysis |
| **Test Changes** | Verify in test environment first |
| **Communicate** | Inform all stakeholders |
| **Review Regularly** | Periodic process improvement |
| **Automate** | Use tools for tracking and workflow |

---

## Summary

- Change Control manages all modifications systematically
- Configuration Items are tracked and baselined
- CCB evaluates and approves changes
- Change Requests document need, impact, and approval
- Classification by type, priority, and severity
- Impact analysis assesses technical, schedule, cost risks
- Configuration Status Accounting tracks all CIs and changes
- Audits verify compliance and accuracy
- Emergency procedures allow fast response when needed

---

## Key Terms

| Term | Definition |
|------|------------|
| **Change Control** | Systematic process for managing changes |
| **CCB** | Change Control Board - approval authority |
| **Configuration Item** | Component under configuration management |
| **Baseline** | Approved specification serving as reference |
| **Change Request** | Formal document proposing a change |
| **Impact Analysis** | Assessment of change consequences |
| **FCA** | Functional Configuration Audit |
| **PCA** | Physical Configuration Audit |
| **CSA** | Configuration Status Accounting |
