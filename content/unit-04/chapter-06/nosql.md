---
title: NoSQL Concepts
lastUpdated: 2024-01-15
---

# NoSQL Databases

## Introduction

**NoSQL** (Not Only SQL) refers to non-relational databases designed for distributed data stores with massive scale requirements. They sacrifice some ACID properties for scalability and performance.

### Why NoSQL?

```
Traditional RDBMS Limitations:
+------------------+
|  Fixed Schema    | → Difficult to change
|  ACID Always     | → Performance overhead
|  Vertical Scale  | → Expensive hardware
|  Single Server   | → Limited capacity
+------------------+

NoSQL Solutions:
+------------------+
|  Flexible Schema | → Easy to evolve
|  BASE Model      | → High availability
|  Horizontal Scale| → Add more servers
|  Distributed     | → Unlimited capacity
+------------------+
```

---

## ACID vs BASE

### ACID Properties (RDBMS)

| Property | Description |
|----------|-------------|
| **A**tomicity | All or nothing |
| **C**onsistency | Valid state to valid state |
| **I**solation | Transactions don't interfere |
| **D**urability | Committed data persists |

### BASE Properties (NoSQL)

| Property | Description |
|----------|-------------|
| **B**asically **A**vailable | System is always available |
| **S**oft state | State may change without input |
| **E**ventual consistency | Consistent after some time |

```
ACID                              BASE
+------------------+              +------------------+
| Strong           |              | Eventual         |
| Consistency      |              | Consistency      |
+------------------+              +------------------+
| Pessimistic      |              | Optimistic       |
+------------------+              +------------------+
| Strict           |              | Approximate      |
| Transactions     |              | Answers OK       |
+------------------+              +------------------+
```

---

## CAP Theorem

### The CAP Triangle

A distributed system can only guarantee TWO of three properties:

```
                    Consistency
                        △
                       /|\
                      / | \
                     /  |  \
                    /   |   \
                   / CP | CA \
                  /     |     \
                 /      |      \
                /_______|_______\
         Partition        Availability
         Tolerance    AP

CA: Traditional RDBMS (single node)
CP: MongoDB, HBase, Redis
AP: Cassandra, DynamoDB, CouchDB
```

### CAP Definitions

| Property | Definition |
|----------|------------|
| **Consistency** | All nodes see same data simultaneously |
| **Availability** | Every request receives a response |
| **Partition Tolerance** | System works despite network failures |

### CAP Trade-offs

| System Type | Sacrifices | Example Use Case |
|-------------|------------|------------------|
| **CA** | Partition Tolerance | Single-site RDBMS |
| **CP** | Availability | Banking, Inventory |
| **AP** | Consistency | Social media, DNS |

---

## Types of NoSQL Databases

```
+------------------------------------------------------+
|                  NoSQL Database Types                 |
+------------------------------------------------------+
|                          |                           |
|  +------------------+    |    +------------------+   |
|  |   Key-Value      |    |    |    Document      |   |
|  |    Stores        |    |    |     Stores       |   |
|  +------------------+    |    +------------------+   |
|                          |                           |
|  +------------------+    |    +------------------+   |
|  |   Column-Family  |    |    |     Graph        |   |
|  |    Stores        |    |    |   Databases      |   |
|  +------------------+    |    +------------------+   |
+------------------------------------------------------+
```

---

## 1. Key-Value Stores

### Concept

Simplest NoSQL model - stores data as key-value pairs like a hash map.

```
+--------+------------------+
|  Key   |      Value       |
+--------+------------------+
| user1  | {name: "Alice"}  |
| user2  | {name: "Bob"}    |
| cart99 | [item1, item2]   |
+--------+------------------+
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Schema | None - value is opaque blob |
| Query | By key only |
| Performance | O(1) lookup |
| Scalability | Excellent horizontal scaling |

### Operations

```
Basic Operations:
- GET(key) → value
- PUT(key, value)
- DELETE(key)

