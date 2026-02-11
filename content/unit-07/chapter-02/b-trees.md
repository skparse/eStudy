---
title: B-Trees and B+ Trees
lastUpdated: 2024-01-15
---

# B-Trees and B+ Trees

## Introduction

**B-Trees** are self-balancing search trees designed for efficient disk access. They are widely used in databases and file systems where data is stored on secondary storage devices.

## B-Tree Definition

A B-Tree of order **m** (or degree m) satisfies:
1. Every node has at most **m** children
2. Every non-root node has at least **ceil(m/2)** children
3. Root has at least 2 children (if not a leaf)
4. All leaves are at the same level
5. A node with k children contains k-1 keys

```
B-Tree of Order 5 (max 5 children, max 4 keys per node):

                      +------------------+
                      |  30  |  60  |    |
                      +------------------+
                     /        |          \
          +-----------+  +-----------+  +-------------+
          |10|15|20|  |  |40|45|50|  |  |70|80|90|95|  |
          +-----------+  +-----------+  +-------------+
```

## B-Tree Properties

For a B-Tree of order m with n keys:

| Property | Value |
|----------|-------|
| Max keys per node | m - 1 |
| Min keys per node (non-root) | ceil(m/2) - 1 |
| Max children per node | m |
| Min children per node (non-root) | ceil(m/2) |
| Min keys in root | 1 |
| Height | O(log_m n) |

**Example for order 5:**
- Max keys per node = 4
- Min keys per node = 2
- Max children = 5
- Min children = 3

## B-Tree Node Structure

```c
#define MAX 4  // Order 5, max 4 keys
#define MIN 2  // Min ceil(5/2)-1 = 2 keys

struct BTreeNode {
    int keys[MAX + 1];      // Array of keys
    struct BTreeNode* children[MAX + 2];  // Child pointers
    int numKeys;            // Current number of keys
    int isLeaf;             // Is this a leaf node?
};
```

## B-Tree Search

```
Search for key 45 in B-Tree:

                      +------------------+
                      |  30  |  60  |    |
                      +------------------+
                     /        |          \

Step 1: At root, 30 < 45 < 60, follow middle pointer

          +-----------+
          |40|45|50|  |
          +-----------+

Step 2: 40 < 45, check next key
        Found 45!

Time Complexity: O(log n) disk accesses, O(m * log n) comparisons
```

```c
struct BTreeNode* search(struct BTreeNode* root, int key) {
    int i = 0;

    // Find first key greater than or equal to key
    while (i < root->numKeys && key > root->keys[i])
        i++;

    // If key found
    if (i < root->numKeys && key == root->keys[i])
        return root;

    // If leaf node, key not present
    if (root->isLeaf)
        return NULL;

    // Recur to appropriate child
    return search(root->children[i], key);
}
```

## B-Tree Insertion

**Algorithm:**
1. Find appropriate leaf node
2. If leaf has space, insert key in sorted order
3. If leaf is full, split the node:
   - Middle key moves to parent
   - Node splits into two nodes
4. If parent overflows, continue splitting upward

```
Insert 25 into B-Tree (Order 3):

Before:
           [17]
          /    \
      [5,11]  [23,31]

Step 1: Find leaf for 25 -> [23,31]
Step 2: Insert 25 -> [23,25,31] -> OVERFLOW!

After Split:
              [17,25]
            /    |    \
        [5,11] [23] [31]

Middle key (25) moved up, node split into [23] and [31]
```

## Step-by-Step Insertion Example (Order 5)

```
Insert: 10, 20, 30, 40, 50, 60, 70, 80

Step 1-4: Insert 10, 20, 30, 40
[10|20|30|40]  (4 keys, max allowed)

Step 5: Insert 50 -> OVERFLOW, split

Before: [10|20|30|40] insert 50
After split (middle key 30 goes up):

    [30]
   /    \
[10|20] [40|50]

Step 6: Insert 60
    [30]
   /    \
[10|20] [40|50|60]

Step 7: Insert 70
    [30]
   /    \
[10|20] [40|50|60|70]

Step 8: Insert 80 -> OVERFLOW at right child

Before: [40|50|60|70] insert 80
After split (middle key 60 goes up):

     [30|60]
    /   |    \
[10|20][40|50][70|80]
```

