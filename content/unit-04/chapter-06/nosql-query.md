---
title: NoSQL Query and Optimization
lastUpdated: 2024-01-15
---

# NoSQL Query and Optimization

## Introduction to NoSQL Queries

Unlike SQL databases with standardized query language, NoSQL databases use various query mechanisms specific to their data models. Each NoSQL type has its own query patterns and optimization techniques.

---

## MongoDB Query Language

### Basic Query Operations

```javascript
// Find all documents
db.users.find()

// Find with condition
db.users.find({ age: { $gt: 25 } })

// Find with projection (select specific fields)
db.users.find({ status: "active" }, { name: 1, email: 1, _id: 0 })

// Find one document
db.users.findOne({ username: "john" })
```

### Query Operators

| Category | Operators | Example |
|----------|-----------|---------|
| **Comparison** | $eq, $ne, $gt, $gte, $lt, $lte | `{ age: { $gte: 18 } }` |
| **Logical** | $and, $or, $not, $nor | `{ $or: [{ a: 1 }, { b: 2 }] }` |
| **Element** | $exists, $type | `{ email: { $exists: true } }` |
| **Array** | $in, $nin, $all, $elemMatch | `{ tags: { $in: ["tech", "db"] } }` |
| **Evaluation** | $regex, $text, $where | `{ name: { $regex: /^John/i } }` |

### Complex Query Examples

```javascript
// AND condition (implicit)
db.products.find({
    price: { $gte: 100, $lte: 500 },
    category: "electronics",
    inStock: true
})

// OR condition (explicit)
db.orders.find({
    $or: [
        { status: "pending" },
        { status: "processing" }
    ]
})

// Nested document query
db.users.find({
    "address.city": "New York",
    "address.zipcode": { $regex: /^100/ }
})

// Array query
db.posts.find({
    tags: { $all: ["mongodb", "database"] },
    comments: { $size: 5 }
})
```

---

## MongoDB Aggregation Framework

### Aggregation Pipeline

```
+--------+     +---------+     +--------+     +---------+
| $match | --> | $group  | --> | $sort  | --> | $project|
+--------+     +---------+     +--------+     +---------+
```

### Common Pipeline Stages

| Stage | Description | Example |
|-------|-------------|---------|
| **$match** | Filter documents | `{ $match: { status: "A" } }` |
| **$group** | Group by field | `{ $group: { _id: "$city" } }` |
| **$sort** | Sort results | `{ $sort: { age: -1 } }` |
| **$project** | Reshape documents | `{ $project: { name: 1 } }` |
| **$limit** | Limit results | `{ $limit: 10 }` |
| **$skip** | Skip documents | `{ $skip: 20 }` |
| **$unwind** | Deconstruct arrays | `{ $unwind: "$items" }` |
| **$lookup** | Join collections | See example below |

### Aggregation Examples

```javascript
// Group and count
db.orders.aggregate([
    { $match: { year: 2024 } },
    { $group: {
        _id: "$customer_id",
        totalOrders: { $sum: 1 },
        totalAmount: { $sum: "$amount" }
    }},
    { $sort: { totalAmount: -1 } },
    { $limit: 10 }
])

// Lookup (JOIN equivalent)
db.orders.aggregate([
    { $lookup: {
        from: "customers",
        localField: "customer_id",
        foreignField: "_id",
        as: "customer_info"
    }},
    { $unwind: "$customer_info" },
    { $project: {
        orderDate: 1,
        amount: 1,
        "customer_info.name": 1,
        "customer_info.email": 1
    }}
])

// Complex aggregation with multiple stages
db.sales.aggregate([
    { $match: { date: { $gte: ISODate("2024-01-01") } } },
    { $unwind: "$items" },
    { $group: {
        _id: {
            product: "$items.product",
            month: { $month: "$date" }
        },
        totalQty: { $sum: "$items.qty" },
        totalRevenue: { $sum: { $multiply: ["$items.qty", "$items.price"] } }
    }},
    { $sort: { "_id.month": 1, totalRevenue: -1 } }
])
```

---

## MongoDB Indexing

### Index Types

```
+------------------+--------------------------------+------------------+
|   Index Type     |         Description            |    Use Case      |
+------------------+--------------------------------+------------------+
| Single Field     | Index on one field             | Simple queries   |
| Compound         | Index on multiple fields       | Complex queries  |
| Multikey         | Index array fields             | Array searches   |
| Text             | Full-text search               | Text search      |
| Geospatial       | Geographic coordinates         | Location queries |
| Hashed           | Hash of field value            | Sharding         |
+------------------+--------------------------------+------------------+
```

### Creating Indexes