Example (Redis):
SET user:1:name "Alice"
GET user:1:name
DEL user:1:name
```

### Popular Key-Value Stores

| Database | Features |
|----------|----------|
| **Redis** | In-memory, data structures |
| **Amazon DynamoDB** | Managed, highly available |
| **Memcached** | Caching, simple |
| **Riak** | Distributed, fault-tolerant |

### Use Cases

- Session storage
- Caching
- Shopping carts
- User preferences

---

## 2. Document Stores

### Concept

Stores semi-structured data as documents (JSON, BSON, XML).

```json
// Document example
{
  "_id": "user123",
  "name": "Alice",
  "email": "alice@example.com",
  "orders": [
    {"id": "ord1", "total": 99.99},
    {"id": "ord2", "total": 149.50}
  ],
  "address": {
    "city": "Boston",
    "zip": "02101"
  }
}
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Schema | Flexible, self-describing |
| Query | Rich queries on document fields |
| Indexing | Secondary indexes supported |
| Nesting | Embedded documents, arrays |

### Operations (MongoDB)

```javascript
// Insert
db.users.insertOne({
  name: "Alice",
  age: 25,
  city: "Boston"
});

// Query
db.users.find({age: {$gt: 20}});
db.users.find({city: "Boston"});

// Update
db.users.updateOne(
  {name: "Alice"},
  {$set: {age: 26}}
);

// Delete
db.users.deleteOne({name: "Alice"});
```

### Popular Document Stores

| Database | Features |
|----------|----------|
| **MongoDB** | Most popular, rich queries |
| **CouchDB** | HTTP API, offline sync |
| **Amazon DocumentDB** | MongoDB compatible |
| **Firebase** | Real-time, mobile-focused |

### Use Cases

- Content management
- User profiles
- Catalogs
- Event logging

---

## 3. Column-Family Stores

### Concept

Stores data in column families (groups of columns), optimized for reading/writing columns together.

```
Row Key → Column Families → Columns

Row: user123
+------------------+------------------+
|  Profile         |  Activity        |
+------------------+------------------+
| name: Alice      | login: 2024-01-15|
| email: a@x.com   | page: /home      |
| age: 25          | clicks: 47       |
+------------------+------------------+

Different rows can have different columns!
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Schema | Column families predefined, columns flexible |
| Storage | Column-oriented (efficient for analytics) |
| Scalability | Excellent for big data |
| Query | By row key and column family |

### Data Model (Cassandra)

```cql
CREATE KEYSPACE ecommerce
WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 3};

CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    name TEXT,
    email TEXT,
    created_at TIMESTAMP
);

INSERT INTO users (user_id, name, email)
VALUES (uuid(), 'Alice', 'alice@example.com');

SELECT * FROM users WHERE user_id = some_uuid;
```

### Popular Column-Family Stores

| Database | Features |
|----------|----------|
| **Apache Cassandra** | Highly scalable, no single point of failure |
| **Apache HBase** | Hadoop integration, random access |
| **Google Bigtable** | Original column-family design |
| **ScyllaDB** | Cassandra compatible, faster |

### Use Cases

- Time series data
- IoT sensor data
- Analytics
- Recommendation systems

---

## 4. Graph Databases

### Concept

Stores entities as nodes and relationships as edges. Optimized for traversing relationships.

```
Graph Model:

    (Alice)----[FRIENDS]----(Bob)
       |                      |
   [WORKS_AT]            [WORKS_AT]
       |                      |
    (Google)              (Amazon)
       |
   [LOCATED_IN]
       |
  (California)
```

### Characteristics

| Feature | Description |
|---------|-------------|
| Data Model | Nodes, edges (relationships), properties |
| Query | Pattern matching, traversals |
| Performance | O(1) relationship traversal |
| Flexibility | Schema-optional |

### Operations (Neo4j - Cypher)

```cypher
// Create nodes
CREATE (a:Person {name: 'Alice', age: 25})
CREATE (b:Person {name: 'Bob', age: 30})

// Create relationship
MATCH (a:Person {name: 'Alice'}), (b:Person {name: 'Bob'})
CREATE (a)-[:FRIENDS {since: 2020}]->(b)

// Query: Find Alice's friends
MATCH (a:Person {name: 'Alice'})-[:FRIENDS]->(friend)
RETURN friend.name

