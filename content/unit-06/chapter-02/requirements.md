---
title: "Requirements Analysis"
lastUpdated: "2026-02-10"
---

# Requirements Analysis

Requirements analysis is the process of determining user expectations for a new or modified product. It involves identifying stakeholder needs, analyzing and documenting requirements, and ensuring all parties have a shared understanding of what the system should do.

---

## What is Requirements Engineering?

Requirements Engineering (RE) is a systematic process for eliciting, organizing, and documenting the requirements of a system, and establishing and maintaining agreement between the customer and the project team.

### Requirements Engineering Process

```
+------------------+     +------------------+     +------------------+
|    Elicitation   |---->|    Analysis      |---->|  Specification   |
|                  |     |                  |     |                  |
| - Interviews     |     | - Categorize     |     | - Document       |
| - Surveys        |     | - Prioritize     |     | - SRS            |
| - Observation    |     | - Negotiate      |     | - Use Cases      |
| - Workshops      |     | - Resolve        |     | - Models         |
+------------------+     +------------------+     +------------------+
         ^                                                 |
         |                                                 v
         |               +------------------+     +------------------+
         +---------------|   Management     |<----|   Validation     |
                         |                  |     |                  |
                         | - Track changes  |     | - Review         |
                         | - Version control|     | - Prototyping    |
                         | - Traceability   |     | - Testing        |
                         +------------------+     +------------------+
```

---

## Types of Requirements

### Functional vs Non-Functional Requirements

```
+------------------------------------------------------------------+
|                        REQUIREMENTS                               |
+------------------------------------------------------------------+
|                              |                                    |
|    FUNCTIONAL                |        NON-FUNCTIONAL              |
|    (What the system does)    |        (How the system does it)    |
|                              |                                    |
| - User authentication        | - Performance (response time)      |
| - Data processing            | - Security (encryption)            |
| - Report generation          | - Reliability (uptime)             |
| - Search functionality       | - Scalability (users)              |
| - Payment processing         | - Usability (ease of use)          |
|                              | - Maintainability                  |
+------------------------------------------------------------------+
```

### Requirements Classification

| Category | Type | Example |
|----------|------|---------|
| **Functional** | Business Rules | "System shall calculate tax at 18%" |
| **Functional** | User Interaction | "User shall be able to search products" |
| **Functional** | Data Processing | "System shall generate monthly reports" |
| **Non-Functional** | Performance | "Page load time < 3 seconds" |
| **Non-Functional** | Security | "Passwords must be encrypted" |
| **Non-Functional** | Reliability | "System uptime > 99.9%" |
| **Non-Functional** | Usability | "New user learns system in < 2 hours" |
| **Non-Functional** | Scalability | "Support 10,000 concurrent users" |

### FURPS+ Model

```
+------------------------------------------------------------------+
|                         FURPS+ MODEL                              |
+------------------------------------------------------------------+
|                                                                   |
|  F - Functionality    : Features, capabilities, security         |
|  U - Usability        : Human factors, aesthetics, documentation |
|  R - Reliability      : Frequency of failure, recoverability     |
|  P - Performance      : Speed, efficiency, throughput            |
|  S - Supportability   : Maintainability, testability, flexibility|
|                                                                   |
|  + Additional:                                                    |
|    - Design constraints                                           |
|    - Implementation requirements                                  |
|    - Interface requirements                                       |
|    - Physical requirements                                        |
+------------------------------------------------------------------+
```

---

## Requirements Elicitation Techniques

### 1. Interviews

```
+------------------------------------------------------------------+
|                       INTERVIEW PROCESS                           |
+------------------------------------------------------------------+
|                                                                   |
|  Preparation:                                                     |
|  +------------+     +------------+     +------------+             |
|  | Identify   |---->| Prepare    |---->| Schedule   |             |
|  | Stakeholders|    | Questions  |     | Meetings   |             |
|  +------------+     +------------+     +------------+             |
|                                                                   |
|  Types of Questions:                                              |
|  +------------------+------------------------------------------+  |
|  | Open-ended       | "Describe your typical workflow"        |  |
|  | Closed           | "Do you need email notifications?"      |  |
|  | Probing          | "Can you elaborate on that process?"    |  |
|  | Leading (avoid)  | "Don't you think X is better?"          |  |
|  +------------------+------------------------------------------+  |
|                                                                   |
+------------------------------------------------------------------+
```

### 2. Questionnaires/Surveys

Best for gathering information from a large number of stakeholders.

