---
title: "Agile Methodologies"
lastUpdated: "2026-02-10"
---

# Agile Methodologies

Agile is an iterative approach to software development that emphasizes flexibility, customer collaboration, and rapid delivery of working software. It emerged as a response to the limitations of traditional plan-driven methodologies.

---

## The Agile Manifesto

In 2001, seventeen software developers created the Agile Manifesto, establishing the foundation for agile methodologies.

### Four Core Values

```
+---------------------------------------------------------------+
|                     AGILE MANIFESTO                           |
+---------------------------------------------------------------+
|                                                               |
|  Individuals and interactions    OVER   Processes and tools   |
|                                                               |
|  Working software               OVER   Comprehensive          |
|                                        documentation          |
|                                                               |
|  Customer collaboration         OVER   Contract negotiation   |
|                                                               |
|  Responding to change           OVER   Following a plan       |
|                                                               |
+---------------------------------------------------------------+
|  While there is value in the items on the right,              |
|  we value the items on the left more.                         |
+---------------------------------------------------------------+
```

### Twelve Principles

| # | Principle |
|---|-----------|
| 1 | Highest priority is customer satisfaction through early and continuous delivery |
| 2 | Welcome changing requirements, even late in development |
| 3 | Deliver working software frequently (weeks rather than months) |
| 4 | Business people and developers work together daily |
| 5 | Build projects around motivated individuals; trust them |
| 6 | Face-to-face conversation is the most effective communication |
| 7 | Working software is the primary measure of progress |
| 8 | Sustainable development pace that can be maintained indefinitely |
| 9 | Continuous attention to technical excellence and good design |
| 10 | Simplicity - maximizing the amount of work not done |
| 11 | Best architectures and designs emerge from self-organizing teams |
| 12 | Regular reflection on how to become more effective |

---

## Scrum Framework

Scrum is the most widely used agile framework. It uses fixed-length iterations called Sprints to deliver incremental value.

### Scrum Process Overview

```
                                SPRINT (2-4 weeks)
     +------------------------------------------------------------------+
     |                                                                  |
     |  +--------+    +--------+    +--------+    +--------+           |
     |  | Sprint |    | Daily  |    | Sprint |    | Sprint |           |
     |  | Plan   |--->| Scrum  |--->| Review |--->| Retro  |           |
     |  +--------+    +--------+    +--------+    +--------+           |
     |      |             |             |             |                 |
     +------|-------------|-------------|-------------|------------------+
            |             |             |             |
            v             v             v             v
     +-------------+  +----------+  +---------+  +------------+
     | Sprint Goal |  | Progress |  | Demo to |  | Process    |
     | Sprint      |  | Updates  |  | Stake-  |  | Improve-   |
     | Backlog     |  | Blockers |  | holders |  | ments      |
     +-------------+  +----------+  +---------+  +------------+

     +----------------+                              +------------------+
     |    Product     |=============================>|   Product        |
     |    Backlog     |       Sprint Backlog         |   Increment      |
     +----------------+                              +------------------+
```

### Scrum Roles

| Role | Responsibilities |
|------|-----------------|
| **Product Owner** | Maximizes product value, manages Product Backlog, represents stakeholders |
| **Scrum Master** | Facilitates Scrum process, removes impediments, coaches the team |
| **Development Team** | Self-organizing, cross-functional team that builds the product |

### Scrum Artifacts

#### 1. Product Backlog

```
+------------------------------------------------------------------+
|                        PRODUCT BACKLOG                            |
+------------------------------------------------------------------+
| Priority | User Story                              | Story Points |
|----------|----------------------------------------|--------------|
| 1        | As a user, I can login with email      | 5            |
| 2        | As a user, I can reset my password     | 3            |
| 3        | As a user, I can view my profile       | 2            |
| 4        | As a user, I can edit my profile       | 3            |
| 5        | As a user, I can upload profile photo  | 5            |
| 6        | As a admin, I can manage users         | 8            |
| ...      | ...                                    | ...          |
+------------------------------------------------------------------+
```

#### 2. Sprint Backlog

