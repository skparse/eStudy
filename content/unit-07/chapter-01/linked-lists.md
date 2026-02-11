---
title: Linked Lists
lastUpdated: 2024-01-15
---

# Linked Lists

## Definition

A **linked list** is a linear data structure where elements (nodes) are stored in non-contiguous memory locations. Each node contains data and a pointer/reference to the next node.

```
Linked List Structure:

+--------+------+    +--------+------+    +--------+------+
|  Data  | Next |--->|  Data  | Next |--->|  Data  | NULL |
+--------+------+    +--------+------+    +--------+------+
    Node 1               Node 2               Node 3

HEAD points to first node
NULL indicates end of list
```

## Types of Linked Lists

### 1. Singly Linked List

Each node has data and pointer to next node only.

```
HEAD
  |
  v
+-----+------+    +-----+------+    +-----+------+
| 10  | next |--->| 20  | next |--->| 30  | NULL |
+-----+------+    +-----+------+    +-----+------+
```

### 2. Doubly Linked List

Each node has data, pointer to next, and pointer to previous node.

```
HEAD                                                    TAIL
  |                                                       |
  v                                                       v
+------+-----+------+    +------+-----+------+    +------+-----+------+
| NULL | 10  | next |--->| prev | 20  | next |--->| prev | 30  | NULL |
+------+-----+------+    +------+-----+------+    +------+-----+------+
              ^                  |      ^                 |
              |                  |      |                 |
              +------------------+      +-----------------+
```

### 3. Circular Linked List

Last node points back to first node.

```
HEAD
  |
  v
+-----+------+    +-----+------+    +-----+------+
| 10  | next |--->| 20  | next |--->| 30  | next |---+
+-----+------+    +-----+------+    +-----+------+   |
  ^                                                   |
  |                                                   |
  +---------------------------------------------------+
```

### 4. Circular Doubly Linked List

Combination of doubly and circular linked list.

```
HEAD
  |
  v
+------+-----+------+    +------+-----+------+    +------+-----+------+
| prev | 10  | next |--->| prev | 20  | next |--->| prev | 30  | next |
+------+-----+------+    +------+-----+------+    +------+-----+------+
   ^     |                                                |      |
   |     |                                                |      |
   |     +------------------------------------------------+      |
   +-------------------------------------------------------------+
```

## Node Structure

### Singly Linked List Node

```c
struct Node {
    int data;
    struct Node* next;
};
```

### Doubly Linked List Node

```c
struct Node {
    int data;
    struct Node* prev;
    struct Node* next;
};
```

## Singly Linked List Implementation

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

// Create new node
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

// Insert at beginning - O(1)
void insertAtBeginning(int data) {
    struct Node* newNode = createNode(data);
    newNode->next = head;
    head = newNode;
}

// Insert at end - O(n)
void insertAtEnd(int data) {
    struct Node* newNode = createNode(data);
    if (head == NULL) {
        head = newNode;
        return;
    }
    struct Node* temp = head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
}

// Insert at position - O(n)
void insertAtPosition(int data, int pos) {
    if (pos == 0) {
        insertAtBeginning(data);
        return;
    }
    struct Node* newNode = createNode(data);
    struct Node* temp = head;
    for (int i = 0; i < pos - 1 && temp != NULL; i++) {
        temp = temp->next;
    }
    if (temp == NULL) {
        printf("Position out of bounds\n");
        free(newNode);
        return;
    }
    newNode->next = temp->next;
    temp->next = newNode;
}

// Delete from beginning - O(1)
void deleteFromBeginning() {
    if (head == NULL) {
        printf("List is empty\n");
        return;
    }
    struct Node* temp = head;
    head = head->next;
    free(temp);
}

// Delete from end - O(n)
void deleteFromEnd() {
    if (head == NULL) {
        printf("List is empty\n");
        return;
    }
    if (head->next == NULL) {
        free(head);
        head = NULL;
        return;
    }
    struct Node* temp = head;
    while (temp->next->next != NULL) {
        temp = temp->next;
    }
    free(temp->next);
    temp->next = NULL;
}

// Delete by value - O(n)
void deleteByValue(int key) {
    if (head == NULL) return;

    if (head->data == key) {
        struct Node* temp = head;
        head = head->next;
        free(temp);
        return;
    }

    struct Node* temp = head;
    while (temp->next != NULL && temp->next->data != key) {
        temp = temp->next;
    }

    if (temp->next == NULL) {
        printf("Element not found\n");
        return;
    }

    struct Node* toDelete = temp->next;
    temp->next = temp->next->next;
    free(toDelete);
}

// Search - O(n)
int search(int key) {
    struct Node* temp = head;
    int pos = 0;
    while (temp != NULL) {
        if (temp->data == key) return pos;
        temp = temp->next;
        pos++;
    }
    return -1;
}

