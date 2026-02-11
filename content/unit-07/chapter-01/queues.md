---
title: Queues
lastUpdated: 2024-01-15
---

# Queues

## Definition

A **queue** is a linear data structure that follows the **FIFO** (First In, First Out) principle. The first element inserted is the first one to be removed.

```
Queue Visualization:
                    FRONT                              REAR
                      |                                  |
                      v                                  v
                +-----+-----+-----+-----+-----+-----+-----+
  Dequeue <---- | 10  | 20  | 30  | 40  | 50  | 60  | 70  | <---- Enqueue
                +-----+-----+-----+-----+-----+-----+-----+

  Elements are removed from FRONT and added at REAR
```

## Basic Operations

| Operation | Description | Time Complexity |
|-----------|-------------|-----------------|
| `enqueue(x)` | Insert element x at rear | O(1) |
| `dequeue()` | Remove and return front element | O(1) |
| `front()` / `peek()` | Return front element without removing | O(1) |
| `isEmpty()` | Check if queue is empty | O(1) |
| `isFull()` | Check if queue is full | O(1) |

## Types of Queues

### 1. Simple Queue (Linear Queue)

Standard FIFO queue with front and rear pointers.

```
Initial:        front = rear = -1 (empty)

After Enqueue(10, 20, 30):
front = 0, rear = 2
+-----+-----+-----+-----+-----+
| 10  | 20  | 30  |     |     |
+-----+-----+-----+-----+-----+
  ^                 ^
front              rear

After Dequeue():
front = 1, rear = 2
+-----+-----+-----+-----+-----+
|     | 20  | 30  |     |     |
+-----+-----+-----+-----+-----+
        ^           ^
      front        rear
```

### 2. Circular Queue

The rear wraps around to the beginning when it reaches the end.

```
Circular Queue (size = 5):

        +-----+
       /   4   \
      /         \
   +-----+   +-----+
   |  3  |   |  0  |
   +-----+   +-----+
      \         /
       \   2   /
        +-----+
           1

Advantage: Efficient space utilization
```

### 3. Double-Ended Queue (Deque)

Insertion and deletion allowed at both ends.

```
Deque Operations:
                    FRONT                        REAR
                      |                            |
  insertFront()  ->   v                            v   <- insertRear()
  deleteFront()  <-  +----+----+----+----+----+   -> deleteRear()
                     | 10 | 20 | 30 | 40 | 50 |
                     +----+----+----+----+----+
```

### 4. Priority Queue

Elements are dequeued based on priority, not arrival order.

```
Priority Queue (higher value = higher priority):

Enqueue: 5, 3, 8, 1, 4

Internal representation (max-heap):
        8
       / \
      4   5
     / \
    1   3

Dequeue order: 8, 5, 4, 3, 1
```

## Implementation

### Simple Queue (Array-based)

```c
#include <stdio.h>
#define MAX 100

int queue[MAX];
int front = -1, rear = -1;

int isEmpty() {
    return (front == -1 || front > rear);
}

int isFull() {
    return (rear == MAX - 1);
}

void enqueue(int x) {
    if (isFull()) {
        printf("Queue Overflow\n");
        return;
    }
    if (front == -1) front = 0;
    queue[++rear] = x;
    printf("Enqueued: %d\n", x);
}

int dequeue() {
    if (isEmpty()) {
        printf("Queue Underflow\n");
        return -1;
    }
    int item = queue[front++];
    if (front > rear) {  // Queue became empty
        front = rear = -1;
    }
    return item;
}

int peek() {
    if (isEmpty()) return -1;
    return queue[front];
}

void display() {
    if (isEmpty()) {
        printf("Queue is empty\n");
        return;
    }
    printf("Queue: ");
    for (int i = front; i <= rear; i++) {
        printf("%d ", queue[i]);
    }
    printf("\n");
}
```

### Circular Queue (Array-based)

```c
#include <stdio.h>
#define MAX 5

int queue[MAX];
int front = -1, rear = -1;

int isEmpty() {
    return (front == -1);
}

int isFull() {
    return ((rear + 1) % MAX == front);
}

void enqueue(int x) {
    if (isFull()) {
        printf("Queue Overflow\n");
        return;
    }
    if (front == -1) front = 0;
    rear = (rear + 1) % MAX;
    queue[rear] = x;
    printf("Enqueued: %d\n", x);
}

int dequeue() {
    if (isEmpty()) {
        printf("Queue Underflow\n");
        return -1;
    }
    int item = queue[front];
    if (front == rear) {  // Queue has only one element
        front = rear = -1;
    } else {
        front = (front + 1) % MAX;
    }
    return item;
}

void display() {
    if (isEmpty()) {
        printf("Queue is empty\n");
        return;
    }
    printf("Queue: ");
    int i = front;
    while (1) {
        printf("%d ", queue[i]);
        if (i == rear) break;
        i = (i + 1) % MAX;
    }
    printf("\n");
}
```

