---
title: Binary Search Trees
lastUpdated: 2024-01-15
---

# Binary Search Trees (BST)

## Definition

A **Binary Search Tree** is a binary tree where for each node:
- All nodes in the **left subtree** have values **less than** the node's value
- All nodes in the **right subtree** have values **greater than** the node's value
- Both left and right subtrees are also BSTs

```
BST Property:

         +----+
         | 50 |
         +----+
        /      \
    +----+    +----+
    | 30 |    | 70 |
    +----+    +----+
   /    \     /    \
+----+ +----+ +----+ +----+
| 20 | | 40 | | 60 | | 80 |
+----+ +----+ +----+ +----+

Left subtree < Root < Right subtree
Inorder: 20, 30, 40, 50, 60, 70, 80 (sorted!)
```

## BST Operations

### Search Operation

```c
struct Node* search(struct Node* root, int key) {
    // Base cases: root is null or key is present at root
    if (root == NULL || root->data == key)
        return root;

    // Key is greater than root's key - search right subtree
    if (key > root->data)
        return search(root->right, key);

    // Key is smaller than root's key - search left subtree
    return search(root->left, key);
}
```

**Time Complexity:**
- Best/Average: O(log n)
- Worst (skewed): O(n)

### Search Trace Example

```
Search for 40 in BST:

         50
        /  \
      30    70
     /  \   / \
   20   40 60  80

Step 1: Compare 40 with 50 -> 40 < 50, go LEFT
Step 2: Compare 40 with 30 -> 40 > 30, go RIGHT
Step 3: Compare 40 with 40 -> FOUND!

Path: 50 -> 30 -> 40 (3 comparisons)
```

### Insert Operation

```c
struct Node* insert(struct Node* root, int key) {
    // If tree is empty, return a new node
    if (root == NULL)
        return createNode(key);

    // Otherwise, recur down the tree
    if (key < root->data)
        root->left = insert(root->left, key);
    else if (key > root->data)
        root->right = insert(root->right, key);

    // Return the unchanged node pointer
    return root;
}
```

### Insert Trace Example

```
Insert 35 into BST:

Before:                After:
      50                    50
     /  \                  /  \
   30    70              30    70
  /  \                  /  \
 20  40                20  40
                          /
                         35

Path: 50 -> 30 -> 40 -> Insert as left child of 40
```

### Delete Operation

Three cases to handle:

```
Case 1: Node is a LEAF (no children)
        Simply remove the node

        Before:     After:
          50          50
         /  \        /  \
       30    70    30    70
      /
    20 <- delete

Case 2: Node has ONE child
        Replace node with its child

        Before:     After:
          50          50
         /  \        /  \
       30    70    20    70
      /
    20

        (Delete 30, replace with 20)

Case 3: Node has TWO children
        Replace with inorder successor (or predecessor)

        Before:           After:
          50               50
         /  \             /  \
       30    70         35    70
      /  \             /  \
    20   40          20   40
        /
       35

        (Delete 30, replace with inorder successor 35)
```

```c
struct Node* findMin(struct Node* root) {
    while (root->left != NULL)
        root = root->left;
    return root;
}

struct Node* deleteNode(struct Node* root, int key) {
    if (root == NULL)
        return root;

    // Find the node to delete
    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        // Node found - handle three cases

        // Case 1 & 2: Node with one child or no child
        if (root->left == NULL) {
            struct Node* temp = root->right;
            free(root);
            return temp;
        }
        else if (root->right == NULL) {
            struct Node* temp = root->left;
            free(root);
            return temp;
        }

        // Case 3: Node with two children
        // Get inorder successor (smallest in right subtree)
        struct Node* temp = findMin(root->right);

        // Copy successor's data to this node
        root->data = temp->data;

        // Delete the inorder successor
        root->right = deleteNode(root->right, temp->data);
    }
    return root;
}
```

### Find Minimum and Maximum

```c
// Minimum: Keep going left
struct Node* findMin(struct Node* root) {
    if (root == NULL)
        return NULL;
    while (root->left != NULL)
        root = root->left;
    return root;
}

// Maximum: Keep going right
struct Node* findMax(struct Node* root) {
    if (root == NULL)
        return NULL;
    while (root->right != NULL)
        root = root->right;
    return root;
}
```

## Python Implementation

```python
class Node:
    def __init__(self, key):
        self.data = key
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None

    def insert(self, key):
        self.root = self._insert(self.root, key)

    def _insert(self, root, key):
        if root is None:
            return Node(key)
        if key < root.data:
            root.left = self._insert(root.left, key)
        elif key > root.data:
            root.right = self._insert(root.right, key)
        return root

    def search(self, key):
        return self._search(self.root, key)

    def _search(self, root, key):
        if root is None or root.data == key:
            return root
        if key < root.data:
            return self._search(root.left, key)
        return self._search(root.right, key)

    def delete(self, key):
        self.root = self._delete(self.root, key)

    def _delete(self, root, key):
        if root is None:
            return root

        if key < root.data:
            root.left = self._delete(root.left, key)
        elif key > root.data:
            root.right = self._delete(root.right, key)
        else:
            # Node with one child or no child
            if root.left is None:
                return root.right
            elif root.right is None:
                return root.left

            # Node with two children
            min_node = self._find_min(root.right)
            root.data = min_node.data
            root.right = self._delete(root.right, min_node.data)

        return root

    def _find_min(self, root):
        current = root
        while current.left:
            current = current.left
        return current

    def inorder(self, root):
        if root:
            self.inorder(root.left)
            print(root.data, end=" ")
            self.inorder(root.right)

# Usage
bst = BST()
for val in [50, 30, 70, 20, 40, 60, 80]:
    bst.insert(val)

print("Inorder:", end=" ")
bst.inorder(bst.root)  # 20 30 40 50 60 70 80
```