```javascript
// Single field index
db.users.createIndex({ email: 1 })  // 1 = ascending, -1 = descending

// Compound index
db.orders.createIndex({ customer_id: 1, orderDate: -1 })

// Unique index
db.users.createIndex({ username: 1 }, { unique: true })

// Text index
db.articles.createIndex({ title: "text", content: "text" })

// TTL index (auto-expire documents)
db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 })

// Sparse index (skip documents without field)
db.users.createIndex({ phone: 1 }, { sparse: true })

// Partial index (conditional)
db.orders.createIndex(
    { customer_id: 1 },
    { partialFilterExpression: { status: "active" } }
)
```

### Index Selection Strategy

```
+----------------------------------------+
|       Index Selection Guidelines       |
+----------------------------------------+
| 1. Index fields used in WHERE clauses  |
| 2. Index fields used in JOIN operations|
| 3. Index fields used in ORDER BY       |
| 4. Consider compound indexes for       |
|    multi-field queries                 |
| 5. Place high-cardinality fields first |
| 6. Avoid over-indexing (write penalty) |
+----------------------------------------+
```

---

## Query Optimization

### Using explain()

```javascript
// Analyze query execution
db.users.find({ age: { $gt: 25 } }).explain("executionStats")

// Key metrics to examine:
// - executionTimeMillis: Query execution time
// - totalDocsExamined: Documents scanned
// - totalKeysExamined: Index entries scanned
// - stage: COLLSCAN (bad) vs IXSCAN (good)
```

### Query Optimization Techniques

| Technique | Description | Benefit |
|-----------|-------------|---------|
| **Use indexes** | Create appropriate indexes | Faster lookups |
| **Covered queries** | Query returns only indexed fields | Avoids doc fetch |
| **Limit results** | Use limit() and skip() | Reduce memory |
| **Projection** | Request only needed fields | Less data transfer |
| **Avoid $where** | JavaScript evaluation is slow | Better performance |

### Covered Query Example

```javascript
// Create covering index
db.users.createIndex({ status: 1, username: 1, email: 1 })

// Covered query (all fields from index)
db.users.find(
    { status: "active" },
    { username: 1, email: 1, _id: 0 }
)
```

---

## Key-Value Store Queries (Redis)

### Basic Operations

```redis
# String operations
SET user:100:name "John"
GET user:100:name
MSET user:100:name "John" user:100:age "25"
MGET user:100:name user:100:age

# Hash operations
HSET user:100 name "John" age 25 city "NYC"
HGET user:100 name
HGETALL user:100

# List operations
LPUSH notifications:100 "New message"
RPUSH notifications:100 "Order shipped"
LRANGE notifications:100 0 -1

# Set operations
SADD user:100:tags "developer" "blogger"
SMEMBERS user:100:tags
SINTER user:100:tags user:101:tags  # Intersection
```

### Redis Query Patterns

```
+----------------------------------+
|     Redis Data Access Patterns   |
+----------------------------------+
| Key Naming Convention:           |
|   object:id:attribute            |
|   user:100:profile               |
|   order:5000:items               |
|                                  |
| Pattern Matching:                |
|   KEYS user:*:profile            |
|   SCAN 0 MATCH user:* COUNT 100  |
+----------------------------------+
```

---

## Column-Family Store Queries (Cassandra)

### CQL (Cassandra Query Language)

```sql
-- Create table
CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    name TEXT,
    email TEXT,
    created_at TIMESTAMP
);

-- Create table with compound primary key
CREATE TABLE user_posts (
    user_id UUID,
    post_id TIMEUUID,
    content TEXT,
    PRIMARY KEY (user_id, post_id)
) WITH CLUSTERING ORDER BY (post_id DESC);

-- Insert data
INSERT INTO users (user_id, name, email, created_at)
VALUES (uuid(), 'John', 'john@email.com', toTimestamp(now()));

-- Query data (partition key required)
SELECT * FROM user_posts WHERE user_id = ?;

-- Range query on clustering column
SELECT * FROM user_posts
WHERE user_id = ?
AND post_id >= minTimeuuid('2024-01-01')
AND post_id < minTimeuuid('2024-02-01');
```

### Cassandra Query Restrictions

| Restriction | Reason |
|-------------|--------|
| Must include partition key | Data distributed by partition |
| No arbitrary WHERE clauses | Requires sequential scan |
| Limited JOIN support | Denormalization preferred |
| ALLOW FILTERING discouraged | Full table scan |

---

## Graph Database Queries (Neo4j)

### Cypher Query Language

```cypher
// Create nodes
CREATE (john:Person {name: 'John', age: 30})
CREATE (jane:Person {name: 'Jane', age: 28})
CREATE (techcorp:Company {name: 'TechCorp'})

// Create relationships
CREATE (john)-[:WORKS_AT {since: 2020}]->(techcorp)
CREATE (jane)-[:WORKS_AT {since: 2021}]->(techcorp)
CREATE (john)-[:KNOWS]->(jane)

// Query patterns
MATCH (p:Person)-[:WORKS_AT]->(c:Company)
WHERE c.name = 'TechCorp'
RETURN p.name, p.age

// Find friends of friends
MATCH (p:Person {name: 'John'})-[:KNOWS*2]->(fof)
RETURN DISTINCT fof.name

// Shortest path
MATCH path = shortestPath(
    (a:Person {name: 'John'})-[*]-(b:Person {name: 'Alice'})
)
RETURN path
```