### Queue using Linked List

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* front = NULL;
struct Node* rear = NULL;

int isEmpty() {
    return (front == NULL);
}

void enqueue(int x) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = x;
    newNode->next = NULL;

    if (rear == NULL) {
        front = rear = newNode;
    } else {
        rear->next = newNode;
        rear = newNode;
    }
    printf("Enqueued: %d\n", x);
}

int dequeue() {
    if (isEmpty()) {
        printf("Queue Underflow\n");
        return -1;
    }
    struct Node* temp = front;
    int item = temp->data;
    front = front->next;

    if (front == NULL) {
        rear = NULL;
    }
    free(temp);
    return item;
}

void display() {
    if (isEmpty()) {
        printf("Queue is empty\n");
        return;
    }
    struct Node* temp = front;
    printf("Queue: ");
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}
```

### Deque Implementation

```c
#include <stdio.h>
#define MAX 100

int deque[MAX];
int front = -1, rear = -1;

int isEmpty() {
    return (front == -1);
}

int isFull() {
    return ((front == 0 && rear == MAX - 1) || front == rear + 1);
}

void insertFront(int x) {
    if (isFull()) {
        printf("Deque Overflow\n");
        return;
    }
    if (front == -1) {
        front = rear = 0;
    } else if (front == 0) {
        front = MAX - 1;
    } else {
        front--;
    }
    deque[front] = x;
}

void insertRear(int x) {
    if (isFull()) {
        printf("Deque Overflow\n");
        return;
    }
    if (front == -1) {
        front = rear = 0;
    } else if (rear == MAX - 1) {
        rear = 0;
    } else {
        rear++;
    }
    deque[rear] = x;
}

int deleteFront() {
    if (isEmpty()) {
        printf("Deque Underflow\n");
        return -1;
    }
    int item = deque[front];
    if (front == rear) {
        front = rear = -1;
    } else if (front == MAX - 1) {
        front = 0;
    } else {
        front++;
    }
    return item;
}

int deleteRear() {
    if (isEmpty()) {
        printf("Deque Underflow\n");
        return -1;
    }
    int item = deque[rear];
    if (front == rear) {
        front = rear = -1;
    } else if (rear == 0) {
        rear = MAX - 1;
    } else {
        rear--;
    }
    return item;
}
```

## Python Implementation

```python
from collections import deque

# Simple Queue using list
class Queue:
    def __init__(self):
        self.items = []

    def is_empty(self):
        return len(self.items) == 0

    def enqueue(self, item):
        self.items.append(item)

    def dequeue(self):
        if self.is_empty():
            return None
        return self.items.pop(0)

    def peek(self):
        if self.is_empty():
            return None
        return self.items[0]

    def size(self):
        return len(self.items)

# Circular Queue
class CircularQueue:
    def __init__(self, capacity):
        self.capacity = capacity
        self.queue = [None] * capacity
        self.front = self.rear = -1

    def is_empty(self):
        return self.front == -1

    def is_full(self):
        return (self.rear + 1) % self.capacity == self.front

    def enqueue(self, item):
        if self.is_full():
            print("Queue is full")
            return
        if self.front == -1:
            self.front = 0
        self.rear = (self.rear + 1) % self.capacity
        self.queue[self.rear] = item

    def dequeue(self):
        if self.is_empty():
            return None
        item = self.queue[self.front]
        if self.front == self.rear:
            self.front = self.rear = -1
        else:
            self.front = (self.front + 1) % self.capacity
        return item

# Using collections.deque (efficient)
q = deque()
q.append(1)      # enqueue
q.popleft()      # dequeue

# Priority Queue using heapq
import heapq

class PriorityQueue:
    def __init__(self):
        self.heap = []

    def push(self, item, priority):
        heapq.heappush(self.heap, (-priority, item))  # Negative for max-heap

    def pop(self):
        if self.heap:
            return heapq.heappop(self.heap)[1]
        return None