| Advantage | Disadvantage |
|-----------|--------------|
| Cost-effective | Low response rate |
| Reaches many people | No follow-up questions |
| Anonymity possible | May misinterpret questions |
| Quantifiable results | Limited depth |

### 3. Observation (Ethnography)

```
+------------------------------------------------------------------+
|                     OBSERVATION PROCESS                           |
+------------------------------------------------------------------+
|                                                                   |
|  Observer                     Workplace                           |
|     |                            |                                |
|     |    +------------------+    |                                |
|     +--->| Watch & Record   |<---+                                |
|          |                  |                                     |
|          | - User actions   |                                     |
|          | - System usage   |                                     |
|          | - Pain points    |                                     |
|          | - Workarounds    |                                     |
|          +------------------+                                     |
|                  |                                                |
|                  v                                                |
|          +------------------+                                     |
|          | Document         |                                     |
|          | Findings         |                                     |
|          +------------------+                                     |
|                                                                   |
+------------------------------------------------------------------+
```

### 4. Workshops (JAD Sessions)

Joint Application Development (JAD) brings stakeholders together for collaborative sessions.

```
Workshop Structure:

+------------------------------------------------------------------+
|                        JAD WORKSHOP                               |
+------------------------------------------------------------------+
|                                                                   |
|  Participants:                                                    |
|  +------------+  +------------+  +------------+  +------------+  |
|  |  Business  |  | End Users  |  | Developers |  |  Analyst   |  |
|  | Stakeholder|  |            |  |            |  |(Facilitator)|  |
|  +------------+  +------------+  +------------+  +------------+  |
|                                                                   |
|  Agenda:                                                          |
|  1. Introduction and goals          (30 min)                      |
|  2. Current process review          (1 hour)                      |
|  3. Pain points discussion          (1 hour)                      |
|  4. Requirements brainstorming      (2 hours)                     |
|  5. Prioritization                  (1 hour)                      |
|  6. Summary and next steps          (30 min)                      |
|                                                                   |
+------------------------------------------------------------------+
```

### 5. Prototyping

```
+------------------------------------------------------------------+
|                      PROTOTYPING TYPES                            |
+------------------------------------------------------------------+
|                                                                   |
|  Throwaway Prototyping              Evolutionary Prototyping      |
|                                                                   |
|  +--------+                         +--------+                    |
|  |Proto v1|--+                      |Proto v1|                    |
|  +--------+  |                      +---+----+                    |
|      |       |                          |                         |
|      v       | Discard                  v                         |
|  +--------+  |                      +---+----+                    |
|  |Proto v2|--+                      |Proto v2|                    |
|  +--------+  |                      +---+----+                    |
|      |       |                          |                         |
|      v       |                          v                         |
|  +--------+--+                      +---+----+                    |
|  |Final   |                         |Proto v3| (becomes product)  |
|  |Product |                         +--------+                    |
|  +--------+                                                       |
|                                                                   |
+------------------------------------------------------------------+
```

### Technique Selection Guide

| Technique | Best For | When to Use |
|-----------|----------|-------------|
| Interviews | In-depth understanding | Early stages, complex domains |
| Surveys | Quantitative data | Large user base, validation |
| Observation | Understanding actual usage | Workflow analysis |
| Workshops | Consensus building | Conflicting requirements |
| Prototyping | Unclear requirements | UI/UX requirements |
| Document Analysis | Understanding existing systems | System replacement |

---

## Use Case Modeling

A use case describes a sequence of actions that provide value to an actor (user or external system).

### Use Case Diagram

```
+------------------------------------------------------------------+
|                    LIBRARY MANAGEMENT SYSTEM                      |
+------------------------------------------------------------------+
|                                                                   |
|   +--------+                   +-----------------------------+   |
|   | Member |                   |        <<system>>           |   |
|   +---+----+                   |    Library Management       |   |
|       |                        |                             |   |
|       |    +--------------+    |    +-----------------+      |   |
|       +--->| Search Books |----+--->|                 |      |   |
|       |    +--------------+    |    +-----------------+      |   |
|       |                        |                             |   |
|       |    +--------------+    |    +-----------------+      |   |
|       +--->| Borrow Book  |----+--->|   <<include>>   |      |   |
|       |    +------+-------+    |    |  Check Avail.   |      |   |
|       |           |            |    +-----------------+      |   |
|       |           v            |                             |   |
|       |    +--------------+    |                             |   |
|       +--->| Return Book  |    |                             |   |
|       |    +--------------+    |                             |   |
|       |                        |                             |   |
|       |    +--------------+    |    +-----------------+      |   |
|       +--->| Pay Fine     |----+--->|   <<extend>>    |      |   |
|            +------+-------+    |    | Print Receipt   |      |   |
|                   |            |    +-----------------+      |   |
|                   |            +-----------------------------+   |
|                   |                                              |
|                   v                                              |
|   +--------+    +--------------+                                 |
|   |Librarian|-->| Manage Books |                                 |
|   +--------+    +--------------+                                 |
|                                                                  |
+------------------------------------------------------------------+

Legend:
  -------> : Association (actor uses use case)
  <<include>> : Required functionality
  <<extend>>  : Optional functionality
```