## B-Tree Deletion

**Three cases:**

### Case 1: Key in Leaf with Enough Keys
Simply delete the key.

### Case 2: Key in Internal Node
Replace with predecessor (max in left subtree) or successor (min in right subtree), then delete from leaf.

### Case 3: Key in Leaf with Minimum Keys
- **Borrow from sibling** if sibling has extra keys
- **Merge with sibling** if sibling has minimum keys

```
Delete 5 from (Order 3):

       [10]
      /    \
   [5]    [15,20]

Case 3: [5] has minimum keys, merge with sibling

After merge:
   [10,15,20]

(Tree height decreases)
```

## B+ Tree

A **B+ Tree** is a variation where:
1. **All data records** are stored only in **leaf nodes**
2. Internal nodes contain only **keys for navigation**
3. Leaf nodes are **linked** together (for range queries)

```
B+ Tree Structure:

Internal Nodes (index):
                    +--------+
                    |30|60|  |
                    +--------+
                   /    |     \

Leaf Nodes (data, linked):
+-------+    +-------+    +-------+
|10|20| -> |30|40|50| -> |60|70|80|
+-------+    +-------+    +-------+

All data at leaf level
Leaves form linked list
```

## B-Tree vs B+ Tree

| Feature | B-Tree | B+ Tree |
|---------|--------|---------|
| Data storage | All nodes | Leaf nodes only |
| Leaf linking | No | Yes (linked list) |
| Range queries | Slower | Faster (sequential access) |
| Space in internal nodes | Less (data in all nodes) | More (only keys) |
| Duplicate keys | Not stored | Stored in leaves |
| Search | May end at any level | Always goes to leaf |

## B+ Tree Implementation

```c
#define ORDER 4

// Internal node
struct InternalNode {
    int keys[ORDER - 1];
    void* children[ORDER];  // Points to internal or leaf nodes
    int numKeys;
};

// Leaf node
struct LeafNode {
    int keys[ORDER - 1];
    int* records[ORDER - 1];  // Actual data or pointers to records
    struct LeafNode* next;     // Link to next leaf
    int numKeys;
};
```

## B+ Tree Search

```c
// Search returns pointer to data record
int* search(struct InternalNode* root, int key) {
    struct InternalNode* node = root;

    // Navigate to leaf
    while (!isLeaf(node)) {
        int i = 0;
        while (i < node->numKeys && key >= node->keys[i])
            i++;
        node = node->children[i];
    }

    // Search in leaf
    struct LeafNode* leaf = (struct LeafNode*)node;
    for (int i = 0; i < leaf->numKeys; i++) {
        if (leaf->keys[i] == key)
            return leaf->records[i];
    }
    return NULL;
}

// Range query (all keys between low and high)
void rangeQuery(struct LeafNode* startLeaf, int low, int high) {
    struct LeafNode* leaf = startLeaf;

    // Navigate to first leaf containing low
    while (leaf != NULL) {
        for (int i = 0; i < leaf->numKeys; i++) {
            if (leaf->keys[i] >= low && leaf->keys[i] <= high)
                printf("%d ", leaf->keys[i]);
            if (leaf->keys[i] > high)
                return;
        }
        leaf = leaf->next;  // Move to next leaf
    }
}
```

## Python Implementation

