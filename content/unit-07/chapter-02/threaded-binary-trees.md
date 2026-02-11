---
title: Threaded Binary Trees
lastUpdated: 2024-01-15
---

# Threaded Binary Trees

## Definition

A **Threaded Binary Tree** is a variant of a binary tree where NULL pointers are replaced by special links called **threads**. These threads point to the inorder predecessor or successor of the node, enabling efficient traversal without using a stack or recursion.

```
Regular Binary Tree:              Threaded Binary Tree:
        20                              20
       /  \                            /  \
     10    30                        10    30
    /  \     \                      /  \     \
   5   15     35                   5   15     35
  / \  / \    / \                 /|\  /|\    /|\
 N  N N  N   N   N               | |  | |    | |
                                 Threads point to
                                 inorder predecessor/successor
```

## Types of Threaded Binary Trees

### 1. One-Way Threaded Binary Tree (Right Threaded)

Only the **right NULL pointers** are replaced with threads pointing to the **inorder successor**.

```
         20
        /  \
      10    30
     /  \     \
    5   15     35

Inorder: 5, 10, 15, 20, 30, 35

Right Threaded:
- 5's right thread -> 10 (inorder successor)
- 15's right thread -> 20 (inorder successor)
- 35's right thread -> NULL (no successor)

Node 5:  left=NULL, right-thread->10
Node 15: left=NULL, right-thread->20
Node 35: left=NULL, right=NULL (last node)
```

### 2. Two-Way Threaded Binary Tree (Fully Threaded)

Both **left and right NULL pointers** are replaced:
- Left thread points to **inorder predecessor**
- Right thread points to **inorder successor**

```
Inorder: 5, 10, 15, 20, 30, 35

Two-Way Threaded:
Node 5:  left-thread->NULL, right-thread->10
Node 10: left=5, right=15 (normal pointers)
Node 15: left-thread->10, right-thread->20
Node 20: left=10, right=30 (normal pointers)
Node 30: left-thread->20, right=35
Node 35: left-thread->30, right-thread->NULL
```

## Node Structure

```c
struct ThreadedNode {
    int data;
    struct ThreadedNode* left;
    struct ThreadedNode* right;
    int leftThread;   // 1 if left is a thread, 0 if child
    int rightThread;  // 1 if right is a thread, 0 if child
};

// Alternative using enum
typedef enum { THREAD, CHILD } PointerType;

struct ThreadedNode {
    int data;
    struct ThreadedNode* left;
    struct ThreadedNode* right;
    PointerType leftType;
    PointerType rightType;
};
```

## Inorder Traversal in Right-Threaded Tree

```c
// Find leftmost node in subtree
struct ThreadedNode* leftmost(struct ThreadedNode* node) {
    if (node == NULL) return NULL;

    while (node->leftThread == 0 && node->left != NULL)
        node = node->left;

    return node;
}

// Inorder traversal without recursion or stack
void inorderTraversal(struct ThreadedNode* root) {
    struct ThreadedNode* current = leftmost(root);

    while (current != NULL) {
        printf("%d ", current->data);

        // If right is a thread, follow it
        if (current->rightThread == 1) {
            current = current->right;
        } else {
            // Go to leftmost node in right subtree
            current = leftmost(current->right);
        }
    }
}
```

## Finding Inorder Successor

```c
struct ThreadedNode* inorderSuccessor(struct ThreadedNode* node) {
    // If right is a thread, it points to successor
    if (node->rightThread == 1)
        return node->right;

    // Otherwise, find leftmost node in right subtree
    return leftmost(node->right);
}

// Example:
// For node 5: successor = 10 (thread)
// For node 10: successor = 15 (leftmost of right subtree)
// For node 15: successor = 20 (thread)
```

## Finding Inorder Predecessor (Two-Way Threaded)

```c
struct ThreadedNode* rightmost(struct ThreadedNode* node) {
    if (node == NULL) return NULL;

    while (node->rightThread == 0 && node->right != NULL)
        node = node->right;

    return node;
}

struct ThreadedNode* inorderPredecessor(struct ThreadedNode* node) {
    // If left is a thread, it points to predecessor
    if (node->leftThread == 1)
        return node->left;

    // Otherwise, find rightmost node in left subtree
    return rightmost(node->left);
}
```

## Insertion in Right-Threaded Binary Tree

```c
struct ThreadedNode* createNode(int data) {
    struct ThreadedNode* node =
        (struct ThreadedNode*)malloc(sizeof(struct ThreadedNode));
    node->data = data;
    node->left = NULL;
    node->right = NULL;
    node->leftThread = 1;
    node->rightThread = 1;
    return node;
}

struct ThreadedNode* insert(struct ThreadedNode* root, int data) {
    struct ThreadedNode* newNode = createNode(data);

    if (root == NULL)
        return newNode;

    struct ThreadedNode* parent = NULL;
    struct ThreadedNode* current = root;

    // Find insertion position
    while (current != NULL) {
        parent = current;

        if (data < current->data) {
            if (current->leftThread == 0)
                current = current->left;
            else
                break;
        } else if (data > current->data) {
            if (current->rightThread == 0)
                current = current->right;
            else
                break;
        } else {
            return root;  // Duplicate not allowed
        }
    }

    // Insert new node
    if (data < parent->data) {
        // Insert as left child
        newNode->left = parent->left;    // Thread to predecessor
        newNode->right = parent;          // Thread to parent (successor)
        parent->leftThread = 0;           // Left is now a child
        parent->left = newNode;
    } else {
        // Insert as right child
        newNode->right = parent->right;   // Thread to successor
        newNode->left = parent;           // Thread to parent (predecessor)
        newNode->leftThread = 1;
        parent->rightThread = 0;          // Right is now a child
        parent->right = newNode;
    }

    return root;
}
```