### Use Case Template

```
+------------------------------------------------------------------+
|                      USE CASE SPECIFICATION                       |
+------------------------------------------------------------------+
| Use Case ID    : UC-003                                          |
| Use Case Name  : Borrow Book                                     |
| Actor(s)       : Member, Librarian                               |
| Description    : Member borrows a book from the library          |
+------------------------------------------------------------------+
| PRECONDITIONS:                                                   |
| 1. Member is logged into the system                              |
| 2. Book is available for borrowing                               |
| 3. Member has no overdue books                                   |
+------------------------------------------------------------------+
| MAIN FLOW (Basic Path):                                          |
| 1. Member searches for a book                                    |
| 2. System displays available books                               |
| 3. Member selects a book to borrow                               |
| 4. System verifies member eligibility                            |
| 5. System records the borrowing transaction                      |
| 6. System updates book availability                              |
| 7. System displays due date to member                            |
+------------------------------------------------------------------+
| ALTERNATIVE FLOWS:                                               |
| 3a. Book is not available:                                       |
|     3a1. System displays "Book not available"                    |
|     3a2. System offers to place a hold                           |
| 4a. Member has overdue books:                                    |
|     4a1. System displays overdue warning                         |
|     4a2. Use case ends                                           |
+------------------------------------------------------------------+
| POSTCONDITIONS:                                                  |
| 1. Book is marked as borrowed                                    |
| 2. Transaction is recorded in system                             |
| 3. Due date is assigned                                          |
+------------------------------------------------------------------+
| EXCEPTIONS:                                                      |
| E1. System failure - transaction rolled back                     |
| E2. Database error - display error message                       |
+------------------------------------------------------------------+
```

---

## Software Requirements Specification (SRS)

The SRS document provides a complete description of what the software should do.

### IEEE 830 SRS Template Structure

```
+------------------------------------------------------------------+
|            SOFTWARE REQUIREMENTS SPECIFICATION                    |
|                    (IEEE 830 Standard)                           |
+------------------------------------------------------------------+
|                                                                   |
| 1. INTRODUCTION                                                   |
|    1.1 Purpose                                                    |
|    1.2 Scope                                                      |
|    1.3 Definitions, Acronyms, Abbreviations                      |
|    1.4 References                                                 |
|    1.5 Overview                                                   |
|                                                                   |
| 2. OVERALL DESCRIPTION                                            |
|    2.1 Product Perspective                                        |
|    2.2 Product Functions                                          |
|    2.3 User Characteristics                                       |
|    2.4 Constraints                                                |
|    2.5 Assumptions and Dependencies                               |
|                                                                   |
| 3. SPECIFIC REQUIREMENTS                                          |
|    3.1 External Interface Requirements                            |
|        3.1.1 User Interfaces                                      |
|        3.1.2 Hardware Interfaces                                  |
|        3.1.3 Software Interfaces                                  |
|        3.1.4 Communication Interfaces                             |
|    3.2 Functional Requirements                                    |
|    3.3 Performance Requirements                                   |
|    3.4 Design Constraints                                         |
|    3.5 Software System Attributes                                 |
|        3.5.1 Reliability                                          |
|        3.5.2 Availability                                         |
|        3.5.3 Security                                             |
|        3.5.4 Maintainability                                      |
|        3.5.5 Portability                                          |
|                                                                   |
| 4. APPENDICES                                                     |
|                                                                   |
+------------------------------------------------------------------+
```

### Requirements Writing Guidelines

#### Good Requirements are SMART

| Attribute | Description | Bad Example | Good Example |
|-----------|-------------|-------------|--------------|
| **S**pecific | Precise, unambiguous | "System should be fast" | "Response time < 2 seconds" |
| **M**easurable | Quantifiable | "High availability" | "99.9% uptime" |
| **A**chievable | Technically feasible | "Predict stock prices accurately" | "Display stock price trends" |
| **R**elevant | Aligned with goals | "Support 1M users" (for 100 user app) | "Support 500 concurrent users" |
| **T**raceable | Linked to source | "User wants login" | "REQ-101: User authentication (from Meeting 05/Jan)" |