```
+------------------------------------------------------------------+
|                  SPRINT BACKLOG - Sprint 5                        |
+------------------------------------------------------------------+
| Story | Task                    | Owner  | Status    | Hours     |
|-------|-------------------------|--------|-----------|-----------|
| US-12 | Design login UI         | Alice  | Done      | 8         |
| US-12 | Implement auth API      | Bob    | In Progress| 12       |
| US-12 | Write unit tests        | Carol  | To Do     | 6         |
| US-13 | Design reset password   | Alice  | To Do     | 4         |
| US-13 | Implement email service | Bob    | To Do     | 8         |
+------------------------------------------------------------------+
```

#### 3. Increment

The working, tested product at the end of each Sprint that meets the Definition of Done.

### Scrum Events

#### Daily Standup (Daily Scrum)

```
+------------------------------------------+
|            DAILY STANDUP                 |
|            (15 minutes max)              |
+------------------------------------------+
|                                          |
|  Three Questions:                        |
|                                          |
|  1. What did I do yesterday?             |
|                                          |
|  2. What will I do today?                |
|                                          |
|  3. Are there any blockers?              |
|                                          |
+------------------------------------------+
|  Team stands in a circle                 |
|  Same time, same place daily             |
+------------------------------------------+
```

### Sprint Timeline

```
Sprint Duration: 2 Weeks (10 Working Days)

Day 1:  +------------------+
        | Sprint Planning  |  (4 hours)
        | - Review backlog |
        | - Commit to goal |
        +------------------+

Days 2-9: +------------------+
          | Development Work |
          | - Daily Standups |
          | - Collaboration  |
          +------------------+

Day 10: +------------------+   +------------------+
        | Sprint Review    |   | Sprint Retro     |
        | (2 hours)        |-->| (1.5 hours)      |
        | - Demo product   |   | - What went well |
        | - Get feedback   |   | - Improvements   |
        +------------------+   +------------------+
```

---

## Kanban

Kanban is a visual workflow management method that focuses on continuous delivery without fixed iterations.

### Kanban Board

```
+-----------------------------------------------------------------------+
|                           KANBAN BOARD                                 |
+-----------------------------------------------------------------------+
|                                                                        |
|   BACKLOG    |  TO DO    |  IN PROGRESS  |  TESTING  |    DONE        |
|   (No Limit) |  (5)      |     (3)       |    (2)    |   (No Limit)   |
|              |           |               |           |                 |
| +---------+  | +-------+ |   +-------+   | +-------+ |   +-------+    |
| | Task A  |  | |Task D | |   |Task G |   | |Task J | |   |Task M |    |
| +---------+  | +-------+ |   +-------+   | +-------+ |   +-------+    |
|              |           |               |           |                 |
| +---------+  | +-------+ |   +-------+   | +-------+ |   +-------+    |
| | Task B  |  | |Task E | |   |Task H |   | |Task K | |   |Task N |    |
| +---------+  | +-------+ |   +-------+   | +-------+ |   +-------+    |
|              |           |               |           |                 |
| +---------+  | +-------+ |   +-------+   |           |   +-------+    |
| | Task C  |  | |Task F | |   |Task I |   |           |   |Task O |    |
| +---------+  | +-------+ |   +-------+   |           |   +-------+    |
|              |           |               |           |                 |
|              | +-------+ |               |           |                 |
|              | |Task G | |               |           |                 |
|              | +-------+ |               |           |                 |
|              |           |               |           |                 |
+-----------------------------------------------------------------------+
|  WIP Limits ensure flow  |  Numbers in () show Work-In-Progress limits |
+-----------------------------------------------------------------------+
```

### Kanban Principles

| Principle | Description |
|-----------|-------------|
| **Visualize Workflow** | Make all work visible on the board |
| **Limit WIP** | Restrict work-in-progress to improve flow |
| **Manage Flow** | Monitor and optimize the flow of work |
| **Make Policies Explicit** | Clear rules for how work moves |
| **Implement Feedback** | Regular reviews and improvements |
| **Improve Collaboratively** | Team evolves the process together |

