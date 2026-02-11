---
title: NoSQL in Cloud
lastUpdated: 2024-01-15
---

# NoSQL in Cloud

## Introduction to Cloud NoSQL

Cloud-based NoSQL databases provide managed database services that handle infrastructure, scaling, replication, and maintenance, allowing developers to focus on application development.

### Benefits of Cloud NoSQL

```
+------------------------------------------+
|       Cloud NoSQL Advantages             |
+------------------------------------------+
| - No hardware management                 |
| - Automatic scaling                      |
| - Built-in high availability             |
| - Pay-per-use pricing                    |
| - Global distribution                    |
| - Managed backups and recovery           |
| - Security and compliance                |
+------------------------------------------+
```

---

## Database as a Service (DBaaS)

### DBaaS Architecture

```
+------------------+
|   Application    |
+------------------+
        |
        | API/SDK
        v
+------------------+
|   Cloud DBaaS    |
| +-------------+  |
| |   Compute   |  |
| +-------------+  |
| |   Storage   |  |
| +-------------+  |
| | Replication |  |
| +-------------+  |
+------------------+
        |
+------------------+
|  Cloud Provider  |
| Infrastructure   |
+------------------+
```

### DBaaS vs Self-Managed

| Aspect | Self-Managed | DBaaS |
|--------|--------------|-------|
| **Setup time** | Hours/Days | Minutes |
| **Maintenance** | Manual | Automatic |
| **Scaling** | Complex | Simple API call |
| **Cost model** | Fixed | Variable |
| **Control** | Full | Limited |
| **Expertise needed** | High | Low |

---

## Amazon DynamoDB

### Overview

Amazon DynamoDB is a fully managed, serverless NoSQL database providing single-digit millisecond performance at any scale.

### Key Concepts

```
+------------------+----------------------------------+
|     Concept      |          Description             |
+------------------+----------------------------------+
| Table            | Collection of items              |
| Item             | Single record (like row)         |
| Attribute        | Data element (like column)       |
| Primary Key      | Partition key + optional sort key|
| Secondary Index  | Alternate query patterns         |
+------------------+----------------------------------+
```

### DynamoDB Architecture

```
+--------------------------------------------------+
|                   DynamoDB                        |
+--------------------------------------------------+
|  +--------------------------------------------+  |
|  |              Partition 1                   |  |
|  |  +--------+  +--------+  +--------+        |  |
|  |  | Item 1 |  | Item 2 |  | Item 3 |        |  |
|  |  +--------+  +--------+  +--------+        |  |
|  +--------------------------------------------+  |
|  +--------------------------------------------+  |
|  |              Partition 2                   |  |
|  |  +--------+  +--------+  +--------+        |  |
|  |  | Item 4 |  | Item 5 |  | Item 6 |        |  |
|  |  +--------+  +--------+  +--------+        |  |
|  +--------------------------------------------+  |
+--------------------------------------------------+
                      |
         +------------+------------+
         |            |            |
    +--------+   +--------+   +--------+
    | AZ 1   |   | AZ 2   |   | AZ 3   |
    | Replica|   | Replica|   | Replica|
    +--------+   +--------+   +--------+
```

### DynamoDB Operations

```python
import boto3

# Create DynamoDB client
dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Users')

# Put item
table.put_item(
    Item={
        'user_id': '100',
        'name': 'John',
        'email': 'john@example.com'
    }
)

# Get item
response = table.get_item(
    Key={'user_id': '100'}
)
item = response.get('Item')

# Query with sort key
response = table.query(
    KeyConditionExpression='user_id = :uid AND begins_with(timestamp, :ts)',
    ExpressionAttributeValues={
        ':uid': '100',
        ':ts': '2024-01'
    }
)

# Scan (avoid for large tables)
response = table.scan(
    FilterExpression='age > :age',
    ExpressionAttributeValues={':age': 25}
)
```

### DynamoDB Capacity Modes

| Mode | Description | Use Case |
|------|-------------|----------|
| **Provisioned** | Pre-defined RCU/WCU | Predictable workloads |
| **On-Demand** | Pay per request | Variable/unknown workloads |