### Requirement ID Convention

```
+------------------------------------------------------------------+
|                  REQUIREMENT ID STRUCTURE                         |
+------------------------------------------------------------------+
|                                                                   |
|    FR-MOD-001                                                     |
|    |  |   |                                                       |
|    |  |   +-- Sequence number                                     |
|    |  +------ Module/Feature code                                 |
|    +--------- Requirement type (FR/NFR)                           |
|                                                                   |
|  Examples:                                                        |
|  FR-AUTH-001  : Functional requirement for Authentication #1     |
|  NFR-PERF-003 : Non-functional Performance requirement #3        |
|  FR-PAY-012   : Functional requirement for Payment #12           |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Requirements Prioritization

### MoSCoW Method

```
+------------------------------------------------------------------+
|                       MoSCoW METHOD                               |
+------------------------------------------------------------------+
|                                                                   |
|  M - Must Have    (Critical, non-negotiable)                     |
|      [=============================] 60%                          |
|                                                                   |
|  S - Should Have  (Important but not vital)                      |
|      [==================] 20%                                     |
|                                                                   |
|  C - Could Have   (Desirable if time/resources permit)           |
|      [==========] 15%                                             |
|                                                                   |
|  W - Won't Have   (Explicitly excluded from scope)               |
|      [====] 5%                                                    |
|                                                                   |
+------------------------------------------------------------------+
```

### Priority Matrix

```
                    IMPACT
                 Low      High
              +--------+--------+
         High |   3    |   1    |
   URGENCY    |        |        |
              +--------+--------+
         Low  |   4    |   2    |
              |        |        |
              +--------+--------+

Priority 1: High Impact, High Urgency - Do First
Priority 2: High Impact, Low Urgency  - Schedule
Priority 3: Low Impact, High Urgency  - Delegate/Quick Win
Priority 4: Low Impact, Low Urgency   - Eliminate/Defer
```

---

## Requirements Traceability

### Traceability Matrix

```
+------------------------------------------------------------------+
|                   REQUIREMENTS TRACEABILITY MATRIX                |
+------------------------------------------------------------------+
|                                                                   |
| Requirement | Source    | Design    | Code      | Test Case      |
|-------------|-----------|-----------|-----------|----------------|
| FR-AUTH-001 | Mtg-01    | DES-001   | auth.py   | TC-001, TC-002 |
| FR-AUTH-002 | Mtg-01    | DES-002   | auth.py   | TC-003         |
| FR-PAY-001  | Mtg-02    | DES-005   | payment.py| TC-010, TC-011 |
| NFR-PERF-01 | Doc-SLA   | DES-020   | cache.py  | TC-050         |
|                                                                   |
+------------------------------------------------------------------+
```

### Bidirectional Traceability

```
       Forward Traceability                Backward Traceability
       (Requirements to Code)              (Code to Requirements)

+----------+    +--------+    +------+    +----------+
|Requirement|--->| Design |--->| Code |    | Test     |
| FR-001   |    | DES-01 |    |module|    | Results  |
+----------+    +--------+    +------+    +----------+
                                  |              |
                                  v              v
                              +--------+    +----------+
                              | Test   |<---|Requirement|
                              | TC-001 |    | FR-001   |
                              +--------+    +----------+
```

---

## Requirements Validation

### Validation Techniques

| Technique | Description | When to Use |
|-----------|-------------|-------------|
| **Reviews** | Formal inspection of requirements | After documentation |
| **Prototyping** | Build mockups for feedback | Unclear requirements |
| **Test Case Generation** | Write tests for requirements | Before development |
| **Consistency Checks** | Verify no conflicts exist | Large requirement sets |

### Requirements Review Checklist

```
+------------------------------------------------------------------+
|               REQUIREMENTS REVIEW CHECKLIST                       |
+------------------------------------------------------------------+
|                                                                   |
| Correctness:                                                      |
| [ ] Accurately represents stakeholder needs                       |
| [ ] Technically feasible                                          |
| [ ] Consistent with business rules                                |
|                                                                   |
| Completeness:                                                     |
| [ ] All functions described                                       |
| [ ] All constraints identified                                    |
| [ ] All scenarios covered                                         |
|                                                                   |
| Consistency:                                                      |
| [ ] No conflicting requirements                                   |
| [ ] Consistent terminology                                        |
| [ ] Consistent format                                             |
|                                                                   |
| Clarity:                                                          |
| [ ] Unambiguous language                                          |
| [ ] One requirement per statement                                 |
| [ ] Measurable criteria                                           |
|                                                                   |
| Traceability:                                                     |
| [ ] Unique identifiers assigned                                   |
| [ ] Source documented                                             |
| [ ] Dependencies noted                                            |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Common Requirements Problems