```python
class BTreeNode:
    def __init__(self, leaf=False):
        self.leaf = leaf
        self.keys = []
        self.children = []

class BTree:
    def __init__(self, t):
        self.root = BTreeNode(True)
        self.t = t  # Minimum degree

    def search(self, key, node=None):
        if node is None:
            node = self.root

        i = 0
        while i < len(node.keys) and key > node.keys[i]:
            i += 1

        if i < len(node.keys) and key == node.keys[i]:
            return (node, i)

        if node.leaf:
            return None

        return self.search(key, node.children[i])

    def insert(self, key):
        root = self.root
        if len(root.keys) == 2 * self.t - 1:
            # Root is full, create new root
            new_root = BTreeNode()
            new_root.children.append(self.root)
            self._split_child(new_root, 0)
            self.root = new_root
            self._insert_non_full(new_root, key)
        else:
            self._insert_non_full(root, key)

    def _insert_non_full(self, node, key):
        i = len(node.keys) - 1

        if node.leaf:
            # Insert key in sorted position
            node.keys.append(0)
            while i >= 0 and key < node.keys[i]:
                node.keys[i + 1] = node.keys[i]
                i -= 1
            node.keys[i + 1] = key
        else:
            # Find child to insert into
            while i >= 0 and key < node.keys[i]:
                i -= 1
            i += 1

            if len(node.children[i].keys) == 2 * self.t - 1:
                self._split_child(node, i)
                if key > node.keys[i]:
                    i += 1

            self._insert_non_full(node.children[i], key)

    def _split_child(self, parent, i):
        t = self.t
        child = parent.children[i]
        new_child = BTreeNode(child.leaf)

        # Move middle key to parent
        parent.keys.insert(i, child.keys[t - 1])
        parent.children.insert(i + 1, new_child)

        # Split keys
        new_child.keys = child.keys[t:]
        child.keys = child.keys[:t - 1]

        # Split children if not leaf
        if not child.leaf:
            new_child.children = child.children[t:]
            child.children = child.children[:t]

    def print_tree(self, node=None, level=0):
        if node is None:
            node = self.root
        print(f"Level {level}: {node.keys}")
        if not node.leaf:
            for child in node.children:
                self.print_tree(child, level + 1)

# Usage
btree = BTree(t=3)  # Minimum degree 3 (order 6)
for key in [10, 20, 5, 6, 12, 30, 7, 17]:
    btree.insert(key)

btree.print_tree()
```

## Complexity Analysis

| Operation | B-Tree | B+ Tree |
|-----------|--------|---------|
| Search | O(log_m n) | O(log_m n) |
| Insert | O(log_m n) | O(log_m n) |
| Delete | O(log_m n) | O(log_m n) |
| Range Query | O(log_m n + k) | O(log_m n + k) |
| Disk Accesses | O(log_m n) | O(log_m n) |

Where m = order, n = number of keys, k = number of keys in range

## Applications

1. **Database Indexing** - MySQL InnoDB, PostgreSQL
2. **File Systems** - NTFS, HFS+, ext4
3. **Key-Value Stores**
4. **Multilevel Indexing**

## Why B-Trees for Disk Access?

```
Disk Access Comparison:

Binary Tree (height ~20 for 1M records):
- 20 disk accesses per search

B-Tree (order 100, height ~3 for 1M records):
- 3 disk accesses per search

Each disk access takes ~10ms
Binary Tree: 200ms vs B-Tree: 30ms
```

## Important Points

> **B-Tree order m means max m children per node**

> **All leaves in B-Tree are at same level (balanced)**

> **B+ Tree is preferred for databases (range queries, sequential access)**

> **Height of B-Tree: O(log_m n) - logarithm base m**

> **Splitting always sends middle key to parent**

## Previous Year Questions

> **UGC-NET June 2023**: In a B-tree of order 5, what is the maximum number of keys in a node?
>
> **Solution**: **4** (order - 1 = 5 - 1 = 4)

> **UGC-NET Dec 2022**: Which data structure is commonly used for database indexing?
>
> **Solution**: **B+ Tree**

> **UGC-NET June 2022**: In a B+ tree, where are the actual data records stored?
>
> **Solution**: **Only in leaf nodes**

> **UGC-NET Dec 2021**: A B-tree of order m with height h can store at most how many keys?
>
> **Solution**: **(m^(h+1) - 1)** keys

---

*Add your own notes below:*
