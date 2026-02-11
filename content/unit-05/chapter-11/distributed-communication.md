---
title: "Communication in Distributed Systems"
lastUpdated: "2026-02-10"
---

# Communication in Distributed Systems

## Introduction to Distributed Communication

Communication is fundamental to distributed systems. Processes on different machines must exchange information to coordinate and cooperate.

```
+----------------------------------------------------------+
|            DISTRIBUTED COMMUNICATION                      |
+----------------------------------------------------------+
|                                                          |
|  Node A                              Node B              |
|  +------------+                      +------------+      |
|  | Process P1 |                      | Process P2 |      |
|  +------------+                      +------------+      |
|       |                                    ^             |
|       | Send message                       | Receive     |
|       v                                    |             |
|  +------------+                      +------------+      |
|  | Network    |  ---- Network --->   | Network    |      |
|  | Stack      |                      | Stack      |      |
|  +------------+                      +------------+      |
|                                                          |
+----------------------------------------------------------+
```

## Communication Models

### 1. Message Passing

```
+----------------------------------------------------------+
|                   MESSAGE PASSING                         |
+----------------------------------------------------------+
|                                                          |
|  Basic Primitives:                                       |
|  - send(destination, message)                            |
|  - receive(source, message)                              |
|                                                          |
|  SYNCHRONOUS (Blocking):                                 |
|  +--------------------------------------------------+   |
|  | Sender               |        Receiver            |   |
|  |   |                  |           |                |   |
|  |   | send()           |           |                |   |
|  |   |-------> Message -------->    |                |   |
|  |   | (blocked)        |           | receive()      |   |
|  |   |                  |           |<--             |   |
|  |   |<--- ACK ---------|-----------|                |   |
|  |   | (unblocked)      |           |                |   |
|  +--------------------------------------------------+   |
|  Both wait until exchange complete                       |
|                                                          |
|  ASYNCHRONOUS (Non-blocking):                            |
|  +--------------------------------------------------+   |
|  | Sender               |        Receiver            |   |
|  |   |                  |           |                |   |
|  |   | send()           |           |                |   |
|  |   |-------> Buffer ---------->   |                |   |
|  |   | (continues)      |           | receive()      |   |
|  |   |   ...            |           |<-- (when ready)|   |
|  |   |                  |           |                |   |
|  +--------------------------------------------------+   |
|  Sender continues immediately                            |
|                                                          |
+----------------------------------------------------------+
```

### 2. Remote Procedure Call (RPC)

