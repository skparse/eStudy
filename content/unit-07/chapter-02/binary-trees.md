---
title: Binary Trees
lastUpdated: 2024-01-15
---

# Binary Trees

## Definition

A **binary tree** is a hierarchical data structure in which each node has at most two children, referred to as the **left child** and the **right child**.

```
Binary Tree Structure:

                    +---+
                    | A |        <- Root (Level 0)
                    +---+
                   /     \
                +---+   +---+
                | B |   | C |    <- Level 1
                +---+   +---+
               /   \       \
            +---+ +---+   +---+
            | D | | E |   | F |  <- Level 2
            +---+ +---+   +---+
                  /
               +---+
               | G |             <- Level 3
               +---+
```

## Terminology

| Term | Definition |
|------|------------|
| **Root** | Topmost node (no parent) |
| **Parent** | Node with children |
| **Child** | Node connected to parent |
| **Leaf** | Node with no children |
| **Internal Node** | Node with at least one child |
| **Sibling** | Nodes with same parent |
| **Ancestor** | All nodes on path from root to node |
| **Descendant** | All nodes in subtree rooted at node |
| **Depth** | Distance from root to node |
| **Height** | Maximum depth of any node |
| **Level** | Set of nodes at same depth |

## Properties of Binary Trees

```
For a binary tree with n nodes and height h:

1. Maximum nodes at level i = 2^i

   Level 0:    1 node    (2^0)
   Level 1:    2 nodes   (2^1)
   Level 2:    4 nodes   (2^2)
   Level 3:    8 nodes   (2^3)

2. Maximum total nodes = 2^(h+1) - 1

3. Minimum height = floor(log2(n))

4. With n nodes:
   - Maximum height = n - 1 (skewed tree)
   - Minimum height = floor(log2(n))

5. Number of leaf nodes (L) and internal nodes (I):
   L = I + 1 (for full binary tree)
```

## Types of Binary Trees

### 1. Full Binary Tree (Proper/Strictly Binary Tree)

Every node has 0 or 2 children.

```
Full Binary Tree:

        +---+
        | A |
        +---+
       /     \
    +---+   +---+
    | B |   | C |
    +---+   +---+
   /   \
+---+ +---+
| D | | E |
+---+ +---+
```

### 2. Complete Binary Tree

All levels completely filled except possibly the last, which is filled from left to right.

```
Complete Binary Tree:

        +---+
        | A |
        +---+
       /     \
    +---+   +---+
    | B |   | C |
    +---+   +---+
   /   \   /
+---+ +---+---+
| D | | E | F |
+---+ +---+---+

Last level filled from left
```

### 3. Perfect Binary Tree

All internal nodes have 2 children and all leaves at same level.

```
Perfect Binary Tree:

        +---+
        | A |
        +---+
       /     \
    +---+   +---+
    | B |   | C |
    +---+   +---+
   /   \   /   \
+---+ +---+---+ +---+
| D | | E | F | | G |
+---+ +---+---+ +---+

Nodes = 2^(h+1) - 1 = 2^3 - 1 = 7
```

### 4. Skewed Binary Tree

All nodes have only one child (either left or right).

```
Left Skewed:      Right Skewed:

    +---+            +---+
    | A |            | A |
    +---+            +---+
   /                     \
+---+                   +---+
| B |                   | B |
+---+                   +---+
   /                        \
+---+                      +---+
| C |                      | C |
+---+                      +---+
```

### 5. Balanced Binary Tree

Height difference between left and right subtrees of any node is at most 1.

## Node Structure

```c
struct Node {
    int data;
    struct Node* left;
    struct Node* right;
};

struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->left = NULL;
    newNode->right = NULL;
    return newNode;
}
```

## Tree Traversals

### 1. Inorder Traversal (Left, Root, Right)

```
Tree:
        A
       / \
      B   C
     / \
    D   E

Inorder: D -> B -> E -> A -> C

For BST, inorder gives sorted order!
```

```c
void inorder(struct Node* root) {
    if (root != NULL) {
        inorder(root->left);
        printf("%d ", root->data);
        inorder(root->right);
    }
}
```