### Kanban Metrics

#### Cumulative Flow Diagram

```
Items
  ^
  |     _______________________________________________  Done
  |    /
  |   /________________________________________________  Testing
  |  /
  | /___________________________________________________  In Progress
  |/____________________________________________________  To Do
  +-----------------------------------------------------> Time
```

#### Lead Time vs Cycle Time

```
+------------------------------------------------------------------+
|                          LEAD TIME                                |
|  (Request to Delivery)                                           |
|                                                                   |
|  Customer    +--------+--------+--------+--------+   Customer    |
|  Request --> |Backlog |Planning|  Dev   | Deploy |--> Receives   |
|              +--------+--------+--------+--------+               |
|                       |                  |                        |
|                       |   CYCLE TIME     |                        |
|                       |  (Start to Done) |                        |
|                       +------------------+                        |
+------------------------------------------------------------------+
```

---

## Extreme Programming (XP)

XP is an agile methodology focused on technical excellence and frequent releases in short development cycles.

### XP Practices

```
                         +-------------------+
                         |    XP Practices   |
                         +-------------------+
                                   |
        +-----------+-------------+-------------+-----------+
        |           |             |             |           |
        v           v             v             v           v
+------------+ +----------+ +-----------+ +----------+ +----------+
|   Fine     | |Continuous| |   Pair    | | Refactor | |  Simple  |
|   Scale    | |Integration| |Programming| |   ing    | |  Design  |
|  Feedback  | +----------+ +-----------+ +----------+ +----------+
+------------+
        |
        v
+------------------------------------------------------------------+
| - Unit Testing    - Pair Programming   - Refactoring             |
| - Planning Game   - Collective Code    - Simple Design           |
| - Small Releases  - Continuous         - Metaphor                |
| - On-site         Integration          - 40-Hour Week            |
|   Customer        - Coding Standards   - Test-Driven Dev (TDD)   |
+------------------------------------------------------------------+
```

### Core XP Practices Explained

| Practice | Description |
|----------|-------------|
| **Pair Programming** | Two programmers work together at one workstation |
| **Test-Driven Development** | Write tests before code |
| **Continuous Integration** | Integrate and test code multiple times daily |
| **Refactoring** | Continuously improve code structure |
| **Simple Design** | Keep design as simple as possible |
| **Collective Code Ownership** | Anyone can modify any code |
| **Coding Standards** | Consistent coding conventions |
| **40-Hour Week** | Sustainable pace, no overtime |
| **On-site Customer** | Customer available to answer questions |
| **Small Releases** | Frequent releases of working software |

### Test-Driven Development (TDD) Cycle

```
        +-------------+
        |  Write a    |
        |  Failing    |<---------+
        |  Test       |          |
        +------+------+          |
               |                 |
               v                 |
        +------+------+          |
        |  Run Test   |          |
        |  (RED)      |          |
        +------+------+          |
               |                 |
               v                 |
        +------+------+          |
        |  Write      |          |
        |  Minimum    |          |
        |  Code       |          |
        +------+------+          |
               |                 |
               v                 |
        +------+------+          |
        |  Run Test   |          |
        |  (GREEN)    |          |
        +------+------+          |
               |                 |
               v                 |
        +------+------+          |
        |  Refactor   |----------+
        |  Code       |
        +-------------+

        RED --> GREEN --> REFACTOR --> Repeat
```

---

## User Stories

User stories are short, simple descriptions of a feature told from the user's perspective.

### User Story Format

```
+------------------------------------------------------------------+
|                        USER STORY TEMPLATE                        |
+------------------------------------------------------------------+
|                                                                   |
|   As a [type of user],                                           |
|   I want [some goal/desire],                                     |
|   So that [benefit/value].                                       |
|                                                                   |
+------------------------------------------------------------------+
|                                                                   |
|   Example:                                                        |
|   As an online shopper,                                          |
|   I want to add items to a shopping cart,                        |
|   So that I can purchase multiple items at once.                 |
|                                                                   |
+------------------------------------------------------------------+
```