```
+----------------------------------------------------------+
|              REMOTE PROCEDURE CALL (RPC)                  |
+----------------------------------------------------------+
|                                                          |
|  Makes remote calls look like local procedure calls      |
|                                                          |
|  Local Call:                                             |
|  result = add(5, 3);                                     |
|                                                          |
|  RPC (appears the same):                                 |
|  result = add(5, 3);  // Actually calls remote server    |
|                                                          |
|  RPC Flow:                                               |
|  +--------------------------------------------------+   |
|  |   CLIENT                    |      SERVER         |   |
|  | +-------------+             |  +-------------+    |   |
|  | | Application |             |  | Application |    |   |
|  | +-------------+             |  +-------------+    |   |
|  |       |                     |        ^            |   |
|  |       | Call               |        | Call       |   |
|  |       v                     |        |            |   |
|  | +-------------+             |  +-------------+    |   |
|  | | Client Stub |             |  | Server Stub |    |   |
|  | | (Proxy)     |             |  | (Skeleton)  |    |   |
|  | +-------------+             |  +-------------+    |   |
|  |       |                     |        ^            |   |
|  |       | Marshal             |        | Unmarshal  |   |
|  |       v                     |        |            |   |
|  | +-------------+    Network  |  +-------------+    |   |
|  | | RPC Runtime | ----------> |  | RPC Runtime |    |   |
|  | +-------------+             |  +-------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

**RPC Steps:**
```
1. Client calls client stub (local procedure)
2. Client stub marshals parameters into message
3. Client stub sends message to server
4. Server stub receives and unmarshals parameters
5. Server stub calls actual procedure
6. Server procedure executes and returns
7. Server stub marshals return value
8. Server stub sends reply to client
9. Client stub unmarshals return value
10. Client stub returns to caller
```

**Marshalling/Unmarshalling:**
```
+----------------------------------------------------------+
|                    MARSHALLING                            |
+----------------------------------------------------------+
|                                                          |
|  Converting data to network-transferable format          |
|                                                          |
|  Local Data:                  Marshalled (XDR/JSON):     |
|  +----------------+           +--------------------+     |
|  | struct Point { |           | 0x00 0x00 0x00 0x05|     |
|  |   int x = 5;   | ------->  | 0x00 0x00 0x00 0x0A|     |
|  |   int y = 10;  |           +--------------------+     |
|  | }              |           Network byte order         |
|  +----------------+                                      |
|                                                          |
|  Challenges:                                             |
|  - Different byte orders (endianness)                    |
|  - Different data representations                        |
|  - Pointers cannot be sent                               |
|                                                          |
+----------------------------------------------------------+
```

### 3. Remote Method Invocation (RMI)

```
+----------------------------------------------------------+
|           REMOTE METHOD INVOCATION (RMI)                  |
+----------------------------------------------------------+
|                                                          |
|  Object-oriented version of RPC (Java RMI)               |
|                                                          |
|  Features:                                               |
|  - Objects can be passed as parameters                   |
|  - Full object semantics (inheritance, etc.)             |
|  - Automatic stub generation                             |
|                                                          |
|  Architecture:                                           |
|  +--------------------------------------------------+   |
|  |   CLIENT                    |      SERVER         |   |
|  | +-------------+             |  +-------------+    |   |
|  | |   Client    |             |  | Remote      |    |   |
|  | |   Program   |             |  | Object      |    |   |
|  | +-------------+             |  +-------------+    |   |
|  |       |                     |        ^            |   |
|  |       v                     |        |            |   |
|  | +-------------+             |  +-------------+    |   |
|  | |   Stub      |             |  |  Skeleton   |    |   |
|  | +-------------+             |  +-------------+    |   |
|  |       |                     |        ^            |   |
|  |       v                     |        |            |   |
|  | +-------------+             |  +-------------+    |   |
|  | | Remote      |             |  | Remote      |    |   |
|  | | Reference   |<----------->|  | Reference   |    |   |
|  | | Layer       |             |  | Layer       |    |   |
|  | +-------------+             |  +-------------+    |   |
|  |       |                     |        ^            |   |
|  |       v                     |        |            |   |
|  | +-------------+             |  +-------------+    |   |
|  | | Transport   |<-- TCP ---->|  | Transport   |    |   |
|  | +-------------+             |  +-------------+    |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

**Java RMI Example:**
```java
// Remote Interface
public interface Calculator extends Remote {
    int add(int a, int b) throws RemoteException;
}

// Server Implementation
public class CalculatorImpl extends UnicastRemoteObject
                            implements Calculator {
    public int add(int a, int b) {
        return a + b;
    }
}

// Client
Calculator calc = (Calculator)
    Naming.lookup("rmi://server/Calculator");
int result = calc.add(5, 3);  // Remote call
```

## Socket Communication

```
+----------------------------------------------------------+
|                SOCKET COMMUNICATION                       |
+----------------------------------------------------------+
|                                                          |
|  Low-level network communication endpoint                |
|                                                          |
|  Socket = IP Address + Port Number                       |
|                                                          |
|  SERVER                          CLIENT                  |
|  +------------------+            +------------------+    |
|  | socket()         |            | socket()         |    |
|  | bind(port)       |            |                  |    |
|  | listen()         |            |                  |    |
|  | accept()         |<-- connect()                  |    |
|  |    (blocks)      |            |                  |    |
|  |                  |            |                  |    |
|  | recv()/send()    |<---------->| send()/recv()   |    |
|  |                  |            |                  |    |
|  | close()          |            | close()          |    |
|  +------------------+            +------------------+    |
|                                                          |
|  TCP Socket (Connection-oriented):                       |
|  - Reliable, ordered delivery                            |
|  - Connection established first                          |
|                                                          |
|  UDP Socket (Connectionless):                            |
|  - Unreliable, unordered                                 |
|  - No connection needed                                  |
|  - Lower overhead                                        |
|                                                          |
+----------------------------------------------------------+
```