```
RCU (Read Capacity Unit):
- 1 strongly consistent read/second for items up to 4KB
- 2 eventually consistent reads/second for items up to 4KB

WCU (Write Capacity Unit):
- 1 write/second for items up to 1KB
```

---

## Azure Cosmos DB

### Overview

Azure Cosmos DB is a globally distributed, multi-model database service offering turnkey global distribution and multiple consistency models.

### Multi-Model Support

```
+--------------------------------------------------+
|               Azure Cosmos DB                     |
+--------------------------------------------------+
|                                                   |
|   +----------+  +----------+  +----------+       |
|   | Document |  |  Graph   |  | Key-Value|       |
|   | (SQL API)|  | (Gremlin)|  | (Table)  |       |
|   +----------+  +----------+  +----------+       |
|                                                   |
|   +----------+  +----------+                     |
|   | MongoDB  |  | Cassandra|                     |
|   |   API    |  |   API    |                     |
|   +----------+  +----------+                     |
|                                                   |
+--------------------------------------------------+
```

### Consistency Levels

```
Strong ─────────── Bounded ─────────── Session ─────────── Consistent ─────────── Eventual
                   Staleness                                Prefix
   |                  |                  |                    |                      |
Most                                                                              Most
Consistent                                                                     Available
Highest                                                                         Lowest
Latency                                                                        Latency
```

| Consistency Level | Description | Use Case |
|-------------------|-------------|----------|
| **Strong** | Linearizable reads | Financial transactions |
| **Bounded Staleness** | Reads lag by K versions or T time | Gaming leaderboards |
| **Session** | Consistent within session | Shopping cart |
| **Consistent Prefix** | No out-of-order reads | Social feeds |
| **Eventual** | No ordering guarantee | Non-critical analytics |

### Cosmos DB Global Distribution

```
+------------------+     +------------------+     +------------------+
|   Region: US     |     |  Region: Europe  |     |  Region: Asia    |
|                  |     |                  |     |                  |
|  +------------+  |     |  +------------+  |     |  +------------+  |
|  | Write      |  | <-> |  | Read       |  | <-> |  | Read       |  |
|  | Replica    |  |     |  | Replica    |  |     |  | Replica    |  |
|  +------------+  |     |  +------------+  |     |  +------------+  |
+------------------+     +------------------+     +------------------+
                              |
                    Multi-master writes
                    (optional)
```

### Cosmos DB Query Example

```sql
-- SQL API query
SELECT c.id, c.name, c.orders
FROM customers c
WHERE c.country = "USA"
AND c.totalPurchases > 1000
ORDER BY c.totalPurchases DESC
```

```javascript
// Node.js SDK
const { CosmosClient } = require("@azure/cosmos");

const client = new CosmosClient({ endpoint, key });
const database = client.database("mydb");
const container = database.container("customers");

// Query items
const { resources } = await container.items
    .query({
        query: "SELECT * FROM c WHERE c.country = @country",
        parameters: [{ name: "@country", value: "USA" }]
    })
    .fetchAll();
```

---

## Google Cloud Datastore / Firestore

### Firestore Architecture

```
+------------------+
|    Firestore     |
+------------------+
        |
+------------------+
|   Collections    |
+------------------+
        |
+------------------+
|    Documents     |
+------------------+
        |
+------------------+
|  Subcollections  |
+------------------+
```

### Firestore Data Model

```javascript
// Document structure
// Collection: users
// Document: user_123
{
    name: "John",
    email: "john@example.com",
    address: {
        city: "New York",
        zip: "10001"
    },
    orders: [
        { id: "order_1", amount: 100 },
        { id: "order_2", amount: 250 }
    ]
}

// Subcollection: users/user_123/posts
{
    title: "My First Post",
    content: "Hello World",
    timestamp: Timestamp
}
```

### Firestore Operations