```

## Step-by-Step Trace: Circular Queue Operations

```
Circular Queue of size 5:

Initial State:
+-----+-----+-----+-----+-----+
|     |     |     |     |     |
+-----+-----+-----+-----+-----+
  0     1     2     3     4
front = -1, rear = -1

After enqueue(10):
+-----+-----+-----+-----+-----+
| 10  |     |     |     |     |
+-----+-----+-----+-----+-----+
  ^
front = 0, rear = 0

After enqueue(20), enqueue(30), enqueue(40):
+-----+-----+-----+-----+-----+
| 10  | 20  | 30  | 40  |     |
+-----+-----+-----+-----+-----+
  ^                 ^
front = 0, rear = 3

After dequeue() -> returns 10:
+-----+-----+-----+-----+-----+
|     | 20  | 30  | 40  |     |
+-----+-----+-----+-----+-----+
        ^           ^
front = 1, rear = 3

After enqueue(50), enqueue(60):
+-----+-----+-----+-----+-----+
| 60  | 20  | 30  | 40  | 50  |
+-----+-----+-----+-----+-----+
  ^     ^
rear=0  front=1

Now: isFull() returns TRUE (rear+1)%5 == front
```

## Applications of Queues

### 1. CPU Scheduling

```
Process Queue (FCFS - First Come First Served):

Arrival:  P1 -> P2 -> P3 -> P4
          |    Queue    |
Execution Order: P1, P2, P3, P4
```

### 2. Breadth-First Search (BFS)

```c
void BFS(int graph[][MAX], int start, int n) {
    int visited[MAX] = {0};
    int queue[MAX], front = 0, rear = 0;

    visited[start] = 1;
    queue[rear++] = start;

    while (front < rear) {
        int current = queue[front++];
        printf("%d ", current);

        for (int i = 0; i < n; i++) {
            if (graph[current][i] && !visited[i]) {
                visited[i] = 1;
                queue[rear++] = i;
            }
        }
    }
}
```

### 3. Print Spooling

Documents sent to printer are processed in order of arrival.

### 4. Handling Interrupts

Hardware interrupts are queued and processed in order.

### 5. Message Queues

Asynchronous communication between processes.

## Queue vs Stack

| Feature | Queue | Stack |
|---------|-------|-------|
| Principle | FIFO | LIFO |
| Insertion | At rear | At top |
| Deletion | From front | From top |
| Pointers | Two (front, rear) | One (top) |
| Use case | Scheduling, BFS | Function calls, DFS |

## Complexity Analysis

| Queue Type | Enqueue | Dequeue | Space |
|------------|---------|---------|-------|
| Array (simple) | O(1) | O(1) | O(n) |
| Array (circular) | O(1) | O(1) | O(n) |
| Linked List | O(1) | O(1) | O(n) |
| Priority Queue (heap) | O(log n) | O(log n) | O(n) |

## Important Points

> **Queue Overflow**: Occurs when trying to enqueue into a full queue

> **Queue Underflow**: Occurs when trying to dequeue from an empty queue

> **Circular Queue Advantage**: No need to shift elements; efficient space utilization

> **Linked List Queue**: No overflow (limited only by memory); no need to know size beforehand

## Common Mistakes

1. **Linear Queue Space Wastage**: After several dequeue operations, front indices become unusable
2. **Circular Queue Full Condition**: `(rear + 1) % size == front`, not `rear == size - 1`
3. **Empty Check**: In circular queue, empty when `front == -1`, not when `front == rear`

## Previous Year Questions

> **UGC-NET June 2023**: In a circular queue of size n implemented using an array with front and rear pointers, what is the condition for queue full?
>
> **Solution**: `(rear + 1) % n == front`

> **UGC-NET Dec 2022**: Which data structure is used in BFS traversal of a graph?
>
> **Solution**: **Queue**

> **UGC-NET June 2022**: A queue is implemented using a singly linked list. The time complexity of enqueue and dequeue operations is:
>
> **Solution**: **O(1)** for both (with tail pointer for enqueue)

> **UGC-NET Dec 2021**: In a circular queue with capacity 8 (indices 0-7), if front = 3 and rear = 7, how many elements are in the queue?
>
> **Solution**: (rear - front + 1) = (7 - 3 + 1) = **5 elements**
>
> General formula: `((rear - front + capacity) % capacity) + 1`

---

*Add your own notes below:*