## Python Implementation

```python
class ThreadedNode:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None
        self.left_thread = True   # True if thread, False if child
        self.right_thread = True  # True if thread, False if child

class ThreadedBinaryTree:
    def __init__(self):
        # Dummy header node for easier implementation
        self.header = ThreadedNode(float('inf'))
        self.header.left = self.header
        self.header.right = self.header
        self.header.left_thread = True

    def leftmost(self, node):
        """Find leftmost node in subtree"""
        if node == self.header:
            return self.header

        while not node.left_thread:
            node = node.left

        return node

    def inorder_successor(self, node):
        """Find inorder successor of node"""
        if node.right_thread:
            return node.right

        return self.leftmost(node.right)

    def inorder_traversal(self):
        """Non-recursive inorder traversal"""
        result = []
        current = self.leftmost(self.header.left)

        while current != self.header:
            result.append(current.data)
            current = self.inorder_successor(current)

        return result

    def insert(self, data):
        """Insert a new node"""
        new_node = ThreadedNode(data)

        # Empty tree
        if self.header.left_thread:
            new_node.left = self.header
            new_node.right = self.header
            self.header.left = new_node
            self.header.left_thread = False
            return

        # Find insertion point
        current = self.header.left
        parent = None

        while True:
            parent = current

            if data < current.data:
                if current.left_thread:
                    break
                current = current.left
            elif data > current.data:
                if current.right_thread:
                    break
                current = current.right
            else:
                return  # Duplicate

        # Insert node
        if data < parent.data:
            new_node.left = parent.left
            new_node.right = parent
            parent.left = new_node
            parent.left_thread = False
        else:
            new_node.right = parent.right
            new_node.left = parent
            new_node.left_thread = True
            parent.right = new_node
            parent.right_thread = False

# Usage
tbt = ThreadedBinaryTree()
for val in [20, 10, 30, 5, 15, 35]:
    tbt.insert(val)

print(tbt.inorder_traversal())  # [5, 10, 15, 20, 30, 35]
```

## Visual Representation

```
Creating a Right-Threaded Tree for: 20, 10, 30, 5, 15

Step 1: Insert 20
    [20]

Step 2: Insert 10
       20
      /
    10 -.
        |  (thread to 20)
        '->

Step 3: Insert 30
       20
      /  \
    10-.  30
       |
       '-> (thread to 20)

Step 4: Insert 5
         20
        /  \
      10    30
     /  \-.
    5-.   |
      |   '-> (15's thread to 20)
      '-> (5's thread to 10)

Step 5: Insert 15
         20
        /  \
      10    30
     /  \
    5-.  15-.
      |    |
      '->10 '->20 (threads)

Final Structure with Threads (shown as dashed lines):
           20
          /  \
        10    30---> NULL
       /  \
      5    15
      |    |
      +--->10  (thread)
           |
           +--->20 (thread)
```

## Complexity Analysis

| Operation | Regular BST | Threaded BST |
|-----------|-------------|--------------|
| Inorder Traversal | O(n) with stack | O(n) without stack |
| Space for Traversal | O(h) stack | O(1) |
| Find Successor | O(h) | O(1) average |
| Find Predecessor | O(h) | O(1) average |
| Insertion | O(h) | O(h) |
| Deletion | O(h) | O(h) - more complex |

**Note:** h = height of tree, O(log n) for balanced, O(n) worst case

## Advantages

1. **No Stack Required**: Inorder traversal without recursion or explicit stack
2. **O(1) Successor/Predecessor**: Direct access via threads
3. **Efficient Traversal**: Faster than recursive traversal
4. **Memory Utilization**: NULL pointers (wasted space) are utilized

## Disadvantages

1. **Complex Implementation**: Insertion and deletion are more complex
2. **Extra Storage**: Need flags to distinguish threads from children
3. **Overhead**: Additional bookkeeping during modifications

## Applications

1. **Efficient Tree Traversal**: When frequent traversals are needed
2. **Finding Successors/Predecessors**: In database indexing
3. **In-memory Databases**: Where traversal speed is critical
4. **Expression Trees**: For evaluation without recursion

## Important Points

> **Threads utilize NULL pointers to store useful information**

> **Right thread points to inorder successor**

> **Left thread points to inorder predecessor**

> **One-way threading uses only right threads**

> **Two-way threading uses both left and right threads**

> **Inorder traversal becomes O(n) time with O(1) extra space**

## Comparison: Threaded vs Regular Binary Tree

| Feature | Regular Binary Tree | Threaded Binary Tree |
|---------|--------------------|--------------------|
| NULL pointers | Wasted | Used as threads |
| Inorder traversal | Stack/Recursion | No stack needed |
| Space complexity | O(h) for traversal | O(1) for traversal |
| Implementation | Simple | Complex |
| Finding successor | O(h) | O(1) amortized |
| Modification | Simple | Complex (update threads) |

## Previous Year Questions

> **UGC-NET June 2023**: In a threaded binary tree, a NULL pointer is replaced by?
>
> **Solution**: A thread pointing to the **inorder predecessor or successor** of the node.

> **UGC-NET Dec 2022**: What is the advantage of a threaded binary tree over a regular binary tree?
>
> **Solution**: **Efficient traversal without stack or recursion**, utilizing otherwise wasted NULL pointers.

> **UGC-NET June 2022**: In a right-threaded binary tree, the right pointer of a node contains?
>
> **Solution**: Either a **pointer to the right child** or a **thread to the inorder successor**.

> **UGC-NET Dec 2021**: The space complexity for inorder traversal of a threaded binary tree is?
>
> **Solution**: **O(1)** - no stack or recursion needed.

---

*Add your own notes below:*