```javascript
// Initialize Firestore
const { Firestore } = require('@google-cloud/firestore');
const db = new Firestore();

// Add document
await db.collection('users').doc('user_123').set({
    name: 'John',
    email: 'john@example.com'
});

// Get document
const doc = await db.collection('users').doc('user_123').get();

// Query
const snapshot = await db.collection('users')
    .where('age', '>', 25)
    .where('status', '==', 'active')
    .orderBy('age')
    .limit(10)
    .get();

// Real-time listener
db.collection('users').onSnapshot(snapshot => {
    snapshot.docChanges().forEach(change => {
        console.log('Changed:', change.doc.data());
    });
});
```

---

## Cloud NoSQL Comparison

| Feature | DynamoDB | Cosmos DB | Firestore |
|---------|----------|-----------|-----------|
| **Provider** | AWS | Azure | Google |
| **Data Model** | Key-Value/Document | Multi-model | Document |
| **Global Dist.** | Global Tables | Multi-region | Multi-region |
| **Consistency** | Eventual/Strong | 5 levels | Strong |
| **Pricing** | RCU/WCU or On-demand | RU/s | Read/Write ops |
| **Offline** | No | No | Yes (mobile) |
| **Real-time** | Streams | Change Feed | Native |

---

## Scaling in Cloud NoSQL

### Horizontal Scaling

```
Initial State:
+------------------+
|   Single Node    |
|   100 RPS        |
+------------------+

After Scaling:
+--------+  +--------+  +--------+  +--------+
| Node 1 |  | Node 2 |  | Node 3 |  | Node 4 |
| 100RPS |  | 100RPS |  | 100RPS |  | 100RPS |
+--------+  +--------+  +--------+  +--------+
                = 400 RPS total
```

### Auto-Scaling Configuration

```yaml
# DynamoDB Auto Scaling (CloudFormation)
AutoScalingRole:
  Type: AWS::IAM::Role
  Properties:
    AssumeRolePolicyDocument:
      Version: '2012-10-17'
      Statement:
        - Effect: Allow
          Principal:
            Service: application-autoscaling.amazonaws.com
          Action: sts:AssumeRole

TableAutoScaling:
  Type: AWS::ApplicationAutoScaling::ScalableTarget
  Properties:
    MaxCapacity: 1000
    MinCapacity: 5
    ResourceId: table/MyTable
    ScalableDimension: dynamodb:table:ReadCapacityUnits
    ServiceNamespace: dynamodb
```

---

## High Availability and Disaster Recovery

### Multi-Region Architecture

```
                    +------------------+
                    |   Global Load    |
                    |    Balancer      |
                    +------------------+
                           |
          +----------------+----------------+
          |                |                |
+-----------------+ +-----------------+ +-----------------+
| Region: US-East | | Region: EU-West | | Region: APAC    |
|                 | |                 | |                 |
| +-------------+ | | +-------------+ | | +-------------+ |
| | Primary     | | | | Secondary   | | | | Secondary   | |
| | Database    |<->| | Replica     |<->| | Replica     | |
| +-------------+ | | +-------------+ | | +-------------+ |
+-----------------+ +-----------------+ +-----------------+
```

### Recovery Point Objective (RPO) & Recovery Time Objective (RTO)

| Service | RPO | RTO |
|---------|-----|-----|
| DynamoDB (Global Tables) | < 1 second | Minutes |
| Cosmos DB (Multi-region) | Configurable | Automatic |
| Firestore | Minutes | Automatic |

---

## Security in Cloud NoSQL

### Security Layers

```
+------------------------------------------+
|            Application Layer              |
|  - API authentication                     |
|  - Input validation                       |
+------------------------------------------+
                    |
+------------------------------------------+
|             Network Layer                 |
|  - VPC/VNET isolation                     |
|  - Private endpoints                      |
|  - Firewall rules                         |
+------------------------------------------+
                    |
+------------------------------------------+
|              Data Layer                   |
|  - Encryption at rest (AES-256)          |
|  - Encryption in transit (TLS)           |
|  - Customer-managed keys                  |
+------------------------------------------+
                    |
+------------------------------------------+
|              Access Layer                 |
|  - IAM roles/policies                     |
|  - RBAC                                   |
|  - Fine-grained access control            |
+------------------------------------------+
```