## Message-Oriented Middleware (MOM)

```
+----------------------------------------------------------+
|          MESSAGE-ORIENTED MIDDLEWARE                      |
+----------------------------------------------------------+
|                                                          |
|  MESSAGE QUEUING:                                        |
|  +--------------------------------------------------+   |
|  |                                                   |   |
|  | Producer           Queue            Consumer      |   |
|  | +------+        +--------+         +------+      |   |
|  | |      | ---->  | M1 M2  | ---->   |      |      |   |
|  | | App  |        | M3 M4  |         | App  |      |   |
|  | +------+        +--------+         +------+      |   |
|  |                                                   |   |
|  | - Asynchronous communication                      |   |
|  | - Persistent messages                             |   |
|  | - Decoupling of sender/receiver                   |   |
|  |                                                   |   |
|  | Examples: RabbitMQ, Apache Kafka, Amazon SQS      |   |
|  +--------------------------------------------------+   |
|                                                          |
|  PUBLISH-SUBSCRIBE:                                      |
|  +--------------------------------------------------+   |
|  |                                                   |   |
|  |  Publisher                        Subscribers     |   |
|  |  +------+         Topic           +------+       |   |
|  |  |      | ---->  +------+  -----> | Sub1 |       |   |
|  |  | News |        |Sports|  -----> | Sub2 |       |   |
|  |  +------+        +------+  -----> | Sub3 |       |   |
|  |                                                   |   |
|  | - Topic-based routing                             |   |
|  | - Many-to-many communication                      |   |
|  | - Subscribers receive relevant messages           |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Middleware

```
+----------------------------------------------------------+
|                      MIDDLEWARE                           |
+----------------------------------------------------------+
|                                                          |
|  Software layer between OS and applications              |
|                                                          |
|  +--------------------------------------------------+   |
|  |              Applications                         |   |
|  +--------------------------------------------------+   |
|  |              MIDDLEWARE                           |   |
|  | +--------------------------------------------+   |   |
|  | | - Communication services                   |   |   |
|  | | - Naming and directory services            |   |   |
|  | | - Security services                        |   |   |
|  | | - Transaction management                   |   |   |
|  | | - Time synchronization                     |   |   |
|  | +--------------------------------------------+   |   |
|  +--------------------------------------------------+   |
|  |            Operating System                       |   |
|  +--------------------------------------------------+   |
|  |               Network                             |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Types of Middleware:                                    |
|  +--------------------------------------------------+   |
|  | RPC-based    | DCE, gRPC                         |   |
|  | Object-based | CORBA, Java RMI                   |   |
|  | Message-based| MQ Series, RabbitMQ               |   |
|  | Web services | REST, SOAP                        |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Group Communication

```
+----------------------------------------------------------+
|                 GROUP COMMUNICATION                       |
+----------------------------------------------------------+
|                                                          |
|  Communicating with multiple processes simultaneously    |
|                                                          |
|  Types:                                                  |
|  +--------------------------------------------------+   |
|  | UNICAST: One-to-one                               |   |
|  |   +--+     +--+                                   |   |
|  |   |S | --> |R |                                   |   |
|  |   +--+     +--+                                   |   |
|  +--------------------------------------------------+   |
|  | BROADCAST: One-to-all                             |   |
|  |   +--+     +--+ +--+ +--+ +--+                    |   |
|  |   |S | --> |R1| |R2| |R3| |R4|                    |   |
|  |   +--+     +--+ +--+ +--+ +--+                    |   |
|  +--------------------------------------------------+   |
|  | MULTICAST: One-to-many (selected group)           |   |
|  |   +--+     +--+      +--+                         |   |
|  |   |S | --> |R1|      |R3|  (R1, R3 in group)      |   |
|  |   +--+     +--+      +--+                         |   |
|  +--------------------------------------------------+   |
|                                                          |
|  Ordering Guarantees:                                    |
|  - FIFO: Messages from same sender in order              |
|  - Causal: Causally related messages in order            |
|  - Total: All processes see messages in same order       |
|                                                          |
+----------------------------------------------------------+
```