### 2. Preorder Traversal (Root, Left, Right)

```
Tree:
        A
       / \
      B   C
     / \
    D   E

Preorder: A -> B -> D -> E -> C

Used to create a copy of tree
```

```c
void preorder(struct Node* root) {
    if (root != NULL) {
        printf("%d ", root->data);
        preorder(root->left);
        preorder(root->right);
    }
}
```

### 3. Postorder Traversal (Left, Right, Root)

```
Tree:
        A
       / \
      B   C
     / \
    D   E

Postorder: D -> E -> B -> C -> A

Used to delete tree (children before parent)
```

```c
void postorder(struct Node* root) {
    if (root != NULL) {
        postorder(root->left);
        postorder(root->right);
        printf("%d ", root->data);
    }
}
```

### 4. Level Order Traversal (BFS)

```
Tree:
        A
       / \
      B   C
     / \
    D   E

Level Order: A -> B -> C -> D -> E

Uses Queue
```

```c
void levelOrder(struct Node* root) {
    if (root == NULL) return;

    struct Node* queue[100];
    int front = 0, rear = 0;

    queue[rear++] = root;

    while (front < rear) {
        struct Node* current = queue[front++];
        printf("%d ", current->data);

        if (current->left)
            queue[rear++] = current->left;
        if (current->right)
            queue[rear++] = current->right;
    }
}
```

## Step-by-Step Traversal Trace

```
Tree:
           1
          / \
         2   3
        / \   \
       4   5   6

INORDER (Left, Root, Right):
- Go left from 1 -> 2
- Go left from 2 -> 4
- No left child, visit 4
- Back to 2, visit 2
- Go right to 5, visit 5
- Back to 1, visit 1
- Go right to 3
- No left child, visit 3
- Go right to 6, visit 6
Result: 4 2 5 1 3 6

PREORDER (Root, Left, Right):
- Visit 1
- Go left, visit 2
- Go left, visit 4
- Back, go right, visit 5
- Back to 1, go right, visit 3
- Go right, visit 6
Result: 1 2 4 5 3 6

POSTORDER (Left, Right, Root):
- Go to leftmost: 4
- Visit 4
- Go to sibling: 5
- Visit 5
- Visit parent: 2
- Go to 3's subtree: 6
- Visit 6
- Visit 3
- Visit 1
Result: 4 5 2 6 3 1
```

## Python Implementation

```python
class Node:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None

class BinaryTree:
    def __init__(self):
        self.root = None

    def inorder(self, node):
        if node:
            self.inorder(node.left)
            print(node.data, end=" ")
            self.inorder(node.right)

    def preorder(self, node):
        if node:
            print(node.data, end=" ")
            self.preorder(node.left)
            self.preorder(node.right)

    def postorder(self, node):
        if node:
            self.postorder(node.left)
            self.postorder(node.right)
            print(node.data, end=" ")

    def level_order(self):
        if not self.root:
            return
        queue = [self.root]
        while queue:
            node = queue.pop(0)
            print(node.data, end=" ")
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

    def height(self, node):
        if not node:
            return -1
        return 1 + max(self.height(node.left), self.height(node.right))

    def count_nodes(self, node):
        if not node:
            return 0
        return 1 + self.count_nodes(node.left) + self.count_nodes(node.right)

    def count_leaves(self, node):
        if not node:
            return 0
        if not node.left and not node.right:
            return 1
        return self.count_leaves(node.left) + self.count_leaves(node.right)

# Usage
tree = BinaryTree()
tree.root = Node(1)
tree.root.left = Node(2)
tree.root.right = Node(3)
tree.root.left.left = Node(4)
tree.root.left.right = Node(5)

print("Inorder:", end=" ")
tree.inorder(tree.root)  # 4 2 5 1 3
```

## Common Operations

### Height of Tree

```c
int height(struct Node* root) {
    if (root == NULL)
        return -1;  // or 0, depending on convention
    int leftHeight = height(root->left);
    int rightHeight = height(root->right);
    return 1 + (leftHeight > rightHeight ? leftHeight : rightHeight);
}
```