// Reverse list - O(n)
void reverse() {
    struct Node *prev = NULL, *current = head, *next = NULL;
    while (current != NULL) {
        next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    head = prev;
}

// Display - O(n)
void display() {
    struct Node* temp = head;
    printf("List: ");
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}

// Count nodes - O(n)
int countNodes() {
    int count = 0;
    struct Node* temp = head;
    while (temp != NULL) {
        count++;
        temp = temp->next;
    }
    return count;
}
```

## Doubly Linked List Implementation

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* prev;
    struct Node* next;
};

struct Node* head = NULL;
struct Node* tail = NULL;

// Create new node
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->prev = NULL;
    newNode->next = NULL;
    return newNode;
}

// Insert at beginning - O(1)
void insertAtBeginning(int data) {
    struct Node* newNode = createNode(data);
    if (head == NULL) {
        head = tail = newNode;
        return;
    }
    newNode->next = head;
    head->prev = newNode;
    head = newNode;
}

// Insert at end - O(1) with tail pointer
void insertAtEnd(int data) {
    struct Node* newNode = createNode(data);
    if (head == NULL) {
        head = tail = newNode;
        return;
    }
    tail->next = newNode;
    newNode->prev = tail;
    tail = newNode;
}

// Delete from beginning - O(1)
void deleteFromBeginning() {
    if (head == NULL) return;

    struct Node* temp = head;
    if (head == tail) {
        head = tail = NULL;
    } else {
        head = head->next;
        head->prev = NULL;
    }
    free(temp);
}

// Delete from end - O(1) with tail pointer
void deleteFromEnd() {
    if (head == NULL) return;

    struct Node* temp = tail;
    if (head == tail) {
        head = tail = NULL;
    } else {
        tail = tail->prev;
        tail->next = NULL;
    }
    free(temp);
}

// Display forward
void displayForward() {
    struct Node* temp = head;
    printf("Forward: ");
    while (temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}

// Display backward
void displayBackward() {
    struct Node* temp = tail;
    printf("Backward: ");
    while (temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->prev;
    }
    printf("NULL\n");
}
```

## Circular Linked List Implementation

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

// Insert at end
void insertAtEnd(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;

    if (head == NULL) {
        head = newNode;
        newNode->next = head;  // Point to itself
        return;
    }

    struct Node* temp = head;
    while (temp->next != head) {
        temp = temp->next;
    }
    temp->next = newNode;
    newNode->next = head;
}

// Display
void display() {
    if (head == NULL) {
        printf("List is empty\n");
        return;
    }

    struct Node* temp = head;
    printf("List: ");
    do {
        printf("%d -> ", temp->data);
        temp = temp->next;
    } while (temp != head);
    printf("(back to head)\n");
}

// Delete node
void deleteNode(int key) {
    if (head == NULL) return;

    struct Node *current = head, *prev = NULL;

    // Find the node
    while (current->data != key) {
        if (current->next == head) {
            printf("Not found\n");
            return;
        }
        prev = current;
        current = current->next;
    }

    // If only one node
    if (current == head && current->next == head) {
        head = NULL;
        free(current);
        return;
    }

    // If head node
    if (current == head) {
        prev = head;
        while (prev->next != head) {
            prev = prev->next;
        }
        head = head->next;
        prev->next = head;
        free(current);
        return;
    }

    // Middle or last node
    prev->next = current->next;
    free(current);
}
```

## Python Implementation

```python
# Singly Linked List
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class SinglyLinkedList:
    def __init__(self):
        self.head = None

    def insert_at_beginning(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node

    def insert_at_end(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        current = self.head
        while current.next:
            current = current.next
        current.next = new_node

    def delete_by_value(self, key):
        if not self.head:
            return
        if self.head.data == key:
            self.head = self.head.next
            return
        current = self.head
        while current.next and current.next.data != key:
            current = current.next
        if current.next:
            current.next = current.next.next

    def search(self, key):
        current = self.head
        pos = 0
        while current:
            if current.data == key:
                return pos
            current = current.next
            pos += 1
        return -1

    def reverse(self):
        prev = None
        current = self.head
        while current:
            next_node = current.next
            current.next = prev
            prev = current
            current = next_node
        self.head = prev

    def display(self):
        elements = []
        current = self.head
        while current:
            elements.append(str(current.data))
            current = current.next
        print(" -> ".join(elements) + " -> NULL")

# Doubly Linked List
class DNode:
    def __init__(self, data):
        self.data = data
        self.prev = None
        self.next = None

class DoublyLinkedList:
    def __init__(self):
        self.head = None
        self.tail = None

    def insert_at_end(self, data):
        new_node = DNode(data)
        if not self.head:
            self.head = self.tail = new_node
            return
        self.tail.next = new_node
        new_node.prev = self.tail
        self.tail = new_node

    def display_forward(self):
        current = self.head
        while current:
            print(current.data, end=" <-> ")
            current = current.next
        print("NULL")

    def display_backward(self):
        current = self.tail
        while current:
            print(current.data, end=" <-> ")
            current = current.prev
        print("NULL")
```

## Step-by-Step Trace: Reversing a Linked List

```
Initial List: 10 -> 20 -> 30 -> NULL
              head

Step 1: prev = NULL, current = 10, next = 20
        - current->next = prev (10->next = NULL)
        - prev = current (prev = 10)
        - current = next (current = 20)

        NULL <- 10    20 -> 30 -> NULL
                prev  current

Step 2: prev = 10, current = 20, next = 30
        - current->next = prev (20->next = 10)
        - prev = current (prev = 20)
        - current = next (current = 30)

        NULL <- 10 <- 20    30 -> NULL
                      prev  current

Step 3: prev = 20, current = 30, next = NULL
        - current->next = prev (30->next = 20)
        - prev = current (prev = 30)
        - current = next (current = NULL)

        NULL <- 10 <- 20 <- 30
                           prev  current = NULL

Step 4: head = prev (head = 30)

Final List: 30 -> 20 -> 10 -> NULL
            head
```

## Common Operations Complexity

| Operation | Singly LL | Doubly LL | Circular LL |
|-----------|-----------|-----------|-------------|
| Insert at beginning | O(1) | O(1) | O(1) |
| Insert at end | O(n) | O(1)* | O(n) |
| Delete from beginning | O(1) | O(1) | O(1) |
| Delete from end | O(n) | O(1)* | O(n) |
| Search | O(n) | O(n) | O(n) |
| Access by index | O(n) | O(n) | O(n) |
| Reverse | O(n) | O(n) | O(n) |

*With tail pointer

## Array vs Linked List

| Feature | Array | Linked List |
|---------|-------|-------------|
| Memory | Contiguous | Non-contiguous |
| Size | Fixed | Dynamic |
| Access | O(1) random | O(n) sequential |
| Insert/Delete at beginning | O(n) | O(1) |
| Insert/Delete at end | O(1) amortized | O(n) or O(1)* |
| Memory overhead | None | Extra for pointers |
| Cache performance | Good | Poor |

## Applications of Linked Lists

1. **Implementation of Stacks and Queues**
2. **Memory Management** - Free list in OS
3. **Symbol Tables in Compilers**
4. **Undo Functionality** - Browser history, text editors
5. **Polynomial Representation**
6. **Adjacency List for Graphs**
7. **Music/Video Playlists**

## Polynomial Representation

```
P(x) = 5x^4 + 3x^2 + 2x + 1

Linked List Representation:
+------+---+---+    +------+---+---+    +------+---+---+    +------+---+------+
| coef=5|exp=4|next|--->| coef=3|exp=2|next|--->| coef=2|exp=1|next|--->| coef=1|exp=0| NULL |
+------+---+---+    +------+---+---+    +------+---+---+    +------+---+------+
```

## Detecting Loop in Linked List (Floyd's Algorithm)

```c
// Floyd's Cycle Detection Algorithm
int detectLoop(struct Node* head) {
    struct Node *slow = head, *fast = head;

    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;          // Move by 1
        fast = fast->next->next;    // Move by 2

        if (slow == fast) {
            return 1;  // Loop detected
        }
    }
    return 0;  // No loop
}

// Finding start of loop
struct Node* findLoopStart(struct Node* head) {
    struct Node *slow = head, *fast = head;

    // Detect loop
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) break;
    }

    if (!fast || !fast->next) return NULL;  // No loop

    // Find start of loop
    slow = head;
    while (slow != fast) {
        slow = slow->next;
        fast = fast->next;
    }
    return slow;
}
```

## Important Points

> **Advantage of Doubly LL**: Traversal in both directions; O(1) deletion when node pointer is given

> **Advantage of Circular LL**: Can traverse entire list from any node; useful for round-robin scheduling

> **Header Node**: Sometimes a dummy first node is used to simplify operations

> **Sentinel Node**: Similar to header; helps avoid NULL checks

## Previous Year Questions

> **UGC-NET June 2023**: Time complexity to delete a node from a doubly linked list when pointer to that node is given is:
>
> **Solution**: **O(1)** - Direct access to both neighbors via prev and next pointers

> **UGC-NET Dec 2022**: Which linked list requires more memory per node?
>
> **Solution**: **Doubly linked list** - Requires extra pointer for prev

> **UGC-NET June 2022**: In a singly linked list with n nodes, what is the time complexity to insert a node at the end?
>
> **Solution**: **O(n)** - Need to traverse to find the last node (O(1) if tail pointer is maintained)

> **UGC-NET Dec 2021**: Floyd's cycle detection algorithm uses how many pointers?
>
> **Solution**: **Two pointers** - slow (moves by 1) and fast (moves by 2)

---

*Add your own notes below:*