### IAM Policy Example (AWS)

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "dynamodb:GetItem",
                "dynamodb:Query"
            ],
            "Resource": "arn:aws:dynamodb:us-east-1:123456789:table/Users",
            "Condition": {
                "ForAllValues:StringEquals": {
                    "dynamodb:LeadingKeys": ["${cognito-identity.amazonaws.com:sub}"]
                }
            }
        }
    ]
}
```

---

## Cost Optimization

### Cost Comparison

| Cost Factor | Strategy |
|-------------|----------|
| **Storage** | Use appropriate data types, compress large values |
| **Throughput** | Use on-demand for variable, provisioned for predictable |
| **Data Transfer** | Keep data in same region as compute |
| **Backups** | Use point-in-time recovery vs manual snapshots |
| **Global Replication** | Replicate only where needed |

### Cost Optimization Tips

```
+------------------------------------------+
|         Cost Optimization Tips           |
+------------------------------------------+
| 1. Right-size capacity units             |
| 2. Use reserved capacity for steady load |
| 3. Archive cold data to cheaper storage  |
| 4. Implement TTL for temporary data      |
| 5. Optimize item size (< 1KB for DynamoDB)|
| 6. Use eventual consistency when possible|
| 7. Batch operations to reduce requests   |
| 8. Use sparse indexes                    |
+------------------------------------------+
```

---

## Serverless Integration

### Lambda + DynamoDB

```python
# AWS Lambda function triggered by DynamoDB Stream
import json
import boto3

def lambda_handler(event, context):
    for record in event['Records']:
        if record['eventName'] == 'INSERT':
            new_item = record['dynamodb']['NewImage']
            # Process new item
            process_new_user(new_item)
        elif record['eventName'] == 'MODIFY':
            old_item = record['dynamodb']['OldImage']
            new_item = record['dynamodb']['NewImage']
            # Process modification
            handle_update(old_item, new_item)

    return {'statusCode': 200}
```

### Serverless Architecture

```
+----------+     +----------+     +----------+
|   API    | --> |  Lambda  | --> | DynamoDB |
| Gateway  |     | Function |     |          |
+----------+     +----------+     +----------+
                      |
                      v
                +----------+
                |   SNS/   |
                |   SQS    |
                +----------+
```

---

## Migration to Cloud NoSQL

### Migration Steps

```
+--------------------------------------------------+
|           Migration Process                       |
+--------------------------------------------------+
| 1. Assess: Analyze current data model            |
| 2. Design: Map to NoSQL data model               |
| 3. Provision: Set up cloud resources             |
| 4. Migrate: Use DMS or custom ETL                |
| 5. Validate: Verify data integrity               |
| 6. Cutover: Switch traffic to cloud              |
| 7. Optimize: Tune for performance                |
+--------------------------------------------------+
```

### AWS Database Migration Service (DMS)

```
+----------------+     +-------+     +----------------+
| Source DB      | --> |  DMS  | --> | Target         |
| (MySQL, Oracle)|     | Task  |     | (DynamoDB)     |
+----------------+     +-------+     +----------------+
```

---

## Previous Year Questions

> **UGC-NET 2023**: Which consistency level in Azure Cosmos DB provides the strongest guarantee?
>
> **Answer**: Strong consistency

> **UGC-NET 2022**: Amazon DynamoDB uses which data model?
>
> **Answer**: Key-Value and Document store

> **GATE 2021**: In cloud NoSQL databases, what does RCU stand for?
>
> **Answer**: Read Capacity Unit

> **UGC-NET 2020**: Which of the following is NOT a benefit of DBaaS?
>
> **Answer**: Complete control over database internals

---

## Key Points to Remember

1. **DBaaS** eliminates infrastructure management overhead
2. **DynamoDB** uses partition keys for data distribution
3. **Cosmos DB** offers 5 consistency levels
4. **Firestore** provides real-time synchronization
5. **Auto-scaling** adjusts capacity based on demand
6. **Multi-region** deployment ensures high availability
7. **Serverless integration** enables event-driven architectures
8. **Cost optimization** requires understanding pricing models

---

*Add your own notes below:*