### Count Nodes

```c
int countNodes(struct Node* root) {
    if (root == NULL)
        return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}
```

### Count Leaf Nodes

```c
int countLeaves(struct Node* root) {
    if (root == NULL)
        return 0;
    if (root->left == NULL && root->right == NULL)
        return 1;
    return countLeaves(root->left) + countLeaves(root->right);
}
```

### Mirror Tree

```c
void mirror(struct Node* root) {
    if (root == NULL)
        return;

    // Swap children
    struct Node* temp = root->left;
    root->left = root->right;
    root->right = temp;

    // Recursively mirror subtrees
    mirror(root->left);
    mirror(root->right);
}
```

## Binary Tree Representation

### Array Representation

```
For node at index i:
- Left child: 2*i + 1
- Right child: 2*i + 2
- Parent: (i-1)/2

Tree:
        A(0)
       /    \
     B(1)   C(2)
    /   \     \
  D(3) E(4)  F(5)

Array: [A, B, C, D, E, _, F]
Index:  0  1  2  3  4  5  6
```

### Linked Representation

```
struct Node {
    int data;
    struct Node* left;
    struct Node* right;
};
```

## Construct Tree from Traversals

### From Inorder and Preorder

```
Inorder:  D B E A F C
Preorder: A B D E C F

Step 1: First element of preorder (A) is root

Step 2: Find A in inorder
        Left subtree: D B E
        Right subtree: F C

Step 3: Recursively build subtrees

Result:
        A
       / \
      B   C
     / \ /
    D  E F
```

```c
int search(int arr[], int start, int end, int value) {
    for (int i = start; i <= end; i++)
        if (arr[i] == value)
            return i;
    return -1;
}

struct Node* buildTree(int inorder[], int preorder[], int inStart, int inEnd, int* preIndex) {
    if (inStart > inEnd)
        return NULL;

    struct Node* node = createNode(preorder[*preIndex]);
    (*preIndex)++;

    if (inStart == inEnd)
        return node;

    int inIndex = search(inorder, inStart, inEnd, node->data);

    node->left = buildTree(inorder, preorder, inStart, inIndex - 1, preIndex);
    node->right = buildTree(inorder, preorder, inIndex + 1, inEnd, preIndex);

    return node;
}
```

## Complexity Analysis

| Operation | Time Complexity | Space Complexity |
|-----------|-----------------|------------------|
| Traversal (all) | O(n) | O(h) recursive stack |
| Search | O(n) | O(h) |
| Insert | O(n) | O(h) |
| Height | O(n) | O(h) |
| Level Order | O(n) | O(w) where w = max width |

## Important Formulas

| Property | Formula |
|----------|---------|
| Max nodes at level i | 2^i |
| Max nodes in tree of height h | 2^(h+1) - 1 |
| Min nodes in tree of height h | h + 1 |
| Min height with n nodes | floor(log2(n)) |
| Max height with n nodes | n - 1 |
| Leaf nodes in full binary tree | (n + 1) / 2 |
| Internal nodes in full binary tree | (n - 1) / 2 |

## Previous Year Questions

> **UGC-NET June 2023**: The number of edges in a tree with n nodes is:
>
> **Solution**: **n - 1**

> **UGC-NET Dec 2022**: A full binary tree with n internal nodes has how many leaf nodes?
>
> **Solution**: **n + 1** (Leaf nodes = Internal nodes + 1)

> **UGC-NET June 2022**: Which traversal of a binary search tree gives elements in sorted order?
>
> **Solution**: **Inorder traversal**

> **UGC-NET Dec 2021**: A complete binary tree with 10 nodes has how many leaf nodes?
>
> **Solution**: **5** (For complete binary tree with n nodes: leaves = ceiling(n/2))

> **UGC-NET June 2021**: If inorder and preorder traversals of a binary tree are given, can the tree be uniquely constructed?
>
> **Solution**: **Yes** - Inorder with either preorder or postorder is sufficient

---

*Add your own notes below:*