// Query: Find friends of friends
MATCH (a:Person {name: 'Alice'})-[:FRIENDS*2]->(fof)
RETURN DISTINCT fof.name
```

### Popular Graph Databases

| Database | Features |
|----------|----------|
| **Neo4j** | Most popular, Cypher query language |
| **Amazon Neptune** | Managed, supports Gremlin |
| **JanusGraph** | Distributed, scalable |
| **ArangoDB** | Multi-model (graph + document) |

### Use Cases

- Social networks
- Recommendation engines
- Fraud detection
- Knowledge graphs
- Network topology

---

## Comparison of NoSQL Types

| Type | Data Model | Query | Best For |
|------|------------|-------|----------|
| **Key-Value** | Key → Value | By key | Caching, sessions |
| **Document** | JSON documents | By field | Content, catalogs |
| **Column-Family** | Row → Columns | By row/column | Analytics, time series |
| **Graph** | Nodes + Edges | Traversals | Relationships, networks |

---

## NoSQL vs RDBMS

| Aspect | RDBMS | NoSQL |
|--------|-------|-------|
| Schema | Fixed, predefined | Flexible, dynamic |
| Scaling | Vertical (scale up) | Horizontal (scale out) |
| Data Model | Tables, rows | Various (KV, Doc, etc.) |
| Transactions | ACID | BASE (usually) |
| Joins | Supported | Limited/none |
| Query Language | SQL | Database-specific |
| Consistency | Strong | Eventual (usually) |
| Best For | Structured data, transactions | Big data, scalability |

---

## When to Use NoSQL

### Choose NoSQL When:

```
+--------------------------------+
| Large volumes of data          |
| Need horizontal scaling        |
| Schema changes frequently      |
| High write throughput needed   |
| Geographic distribution        |
| Semi/unstructured data         |
+--------------------------------+
```

### Choose RDBMS When:

```
+--------------------------------+
| Complex queries with joins     |
| ACID transactions required     |
| Data integrity critical        |
| Structured, stable schema      |
| Reporting and analytics        |
| Small to medium data volume    |
+--------------------------------+
```

---

## Data Modeling in NoSQL

### Denormalization

NoSQL often denormalizes data for performance.

```
RDBMS (Normalized):
Users: {id, name}
Orders: {id, user_id, total}

NoSQL (Denormalized):
Users: {
  id,
  name,
  orders: [{id, total}, {id, total}]
}

Pros: Faster reads (no joins)
Cons: Data duplication, update complexity
```

### Embedding vs Referencing

```
Embedding (good for 1:few):
{
  name: "Alice",
  addresses: [
    {city: "Boston"},
    {city: "NYC"}
  ]
}

Referencing (good for 1:many, many:many):
// User document
{_id: "user1", name: "Alice"}

// Order documents
{_id: "ord1", user_id: "user1", total: 99}
{_id: "ord2", user_id: "user1", total: 149}
```

---

## Sharding and Replication

### Sharding (Horizontal Partitioning)

```
+------------------+
|   Application    |
+------------------+
         |
    +---------+
    |  Router |
    +---------+
    /    |    \
+----+ +----+ +----+
|S1  | |S2  | |S3  |
|A-G | |H-N | |O-Z |
+----+ +----+ +----+

Data partitioned across shards by key
```

### Replication

```
+--------+
| Primary|
+--------+
    |
+---+---+
|       |
+---+ +---+
|Rep| |Rep|
| 1 | | 2 |
+---+ +---+

Copies of data for availability and read scaling
```

---

## Previous Year Questions

> **UGC-NET 2023**: CAP theorem states that a distributed system can guarantee at most:
>
> **Answer**: Two of three properties (Consistency, Availability, Partition Tolerance)

> **GATE 2022**: Which NoSQL type is best for social networks?
>
> **Answer**: Graph Database

> **UGC-NET 2021**: MongoDB is an example of:
>
> **Answer**: Document Store

> **GATE 2020**: BASE stands for:
>
> **Answer**: Basically Available, Soft state, Eventually consistent

---

## Quick Reference

### NoSQL Type Selection

```
Need key lookup only? → Key-Value
Need flexible schema? → Document
Need analytics on columns? → Column-Family
Need relationship traversal? → Graph
```

### Popular NoSQL Databases

```
Key-Value: Redis, DynamoDB
Document: MongoDB, CouchDB
Column: Cassandra, HBase
Graph: Neo4j, Neptune
```

---

*Add your own notes below:*

