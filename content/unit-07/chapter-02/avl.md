---
title: AVL Trees
lastUpdated: 2024-01-15
---

# AVL Trees

## Definition

An **AVL tree** (named after inventors Adelson-Velsky and Landis) is a self-balancing Binary Search Tree where the **balance factor** of every node is -1, 0, or +1.

```
Balance Factor = Height(Left Subtree) - Height(Right Subtree)

Valid AVL Tree:           Invalid AVL Tree:
      30 (BF=0)                 30 (BF=2)
     /  \                       /
   20    40                   20
  (0)   (0)                  /
                            10

BF must be in {-1, 0, +1}
```

## Balance Factor Calculation

```
        50 (BF = 1)
       /  \
     30    70 (BF = 0)
    / \      \
   20  40    80
  (0) (0)   (0)

Height of left subtree of 50 = 2
Height of right subtree of 50 = 1
BF(50) = 2 - 1 = 1 (Valid)

Height of left subtree of 70 = -1 (empty)
Height of right subtree of 70 = 0
BF(70) = -1 - 0 = -1 (Valid)
```

## AVL Rotations

When balance factor becomes invalid after insertion/deletion, we perform **rotations** to rebalance.

### 1. Left-Left (LL) Case - Right Rotation

Imbalance at node with BF = +2, and left child has BF >= 0.

```
Before (LL Case):            After Right Rotation:

        30 (BF=2)                    20 (BF=0)
       /                            /  \
     20 (BF=1)         =>         10    30
    /                            (0)   (0)
   10 (BF=0)

Rotation: Rotate RIGHT at 30
```

```c
struct Node* rightRotate(struct Node* y) {
    struct Node* x = y->left;
    struct Node* T2 = x->right;

    // Perform rotation
    x->right = y;
    y->left = T2;

    // Update heights
    y->height = 1 + max(height(y->left), height(y->right));
    x->height = 1 + max(height(x->left), height(x->right));

    return x;  // New root
}
```

### 2. Right-Right (RR) Case - Left Rotation

Imbalance at node with BF = -2, and right child has BF <= 0.

```
Before (RR Case):            After Left Rotation:

   10 (BF=-2)                     20 (BF=0)
     \                           /  \
     20 (BF=-1)      =>        10    30
       \                      (0)   (0)
       30 (BF=0)

Rotation: Rotate LEFT at 10
```

```c
struct Node* leftRotate(struct Node* x) {
    struct Node* y = x->right;
    struct Node* T2 = y->left;

    // Perform rotation
    y->left = x;
    x->right = T2;

    // Update heights
    x->height = 1 + max(height(x->left), height(x->right));
    y->height = 1 + max(height(y->left), height(y->right));

    return y;  // New root
}
```

### 3. Left-Right (LR) Case - Left then Right Rotation

Imbalance at node with BF = +2, and left child has BF < 0.

```
Before (LR Case):

       30 (BF=2)
      /
    10 (BF=-1)
      \
      20

Step 1: Left Rotate at 10     Step 2: Right Rotate at 30

       30                            20
      /                             /  \
    20              =>            10    30
   /
  10

Double Rotation: LEFT at left child, then RIGHT at root
```

### 4. Right-Left (RL) Case - Right then Left Rotation

Imbalance at node with BF = -2, and right child has BF > 0.

```
Before (RL Case):

   10 (BF=-2)
     \
     30 (BF=1)
     /
    20

Step 1: Right Rotate at 30    Step 2: Left Rotate at 10

   10                               20
     \                             /  \
     20             =>           10    30
       \
       30

Double Rotation: RIGHT at right child, then LEFT at root
```

## Rotation Summary Table

| Case | Condition | Rotation |
|------|-----------|----------|
| LL | BF(node) = +2, BF(left child) >= 0 | Right rotation |
| RR | BF(node) = -2, BF(right child) <= 0 | Left rotation |
| LR | BF(node) = +2, BF(left child) < 0 | Left-Right rotation |
| RL | BF(node) = -2, BF(right child) > 0 | Right-Left rotation |

## Complete AVL Implementation

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* left;
    struct Node* right;
    int height;
};

int height(struct Node* node) {
    if (node == NULL)
        return -1;
    return node->height;
}

int max(int a, int b) {
    return (a > b) ? a : b;
}

int getBalance(struct Node* node) {
    if (node == NULL)
        return 0;
    return height(node->left) - height(node->right);
}

struct Node* createNode(int data) {
    struct Node* node = (struct Node*)malloc(sizeof(struct Node));
    node->data = data;
    node->left = NULL;
    node->right = NULL;
    node->height = 0;
    return node;
}

