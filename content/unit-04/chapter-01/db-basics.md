---
title: Database Basics
lastUpdated: 2024-01-15
---

# Database Basics

## What is a Database?

A **database** is an organized collection of structured data stored electronically. It allows efficient storage, retrieval, modification, and deletion of data.

### Key Characteristics
- **Persistent Storage**: Data survives system restarts
- **Organized Structure**: Data follows a defined schema
- **Shared Access**: Multiple users can access simultaneously
- **Data Independence**: Applications are insulated from data storage details

---

## Database Management System (DBMS)

A **DBMS** is software that manages databases and provides an interface between the database and end-users or application programs.

### Popular DBMS Examples

| Type | Examples |
|------|----------|
| Relational | MySQL, PostgreSQL, Oracle, SQL Server |
| Document | MongoDB, CouchDB |
| Key-Value | Redis, DynamoDB |
| Graph | Neo4j, Amazon Neptune |
| Column-Family | Cassandra, HBase |

---

## DBMS Architecture

### Three-Schema Architecture

```
+----------------------------------+
|        External Level            |
|   (User Views: View 1, View 2)   |
+----------------------------------+
              ↕ Logical Independence
+----------------------------------+
|       Conceptual Level           |
|     (Logical Schema)             |
+----------------------------------+
              ↕ Physical Independence
+----------------------------------+
|        Internal Level            |
|    (Physical Schema)             |
+----------------------------------+
              ↕
+----------------------------------+
|          Database                |
+----------------------------------+
```

### Level Descriptions

| Level | Description | Example |
|-------|-------------|---------|
| External | Individual user views | Student sees only their grades |
| Conceptual | Logical structure of entire database | Tables, relationships, constraints |
| Internal | Physical storage structure | File organization, indexes, compression |

---

## Data Independence

### Logical Data Independence
- Ability to change conceptual schema without changing external schemas
- Example: Adding a new attribute to a table without modifying applications

### Physical Data Independence
- Ability to change internal schema without changing conceptual schema
- Example: Moving database to new storage without changing table definitions

---

## Data Models

A **data model** is a conceptual tool to describe:
- Data structure
- Data operations
- Data constraints

### Types of Data Models

| Model | Description | Example |
|-------|-------------|---------|
| Hierarchical | Tree-like structure | IBM IMS |
| Network | Graph structure with many-to-many | CODASYL |
| Relational | Tables with rows and columns | MySQL, Oracle |
| Object-Oriented | Objects with attributes and methods | ObjectDB |
| NoSQL | Non-relational, flexible schema | MongoDB |

---

## Schema and Instance

### Schema (Intension)
- **Definition**: The logical structure/design of the database
- **Characteristics**: Rarely changes, defined at design time
- **Example**:
  ```
  Student(StudentID, Name, Age, Department)
  ```

### Instance (Extension)
- **Definition**: The actual data stored at a particular moment
- **Characteristics**: Changes frequently with DML operations
- **Example**:
  ```
  (101, "Alice", 20, "CS")
  (102, "Bob", 21, "IT")
  ```

---

## Database Users

```
+------------------------+
|      Database          |
+------------------------+
        ↑
+------------------------+
|         DBMS           |
+------------------------+
   ↑        ↑         ↑
+-----+ +--------+ +-------+
| DBA | | Dev    | | End   |
|     | |        | | User  |
+-----+ +--------+ +-------+
```

### User Types

| User Type | Role | Tasks |
|-----------|------|-------|
| Database Administrator (DBA) | Manager | Schema definition, security, backup |
| Application Programmer | Developer | Write programs using DML |
| End User | Consumer | Query and update data |
| Database Designer | Architect | Design schema, constraints |

---

## DBMS Functions

### Core Functions

1. **Data Definition**
   - Define schema, constraints, views
   - DDL (Data Definition Language)

2. **Data Manipulation**
   - Insert, update, delete, retrieve
   - DML (Data Manipulation Language)

3. **Data Security**
   - Authentication, authorization
   - DCL (Data Control Language)