### Graph Query Optimization

```
+----------------------------------------+
|      Graph Query Best Practices        |
+----------------------------------------+
| 1. Use labels to narrow node search    |
| 2. Create indexes on frequently        |
|    searched properties                 |
| 3. Limit path depth in traversals      |
| 4. Use PROFILE/EXPLAIN for analysis    |
| 5. Consider query caching              |
+----------------------------------------+
```

---

## Sharding for Scalability

### MongoDB Sharding Architecture

```
+------------------+
|     mongos       |   Query Router
+------------------+
        |
+------------------+
|  Config Servers  |   Cluster Metadata
+------------------+
        |
+-------+-------+-------+
|       |       |       |
v       v       v       v
+-----+ +-----+ +-----+ +-----+
|Shard| |Shard| |Shard| |Shard|
|  1  | |  2  | |  3  | |  4  |
+-----+ +-----+ +-----+ +-----+
```

### Shard Key Selection

| Shard Key Type | Pros | Cons |
|----------------|------|------|
| **Ranged** | Range queries efficient | Hotspots possible |
| **Hashed** | Even distribution | No range queries |
| **Compound** | Balanced distribution | Complex planning |

```javascript
// Enable sharding
sh.enableSharding("mydb")

// Shard collection with hashed key
sh.shardCollection("mydb.users", { user_id: "hashed" })

// Shard collection with ranged key
sh.shardCollection("mydb.logs", { timestamp: 1 })
```

---

## Query Performance Comparison

| Database | Query Type | Performance Characteristic |
|----------|------------|---------------------------|
| **MongoDB** | Document lookup | Fast with _id or indexed field |
| **Redis** | Key lookup | O(1) constant time |
| **Cassandra** | Partition query | Fast partition access |
| **Neo4j** | Traversal | Efficient relationship navigation |

---

## Caching Strategies

### Read-Through Cache

```
+--------+     +-------+     +----------+
| Client | --> | Cache | --> | Database |
+--------+     +-------+     +----------+
                  |
            (miss? fetch from DB,
             store in cache,
             return to client)
```

### Write-Through Cache

```
+--------+     +-------+     +----------+
| Client | --> | Cache | --> | Database |
+--------+     +-------+     +----------+
                  |
            (write to cache,
             cache writes to DB,
             confirm to client)
```

### Cache Aside (Lazy Loading)

```javascript
// Pseudocode
function getData(key) {
    data = cache.get(key)
    if (data == null) {
        data = database.query(key)
        cache.set(key, data, TTL=3600)
    }
    return data
}
```

---

## Query Monitoring and Profiling

### MongoDB Profiler

```javascript
// Enable profiling
db.setProfilingLevel(2)  // Log all operations

// Query profiler data
db.system.profile.find({
    millis: { $gt: 100 }  // Slow queries > 100ms
}).sort({ ts: -1 })
```

### Key Metrics to Monitor

| Metric | Description | Target |
|--------|-------------|--------|
| **Query time** | Execution duration | < 100ms |
| **Documents examined** | Docs scanned | Close to returned |
| **Index usage** | Index vs collection scan | Always use index |
| **Memory usage** | RAM for query | Within limits |
| **Lock time** | Database locks | Minimal |

---

## Best Practices Summary

```
+--------------------------------------------------+
|           NoSQL Query Optimization               |
+--------------------------------------------------+
| 1. Design data model for query patterns          |
| 2. Use appropriate indexes                       |
| 3. Denormalize for read performance              |
| 4. Implement caching layers                      |
| 5. Monitor and profile queries                   |
| 6. Use batch operations for bulk data            |
| 7. Implement pagination for large results        |
| 8. Choose correct shard key for distribution     |
| 9. Use covered queries when possible             |
| 10. Keep working set in memory                   |
+--------------------------------------------------+
```

---

## Previous Year Questions

> **UGC-NET 2023**: In MongoDB, which operator is used to perform a join-like operation between collections?
>
> **Answer**: $lookup (in aggregation framework)

> **UGC-NET 2022**: The purpose of sharding in NoSQL databases is:
>
> **Answer**: To distribute data across multiple servers for horizontal scaling

> **GATE 2021**: In MongoDB, a covered query is one where:
>
> **Answer**: All fields in the query and projection are part of an index

> **UGC-NET 2020**: Which indexing technique provides O(1) lookup time?
>
> **Answer**: Hash-based indexing

---

*Add your own notes below:*