struct Node* rightRotate(struct Node* y) {
    struct Node* x = y->left;
    struct Node* T2 = x->right;

    x->right = y;
    y->left = T2;

    y->height = 1 + max(height(y->left), height(y->right));
    x->height = 1 + max(height(x->left), height(x->right));

    return x;
}

struct Node* leftRotate(struct Node* x) {
    struct Node* y = x->right;
    struct Node* T2 = y->left;

    y->left = x;
    x->right = T2;

    x->height = 1 + max(height(x->left), height(x->right));
    y->height = 1 + max(height(y->left), height(y->right));

    return y;
}

struct Node* insert(struct Node* node, int data) {
    // 1. Standard BST insertion
    if (node == NULL)
        return createNode(data);

    if (data < node->data)
        node->left = insert(node->left, data);
    else if (data > node->data)
        node->right = insert(node->right, data);
    else
        return node;  // Duplicates not allowed

    // 2. Update height of ancestor node
    node->height = 1 + max(height(node->left), height(node->right));

    // 3. Get balance factor
    int balance = getBalance(node);

    // 4. Handle imbalance cases

    // LL Case
    if (balance > 1 && data < node->left->data)
        return rightRotate(node);

    // RR Case
    if (balance < -1 && data > node->right->data)
        return leftRotate(node);

    // LR Case
    if (balance > 1 && data > node->left->data) {
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }

    // RL Case
    if (balance < -1 && data < node->right->data) {
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }

    return node;  // No imbalance
}

struct Node* minValueNode(struct Node* node) {
    struct Node* current = node;
    while (current->left != NULL)
        current = current->left;
    return current;
}

struct Node* deleteNode(struct Node* root, int data) {
    // 1. Standard BST delete
    if (root == NULL)
        return root;

    if (data < root->data)
        root->left = deleteNode(root->left, data);
    else if (data > root->data)
        root->right = deleteNode(root->right, data);
    else {
        // Node with one child or no child
        if (root->left == NULL || root->right == NULL) {
            struct Node* temp = root->left ? root->left : root->right;
            if (temp == NULL) {
                temp = root;
                root = NULL;
            } else {
                *root = *temp;
            }
            free(temp);
        } else {
            // Node with two children
            struct Node* temp = minValueNode(root->right);
            root->data = temp->data;
            root->right = deleteNode(root->right, temp->data);
        }
    }

    if (root == NULL)
        return root;

    // 2. Update height
    root->height = 1 + max(height(root->left), height(root->right));

    // 3. Get balance factor
    int balance = getBalance(root);

    // 4. Handle imbalance cases

    // LL Case
    if (balance > 1 && getBalance(root->left) >= 0)
        return rightRotate(root);

    // LR Case
    if (balance > 1 && getBalance(root->left) < 0) {
        root->left = leftRotate(root->left);
        return rightRotate(root);
    }

    // RR Case
    if (balance < -1 && getBalance(root->right) <= 0)
        return leftRotate(root);

    // RL Case
    if (balance < -1 && getBalance(root->right) > 0) {
        root->right = rightRotate(root->right);
        return leftRotate(root);
    }

    return root;
}

void preorder(struct Node* root) {
    if (root != NULL) {
        printf("%d(BF=%d) ", root->data, getBalance(root));
        preorder(root->left);
        preorder(root->right);
    }
}
```

## Python Implementation

```python
class AVLNode:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None
        self.height = 0

class AVLTree:
    def height(self, node):
        if not node:
            return -1
        return node.height

    def get_balance(self, node):
        if not node:
            return 0
        return self.height(node.left) - self.height(node.right)

    def right_rotate(self, y):
        x = y.left
        T2 = x.right

        x.right = y
        y.left = T2

        y.height = 1 + max(self.height(y.left), self.height(y.right))
        x.height = 1 + max(self.height(x.left), self.height(x.right))

        return x

    def left_rotate(self, x):
        y = x.right
        T2 = y.left

        y.left = x
        x.right = T2

        x.height = 1 + max(self.height(x.left), self.height(x.right))
        y.height = 1 + max(self.height(y.left), self.height(y.right))

        return y

    def insert(self, root, data):
        # Standard BST insert
        if not root:
            return AVLNode(data)

        if data < root.data:
            root.left = self.insert(root.left, data)
        elif data > root.data:
            root.right = self.insert(root.right, data)
        else:
            return root

        # Update height
        root.height = 1 + max(self.height(root.left), self.height(root.right))

        # Get balance factor
        balance = self.get_balance(root)

        # LL Case
        if balance > 1 and data < root.left.data:
            return self.right_rotate(root)

        # RR Case
        if balance < -1 and data > root.right.data:
            return self.left_rotate(root)

        # LR Case
        if balance > 1 and data > root.left.data:
            root.left = self.left_rotate(root.left)
            return self.right_rotate(root)

        # RL Case
        if balance < -1 and data < root.right.data:
            root.right = self.right_rotate(root.right)
            return self.left_rotate(root)

        return root

    def inorder(self, root):
        if root:
            self.inorder(root.left)
            print(f"{root.data}(h={root.height})", end=" ")
            self.inorder(root.right)