## Building BST from Sequence

```
Insert sequence: 50, 30, 70, 20, 40, 60, 80

Step 1: Insert 50 (root)
    50

Step 2: Insert 30 (30 < 50, go left)
    50
   /
  30

Step 3: Insert 70 (70 > 50, go right)
    50
   /  \
  30   70

Step 4: Insert 20 (20 < 50, 20 < 30)
      50
     /  \
   30    70
   /
  20

Step 5: Insert 40 (40 < 50, 40 > 30)
      50
     /  \
   30    70
   / \
  20  40

Step 6 & 7: Insert 60, 80
      50
     /  \
   30    70
   / \   / \
  20 40 60 80
```

## Special BST Operations

### Find Inorder Successor

The next larger element in BST.

```c
struct Node* inorderSuccessor(struct Node* root, struct Node* node) {
    // Case 1: Node has right subtree
    if (node->right != NULL)
        return findMin(node->right);

    // Case 2: No right subtree - find nearest ancestor
    // where node is in left subtree
    struct Node* successor = NULL;
    while (root != NULL) {
        if (node->data < root->data) {
            successor = root;
            root = root->left;
        }
        else if (node->data > root->data) {
            root = root->right;
        }
        else
            break;
    }
    return successor;
}
```

### Find Inorder Predecessor

The next smaller element in BST.

```c
struct Node* inorderPredecessor(struct Node* root, struct Node* node) {
    // Case 1: Node has left subtree
    if (node->left != NULL)
        return findMax(node->left);

    // Case 2: No left subtree
    struct Node* predecessor = NULL;
    while (root != NULL) {
        if (node->data > root->data) {
            predecessor = root;
            root = root->right;
        }
        else if (node->data < root->data) {
            root = root->left;
        }
        else
            break;
    }
    return predecessor;
}
```

### Check if Tree is BST

```c
int isBSTUtil(struct Node* root, int min, int max) {
    if (root == NULL)
        return 1;

    // Check current node
    if (root->data <= min || root->data >= max)
        return 0;

    // Check subtrees with updated ranges
    return isBSTUtil(root->left, min, root->data) &&
           isBSTUtil(root->right, root->data, max);
}

int isBST(struct Node* root) {
    return isBSTUtil(root, INT_MIN, INT_MAX);
}
```

### Find Kth Smallest Element

```c
int kthSmallest(struct Node* root, int* k) {
    if (root == NULL)
        return -1;

    // Search in left subtree
    int left = kthSmallest(root->left, k);
    if (left != -1)
        return left;

    // Decrement k
    (*k)--;
    if (*k == 0)
        return root->data;

    // Search in right subtree
    return kthSmallest(root->right, k);
}
```

## Complexity Analysis

| Operation | Average Case | Worst Case (Skewed) |
|-----------|--------------|---------------------|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |
| Find Min/Max | O(log n) | O(n) |
| Inorder Successor | O(log n) | O(n) |

**Space Complexity:** O(n) for storing n nodes

## BST vs Balanced BST

```
Insertion order: 1, 2, 3, 4, 5

Regular BST (Skewed):    Balanced BST:
1                              3
 \                            / \
  2                          2   4
   \                        /     \
    3                      1       5
     \
      4                   Height: 2
       \                  All operations: O(log n)
        5

Height: 4
All operations: O(n)
```

## Applications of BST

1. **Dictionary Implementation**
2. **Database Indexing**
3. **Symbol Tables in Compilers**
4. **Auto-complete Features**
5. **Priority Queue Implementation**
6. **Sorting** (Treesort: Insert all, then inorder traversal)

## Advantages and Disadvantages

### Advantages
- Efficient search, insert, delete (average O(log n))
- Inorder traversal gives sorted sequence
- Can find min, max, successor, predecessor efficiently
- Dynamic - size can change during execution

### Disadvantages
- Can become skewed (O(n) operations)
- Not suitable for data with many duplicates
- Overhead of pointers
- Poor cache performance compared to arrays

## Important Points

> **Inorder of BST = Sorted Array**

> **BST with n nodes: min height = floor(log2(n)), max height = n-1**

> **For balanced BST: height = O(log n), all operations = O(log n)**

> **Deleting node with two children: Use inorder successor OR predecessor**

## Previous Year Questions

> **UGC-NET June 2023**: What is the worst-case time complexity of searching in a BST?
>
> **Solution**: **O(n)** - When tree is completely skewed

> **UGC-NET Dec 2022**: The number of comparisons needed to search 50 in BST {10, 20, 30, 40, 50} (inserted in this order)?
>
> **Solution**: **5** - Tree is right-skewed, need to traverse all nodes

> **UGC-NET June 2022**: In a BST, which traversal gives elements in descending order?
>
> **Solution**: **Reverse Inorder** (Right, Root, Left)

> **UGC-NET Dec 2021**: While deleting a node with two children in BST, it can be replaced with:
>
> **Solution**: **Inorder successor** (or inorder predecessor)

---

*Add your own notes below:*