### INVEST Criteria for Good User Stories

| Letter | Criterion | Description |
|--------|-----------|-------------|
| **I** | Independent | Can be developed in any order |
| **N** | Negotiable | Details can be discussed |
| **V** | Valuable | Delivers value to the user |
| **E** | Estimable | Can estimate the effort |
| **S** | Small | Can be completed in one sprint |
| **T** | Testable | Has clear acceptance criteria |

### User Story Example with Acceptance Criteria

```
+------------------------------------------------------------------+
|  USER STORY: Password Reset                                       |
+------------------------------------------------------------------+
|  As a registered user,                                           |
|  I want to reset my password via email,                          |
|  So that I can regain access if I forget it.                     |
+------------------------------------------------------------------+
|  ACCEPTANCE CRITERIA:                                             |
|  - User can request password reset from login page                |
|  - Email is sent within 5 minutes                                 |
|  - Reset link expires after 24 hours                              |
|  - New password must meet security requirements                   |
|  - User receives confirmation after successful reset              |
+------------------------------------------------------------------+
|  Story Points: 5         Priority: High                          |
+------------------------------------------------------------------+
```

---

## Agile Estimation

### Story Points

Story points measure the relative effort of user stories considering complexity, uncertainty, and effort.

### Fibonacci Sequence for Estimation

```
+------------------------------------------------------------------+
|                    STORY POINT SCALE                              |
+------------------------------------------------------------------+
|  Points:   1    2    3    5    8    13    21                     |
|            |    |    |    |    |    |     |                       |
|            v    v    v    v    v    v     v                       |
|  Size:   Tiny Small Med  Med- Large Very  Too                    |
|                          Large       Large Big!                   |
+------------------------------------------------------------------+
|                                                                   |
|  Reference Story (3 points):                                     |
|  "As a user, I can login with email and password"                |
|                                                                   |
|  Comparison:                                                      |
|  - Simpler stories = fewer points                                 |
|  - More complex stories = more points                             |
+------------------------------------------------------------------+
```

### Planning Poker

```
+------------------------------------------------------------------+
|                      PLANNING POKER                               |
+------------------------------------------------------------------+
|                                                                   |
|  1. Product Owner reads a user story                              |
|                                                                   |
|  2. Team discusses and asks questions                             |
|                                                                   |
|  3. Each member privately selects a card                          |
|     +---+ +---+ +---+ +---+ +---+ +---+ +---+                     |
|     | 1 | | 2 | | 3 | | 5 | | 8 | |13 | |21 |                     |
|     +---+ +---+ +---+ +---+ +---+ +---+ +---+                     |
|                                                                   |
|  4. All cards revealed simultaneously                             |
|                                                                   |
|  5. If estimates differ significantly:                            |
|     - High and low estimators explain reasoning                   |
|     - Discussion continues                                        |
|     - Re-vote until consensus                                     |
|                                                                   |
+------------------------------------------------------------------+
```

### Velocity

Velocity is the amount of work a team completes in a sprint, measured in story points.

```
Sprint Velocity Chart

Points
  ^
40|          +---+
  |          |   |    +---+
35|    +---+ |   |    |   |
  |    |   | |   |    |   |
30|    |   | |   |    |   |     Average Velocity = 33
  +----+---+-+---+----+---+----> Sprint
       1     2        3

Release Planning:
- Remaining Story Points: 100
- Average Velocity: 33 points/sprint
- Estimated Sprints: 100/33 = ~3 sprints
```

---

## Scrum vs Kanban Comparison

| Aspect | Scrum | Kanban |
|--------|-------|--------|
| **Cadence** | Fixed sprints (2-4 weeks) | Continuous flow |
| **Roles** | Product Owner, Scrum Master, Team | No prescribed roles |
| **Metrics** | Velocity | Lead time, Cycle time |
| **Change During Cycle** | Discouraged | Allowed |
| **Estimation** | Required | Optional |
| **Board Reset** | After each sprint | Never |
| **WIP Limits** | Per sprint | Per workflow state |
| **Best For** | Projects with defined releases | Maintenance, support |