4. **Data Integrity**
   - Enforce constraints
   - Maintain consistency

5. **Concurrency Control**
   - Handle multiple simultaneous users
   - Locking, transaction management

6. **Recovery**
   - Backup and restore
   - Crash recovery

---

## Database Languages

### DDL (Data Definition Language)

```sql
-- Create a table
CREATE TABLE Student (
    StudentID INT PRIMARY KEY,
    Name VARCHAR(50) NOT NULL,
    Age INT CHECK (Age >= 18),
    Department VARCHAR(30)
);

-- Modify table structure
ALTER TABLE Student ADD Email VARCHAR(100);

-- Delete table
DROP TABLE Student;
```

### DML (Data Manipulation Language)

```sql
-- Insert data
INSERT INTO Student VALUES (101, 'Alice', 20, 'CS');

-- Retrieve data
SELECT * FROM Student WHERE Department = 'CS';

-- Update data
UPDATE Student SET Age = 21 WHERE StudentID = 101;

-- Delete data
DELETE FROM Student WHERE StudentID = 101;
```

### DCL (Data Control Language)

```sql
-- Grant permissions
GRANT SELECT, INSERT ON Student TO user1;

-- Revoke permissions
REVOKE INSERT ON Student FROM user1;
```

### TCL (Transaction Control Language)

```sql
-- Start transaction
BEGIN TRANSACTION;

-- Save changes
COMMIT;

-- Undo changes
ROLLBACK;

-- Create savepoint
SAVEPOINT sp1;
```

---

## Advantages of DBMS

| Advantage | Description |
|-----------|-------------|
| Data Redundancy Control | Minimizes duplicate data |
| Data Consistency | Single update reflects everywhere |
| Data Sharing | Multiple users access same data |
| Data Security | Access control mechanisms |
| Data Integrity | Constraints ensure valid data |
| Backup & Recovery | Protection against data loss |
| Data Independence | Separation of data and applications |

---

## Disadvantages of DBMS

| Disadvantage | Description |
|--------------|-------------|
| Cost | Hardware, software, training expenses |
| Complexity | Requires skilled administrators |
| Performance Overhead | Additional processing layers |
| Single Point of Failure | Database crash affects all users |
| Vendor Lock-in | Difficult to switch DBMS vendors |

---

## File System vs DBMS

| Aspect | File System | DBMS |
|--------|-------------|------|
| Data Redundancy | High | Low (controlled) |
| Data Consistency | Difficult | Easy |
| Data Security | Limited | Comprehensive |
| Concurrent Access | Limited | Full support |
| Data Independence | No | Yes |
| Query Language | No standard | SQL (standard) |
| Crash Recovery | Manual | Automatic |
| Data Integrity | Application level | DBMS level |

---

## Key Terminology

| Term | Definition |
|------|------------|
| **Entity** | Real-world object represented in database |
| **Attribute** | Property of an entity |
| **Record/Tuple** | Single row in a table |
| **Field** | Single column value |
| **Relation** | Table with rows and columns |
| **Primary Key** | Unique identifier for a record |
| **Foreign Key** | Reference to primary key in another table |
| **Metadata** | Data about data (schema information) |

---

## Quick Reference: SQL Command Categories

```
+------------------+------------------+------------------+
|       DDL        |       DML        |       DCL        |
+------------------+------------------+------------------+
| CREATE           | SELECT           | GRANT            |
| ALTER            | INSERT           | REVOKE           |
| DROP             | UPDATE           |                  |
| TRUNCATE         | DELETE           |                  |
| RENAME           | MERGE            |                  |
+------------------+------------------+------------------+
```

---

## Previous Year Questions

> **UGC-NET 2023**: Which of the following provides logical data independence?
>
> **Answer**: Three-schema architecture (external-conceptual mapping)

> **UGC-NET 2022**: The three-level architecture of DBMS includes:
>
> **Answer**: External, Conceptual, and Internal levels

> **GATE 2021**: Which language is used to define database schema?
>
> **Answer**: DDL (Data Definition Language)

---

*Add your own notes below:*