## Web Services

```
+----------------------------------------------------------+
|                    WEB SERVICES                           |
+----------------------------------------------------------+
|                                                          |
|  SOAP (Simple Object Access Protocol):                   |
|  +--------------------------------------------------+   |
|  | - XML-based messaging protocol                    |   |
|  | - Strict specification                            |   |
|  | - WS-* standards for security, reliability        |   |
|  | - Heavy, complex                                  |   |
|  |                                                   |   |
|  | <soap:Envelope>                                   |   |
|  |   <soap:Header>...</soap:Header>                  |   |
|  |   <soap:Body>                                     |   |
|  |     <getPrice>                                    |   |
|  |       <item>Widget</item>                         |   |
|  |     </getPrice>                                   |   |
|  |   </soap:Body>                                    |   |
|  | </soap:Envelope>                                  |   |
|  +--------------------------------------------------+   |
|                                                          |
|  REST (Representational State Transfer):                 |
|  +--------------------------------------------------+   |
|  | - Uses HTTP methods (GET, POST, PUT, DELETE)      |   |
|  | - Stateless                                       |   |
|  | - Resource-oriented                               |   |
|  | - Lightweight, simple                             |   |
|  |                                                   |   |
|  | GET /products/123                                 |   |
|  | Response: {"id": 123, "name": "Widget"}          |   |
|  +--------------------------------------------------+   |
|                                                          |
|  gRPC:                                                   |
|  +--------------------------------------------------+   |
|  | - Google's modern RPC framework                   |   |
|  | - Protocol Buffers for serialization              |   |
|  | - HTTP/2 transport                                |   |
|  | - Efficient binary format                         |   |
|  +--------------------------------------------------+   |
|                                                          |
+----------------------------------------------------------+
```

## Communication Comparison

| Feature | RPC | Message Queue | REST |
|---------|-----|---------------|------|
| Coupling | Tight | Loose | Loose |
| Synchronous | Yes | No | Yes |
| Protocol | Custom | Various | HTTP |
| Complexity | Medium | Medium | Low |
| Scalability | Limited | High | High |
| Use Case | Internal | Async tasks | Web APIs |

## Exam Tips

1. **RPC:** Makes remote calls look like local calls
2. **Marshalling:** Converting data for network transfer
3. **Message Queue:** Asynchronous, decoupled communication
4. **Publish-Subscribe:** Topic-based many-to-many messaging
5. **REST:** HTTP-based, stateless, resource-oriented

**Common Questions:**
- Explain RPC and its components
- Difference between synchronous and asynchronous communication
- What is middleware?
- Compare SOAP and REST

## Summary

```
+----------------------------------------------------------+
|        DISTRIBUTED COMMUNICATION SUMMARY                  |
+----------------------------------------------------------+
|                                                          |
|  MESSAGE PASSING:                                        |
|  - Synchronous (blocking)                                |
|  - Asynchronous (non-blocking)                           |
|                                                          |
|  RPC/RMI:                                                |
|  - Remote calls appear local                             |
|  - Client stub -> Server stub -> Implementation          |
|  - Marshalling/unmarshalling                             |
|                                                          |
|  MESSAGE-ORIENTED:                                       |
|  - Message queues (asynchronous)                         |
|  - Publish-subscribe (many-to-many)                      |
|                                                          |
|  WEB SERVICES:                                           |
|  - SOAP: XML-based, strict                               |
|  - REST: HTTP methods, lightweight                       |
|  - gRPC: Binary, efficient                               |
|                                                          |
|  MIDDLEWARE:                                             |
|  - Abstracts communication complexity                    |
|  - Provides services: naming, security, transactions     |
|                                                          |
+----------------------------------------------------------+
```

## Key Takeaways

1. **Message passing** is basic building block (send/receive)
2. **RPC** makes remote calls transparent to programmers
3. **Marshalling** converts data for network transmission
4. **Message queues** enable asynchronous communication
5. **Publish-subscribe** supports event-driven architectures
6. **Middleware** hides distribution complexity
7. **REST** is dominant for web APIs today
8. **gRPC** offers high-performance alternative