# Usage
avl = AVLTree()
root = None
for val in [10, 20, 30, 40, 50, 25]:
    root = avl.insert(root, val)

avl.inorder(root)  # 10 20 25 30 40 50
```

## Step-by-Step AVL Insertion

```
Insert sequence: 10, 20, 30, 40, 50, 25

Step 1: Insert 10
    10 (h=0, BF=0)

Step 2: Insert 20
    10 (h=1, BF=-1)
      \
      20 (h=0)

Step 3: Insert 30 -> RR Imbalance at 10!
Before:                 After Left Rotation:
    10 (BF=-2)                20 (BF=0)
      \                      /  \
      20 (BF=-1)           10    30
        \
        30

Step 4: Insert 40
        20 (BF=-1)
       /  \
     10    30 (BF=-1)
             \
             40

Step 5: Insert 50 -> RR Imbalance at 30!
Before:                 After Left Rotation at 30:
        20                      20
       /  \                    /  \
     10    30 (BF=-2)        10    40 (BF=0)
             \                    /  \
             40 (BF=-1)         30    50
               \
               50

Step 6: Insert 25 -> RL Imbalance at 40!
Before:                     After RL Rotation:
        20                         30
       /  \                      /    \
     10    40 (BF=1)           20      40
          /  \                /  \       \
        30    50            10    25      50
        /
       25

Final Tree:
           30
         /    \
       20      40
      /  \       \
    10    25      50
```

## Complexity Analysis

| Operation | Time Complexity | Space Complexity |
|-----------|-----------------|------------------|
| Search | O(log n) | O(1) iterative, O(log n) recursive |
| Insert | O(log n) | O(log n) |
| Delete | O(log n) | O(log n) |
| Rotation | O(1) | O(1) |

**Height of AVL tree with n nodes:** h = O(log n)
- Minimum nodes for height h: N(h) = N(h-1) + N(h-2) + 1 (Fibonacci-like)
- N(0) = 1, N(1) = 2, N(2) = 4, N(3) = 7, ...

## AVL vs BST vs Red-Black Tree

| Feature | BST | AVL | Red-Black |
|---------|-----|-----|-----------|
| Balance | None | Strict | Relaxed |
| Height | O(n) worst | O(log n) | O(log n) |
| Rotations (insert) | 0 | O(log n) | O(1) |
| Rotations (delete) | 0 | O(log n) | O(1) |
| Search | Faster when balanced | Faster | Slightly slower |
| Insert/Delete | Faster | Slower | Faster |

## Applications

1. **Database Systems** - Fast lookups required
2. **In-memory Databases**
3. **Applications requiring many lookups, few insertions/deletions**
4. **Symbol Tables** in compilers
5. **File System Organization**

## Important Points

> **AVL trees are height-balanced BSTs**

> **Balance Factor must be -1, 0, or +1 for every node**

> **Maximum rotations for insert: 2 (single or double)**

> **Maximum rotations for delete: O(log n)**

> **AVL provides stricter balance than Red-Black trees**

## Previous Year Questions

> **UGC-NET June 2023**: What is the maximum number of rotations required during insertion in an AVL tree?
>
> **Solution**: **2** (for double rotation in LR or RL case)

> **UGC-NET Dec 2022**: In an AVL tree, what is the range of valid balance factors?
>
> **Solution**: **{-1, 0, +1}**

> **UGC-NET June 2022**: Insert 50, 25, 75, 10, 30 in an AVL tree. Which rotation is needed?
>
> **Solution**: After inserting 10, node 50 has BF = 2, and its left child 25 has BF = 1. This is **LL case**, requiring **Right Rotation**

> **UGC-NET Dec 2021**: Time complexity to search in an AVL tree with n nodes is:
>
> **Solution**: **O(log n)** - guaranteed due to height balance

---

*Add your own notes below:*