---

## Agile Metrics

### Burndown Chart

```
Story
Points
  ^
50|+
  | \
40|  \
  |   \      Actual
30|    \    /
  |     \  /
20|      \/
  |       \
10|        \  Ideal
  |         +
 0+----+----+----+----+----+----> Days
   0   2    4    6    8   10
```

### Burnup Chart

```
Story
Points
  ^
50|                    +---------  Scope
  |                  / |
40|                /   |
  |              /     |
30|            /   Completed
  |          /         |
20|        /           |
  |      /             |
10|    /               |
  |  /                 |
 0+----+----+----+----+----+----> Days
   0   2    4    6    8   10
```

---

## Agile Ceremonies Summary

| Ceremony | Purpose | Duration | Frequency |
|----------|---------|----------|-----------|
| **Sprint Planning** | Plan sprint work | 2-4 hours | Start of sprint |
| **Daily Standup** | Sync and identify blockers | 15 minutes | Daily |
| **Sprint Review** | Demo and get feedback | 1-2 hours | End of sprint |
| **Retrospective** | Process improvement | 1-1.5 hours | End of sprint |
| **Backlog Refinement** | Prepare future work | 1-2 hours | Mid-sprint |

---

## Practical Example: Building a Mobile App

### Product Backlog Prioritization

```
+------------------------------------------------------------------+
|                 MOBILE APP - PRODUCT BACKLOG                      |
+------------------------------------------------------------------+
| Priority | Epic              | User Stories              | Points |
|----------|-------------------|---------------------------|--------|
| 1        | User Auth         | Login, Register, Logout   | 13     |
| 2        | Profile           | View, Edit Profile        | 8      |
| 3        | Feed              | View, Like, Comment       | 21     |
| 4        | Messaging         | Send, Receive Messages    | 34     |
| 5        | Notifications     | Push, In-app Alerts       | 13     |
| 6        | Settings          | Preferences, Privacy      | 8      |
+------------------------------------------------------------------+
|                              Total: 97 Story Points              |
+------------------------------------------------------------------+

Team Velocity: 20 points/sprint
Estimated Sprints: 97/20 = ~5 sprints (10 weeks)
```

### Sprint 1 Plan

```
+------------------------------------------------------------------+
|                    SPRINT 1 - User Authentication                 |
+------------------------------------------------------------------+
| Sprint Goal: Users can register, login, and logout                |
+------------------------------------------------------------------+
| Story                                  | Points | Owner   | Days |
|----------------------------------------|--------|---------|------|
| US-01: User registration with email    | 5      | Alice   | 3    |
| US-02: User login with email/password  | 3      | Bob     | 2    |
| US-03: Social login (Google/Facebook)  | 5      | Charlie | 4    |
| US-04: User logout                     | 1      | Alice   | 0.5  |
| US-05: Password requirements validation| 2      | Bob     | 1    |
+------------------------------------------------------------------+
| Total Committed: 16 Points (Buffer: 4 points)                     |
+------------------------------------------------------------------+
```

---

## Summary

- Agile focuses on iterative development and customer collaboration
- Scrum uses fixed sprints with defined roles and ceremonies
- Kanban emphasizes continuous flow and WIP limits
- XP promotes technical practices like TDD and pair programming
- User stories capture requirements from user perspective
- Story points and velocity help with estimation and planning
- Regular retrospectives drive continuous improvement

---

## Key Terms

| Term | Definition |
|------|------------|
| **Sprint** | Fixed time period (2-4 weeks) for development |
| **Product Backlog** | Prioritized list of all desired work |
| **Sprint Backlog** | Work committed for current sprint |
| **User Story** | Feature description from user perspective |
| **Story Points** | Relative measure of effort/complexity |
| **Velocity** | Work completed per sprint |
| **WIP Limit** | Maximum work-in-progress items |
| **Daily Standup** | Brief daily synchronization meeting |
| **Retrospective** | Meeting to reflect and improve |
| **Definition of Done** | Criteria for completed work |