### Problems and Solutions

| Problem | Description | Solution |
|---------|-------------|----------|
| **Ambiguity** | Multiple interpretations possible | Use precise language, define terms |
| **Incompleteness** | Missing requirements | Multiple elicitation techniques |
| **Inconsistency** | Conflicting requirements | Formal reviews, traceability |
| **Gold Plating** | Unnecessary features | Prioritization, stakeholder approval |
| **Scope Creep** | Uncontrolled requirement changes | Change management process |
| **Vague NFRs** | Non-measurable quality requirements | Quantify with metrics |

---

## Practical Example: Online Shopping System

### Functional Requirements

```
+------------------------------------------------------------------+
|        ONLINE SHOPPING SYSTEM - FUNCTIONAL REQUIREMENTS           |
+------------------------------------------------------------------+
|                                                                   |
| FR-USR-001: User Registration                                     |
| - System shall allow new users to register with email and password|
| - System shall validate email format and uniqueness               |
| - System shall send verification email within 5 minutes           |
|                                                                   |
| FR-PRD-001: Product Search                                        |
| - System shall allow search by name, category, price range        |
| - System shall display results with image, name, price, rating    |
| - System shall support sorting by price, rating, popularity       |
|                                                                   |
| FR-CRT-001: Shopping Cart                                         |
| - System shall allow adding/removing items from cart              |
| - System shall persist cart contents for logged-in users          |
| - System shall display total price including taxes                |
|                                                                   |
| FR-PAY-001: Checkout and Payment                                  |
| - System shall support credit card, debit card, UPI payments      |
| - System shall validate payment information before processing     |
| - System shall generate order confirmation upon successful payment|
|                                                                   |
+------------------------------------------------------------------+
```

### Non-Functional Requirements

```
+------------------------------------------------------------------+
|     ONLINE SHOPPING SYSTEM - NON-FUNCTIONAL REQUIREMENTS          |
+------------------------------------------------------------------+
|                                                                   |
| NFR-PERF-001: Performance                                         |
| - Page load time shall be < 3 seconds under normal load           |
| - Search results shall return within 2 seconds                    |
| - System shall support 10,000 concurrent users                    |
|                                                                   |
| NFR-SEC-001: Security                                             |
| - All passwords shall be hashed using bcrypt                      |
| - Payment data shall be encrypted using TLS 1.3                   |
| - System shall comply with PCI-DSS for payment processing         |
|                                                                   |
| NFR-AVL-001: Availability                                         |
| - System uptime shall be 99.9% (8.76 hours downtime/year)        |
| - Planned maintenance shall be during off-peak hours (2-5 AM)    |
|                                                                   |
| NFR-USA-001: Usability                                            |
| - New users shall complete first purchase within 10 minutes       |
| - System shall be accessible on mobile devices                    |
| - UI shall follow WCAG 2.1 AA accessibility guidelines           |
|                                                                   |
+------------------------------------------------------------------+
```

---

## Summary

- Requirements engineering involves elicitation, analysis, specification, and validation
- Requirements are classified as functional (what) and non-functional (how)
- Multiple elicitation techniques should be used for comprehensive requirements
- Use cases document functional requirements in a structured format
- SRS document captures all requirements following IEEE 830 standard
- Requirements must be SMART: Specific, Measurable, Achievable, Relevant, Traceable
- Prioritization helps focus on most important requirements first
- Traceability ensures requirements can be tracked throughout development
- Validation ensures requirements meet stakeholder needs

---

## Key Terms

| Term | Definition |
|------|------------|
| **Functional Requirement** | What the system should do |
| **Non-Functional Requirement** | How the system should perform |
| **Elicitation** | Process of gathering requirements |
| **SRS** | Software Requirements Specification document |
| **Use Case** | Description of system behavior from user perspective |
| **Traceability** | Ability to track requirement through development |
| **MoSCoW** | Prioritization method (Must, Should, Could, Won't) |
| **Stakeholder** | Anyone with interest in the system |
