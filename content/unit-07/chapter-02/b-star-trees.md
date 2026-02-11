---
title: B* Trees
lastUpdated: 2024-01-15
---

# B* Trees

## Definition

A **B* Tree** is a variant of the B-tree that requires non-root nodes to be at least **2/3 full** (compared to 1/2 full in B-trees). It uses a **two-to-three split** strategy during insertion instead of the simple split used in B-trees.

```
B-tree: Minimum 50% full (m/2 keys)
B* Tree: Minimum 66.67% full (2m/3 keys)

For order m = 9:
B-tree:  minimum 4 keys per node
B* Tree: minimum 6 keys per node
```

## Properties of B* Tree of Order m

1. **Root**: Can have minimum 2 children (like B-tree)
2. **Internal Nodes**: Must have at least ceil(2m/3) children
3. **Maximum Keys**: m - 1 keys per node
4. **Minimum Keys in Non-root**: ceil(2m/3) - 1 keys
5. **All Leaves**: At the same level
6. **Space Utilization**: At least 66.67% (vs 50% in B-tree)

```
B* Tree of Order 9:
- Maximum children per node: 9
- Maximum keys per node: 8
- Minimum children (non-root): ceil(18/3) = 6
- Minimum keys (non-root): 5

Node Structure:
[k1|k2|k3|k4|k5|k6|k7|k8]  <- Maximum 8 keys
 |  |  |  |  |  |  |  |  |
 P0 P1 P2 P3 P4 P5 P6 P7 P8  <- 9 child pointers
```

## B* Tree vs B-Tree Comparison

| Property | B-Tree (order m) | B* Tree (order m) |
|----------|------------------|-------------------|
| Min fill factor | 50% | 66.67% |
| Min keys (non-root) | ceil(m/2) - 1 | ceil(2m/3) - 1 |
| Min children (non-root) | ceil(m/2) | ceil(2m/3) |
| Split strategy | 1-to-2 split | 2-to-3 split |
| Space utilization | Lower | Higher |
| Disk I/O | More frequent | Less frequent |

## Two-to-Three Split Strategy

When a node overflows in a B* tree, instead of splitting immediately, we try to redistribute keys with a sibling.

### Case 1: Sibling Has Space (Redistribution)

```
Before (node X is full, sibling Y has space):

Parent:     [... | 50 | ...]
              /        \
Node X (full):        Node Y (not full):
[10|20|30|40|45|48]   [55|60|70| | | ]

Insert 35 into X (causes overflow):

After Redistribution:

Parent:     [... | 45 | ...]
              /        \
Node X:               Node Y:
[10|20|30|35|40]      [48|50|55|60|70]

The middle key (45) goes to parent
Keys redistributed between X and Y
```

### Case 2: Both Siblings Full (Two-to-Three Split)

When both a node and its sibling are full, we perform a **2-to-3 split**.

```
Before (both nodes full):

Parent:     [... | 50 | 80 | ...]
              /        \        \
Node X:           Node Y:         Node Z:
[10|20|30|40|45|48]  [55|60|65|70|75|78]  [...]

Insert 52 into Y (Y is full, and X is full):

Two-to-Three Split:
- Combine X + Y (12 keys + separator 50 = 13 keys)
- Create 3 nodes with ~4-5 keys each

After Split:

Parent:     [... | 40 | 60 | 80 | ...]
              /      |      \       \
Node A:    Node B:   Node C:       Node Z:
[10|20|30] [45|48|50|52|55] [65|70|75|78] [...]

Keys distributed more evenly across 3 nodes
```

## Insertion Algorithm

```
ALGORITHM B*TreeInsert(root, key)
    node = FindLeaf(root, key)

    IF node has space THEN
        InsertInNode(node, key)
        RETURN

    // Node is full - try redistribution
    sibling = GetSibling(node)

    IF sibling is not full THEN
        Redistribute(node, sibling, parent)
        InsertInNode(appropriate_node, key)
        RETURN

    // Both full - perform 2-to-3 split
    TwoToThreeSplit(node, sibling, key)
END
```

## Pseudocode: Two-to-Three Split

```
ALGORITHM TwoToThreeSplit(nodeA, nodeB, newKey)
    // Combine keys from both nodes + separator from parent
    combined = nodeA.keys + parent.separator + nodeB.keys + newKey
    Sort(combined)

    total = Length(combined)  // Should be 2m - 1 keys

    // Distribute into 3 nodes
    n1_count = floor(total / 3)
    n2_count = floor((total - n1_count) / 2)
    n3_count = total - n1_count - n2_count - 2  // -2 for separators

    // Create three nodes
    node1.keys = combined[0 : n1_count]
    separator1 = combined[n1_count]
    node2.keys = combined[n1_count + 1 : n1_count + 1 + n2_count]
    separator2 = combined[n1_count + 1 + n2_count]
    node3.keys = combined[n1_count + 2 + n2_count : end]

    // Update parent with new structure
    UpdateParent(separator1, separator2, node1, node2, node3)
END
```

## Example: Building a B* Tree

```
B* Tree of order 5:
- Max keys: 4
- Min keys (non-root): ceil(10/3) - 1 = 3

Insert sequence: 10, 20, 30, 40, 50, 60, 25, 35

Step 1-4: Insert 10, 20, 30, 40
Root: [10|20|30|40]

Step 5: Insert 50 (root overflow)
Regular split (root can split normally):

         [30]
        /    \
    [10|20]  [40|50]

Step 6: Insert 60
         [30]
        /    \
    [10|20]  [40|50|60]

Step 7: Insert 25
         [30]
        /    \
  [10|20|25]  [40|50|60]

Step 8: Insert 35
Try to insert in right child - full!
Left sibling has space - redistribute:

Before:
         [30]
        /    \
  [10|20|25]  [40|50|60]

Insert 35 into right:
Combined with separator: [30|35|40|50|60]
Redistribute:

After:
         [40]
        /    \
  [10|20|25|30|35]  [50|60]

Wait - left now has 5 keys (overflow)!
Need 2-to-3 split:

After 2-to-3 split:
           [25|40]
          /   |   \
      [10|20] [30|35] [50|60]
```

## Deletion in B* Trees

Deletion follows similar logic but maintains 2/3 full requirement:

```
ALGORITHM B*TreeDelete(root, key)
    node = FindNode(root, key)
    Delete key from node

    IF node has >= minimum keys THEN
        RETURN  // Done

    // Underflow - try redistribution from sibling
    sibling = GetSibling(node)

    IF sibling has > minimum keys THEN
        Redistribute(node, sibling)
        RETURN

    // Merge 3 nodes into 2 (reverse of 2-to-3 split)
    ThreeToTwoMerge(node, sibling, otherSibling)
END
```

## C Implementation (Node Structure)

```c
#include <stdio.h>
#include <stdlib.h>
#include <math.h>

#define ORDER 5
#define MAX_KEYS (ORDER - 1)
#define MIN_KEYS ((2 * ORDER + 2) / 3 - 1)  // ceil(2m/3) - 1

typedef struct BStarNode {
    int keys[MAX_KEYS];
    struct BStarNode* children[ORDER];
    int numKeys;
    int isLeaf;
} BStarNode;

BStarNode* createNode(int isLeaf) {
    BStarNode* node = (BStarNode*)malloc(sizeof(BStarNode));
    node->numKeys = 0;
    node->isLeaf = isLeaf;
    for (int i = 0; i < ORDER; i++)
        node->children[i] = NULL;
    return node;
}

// Check if redistribution is possible
int canRedistribute(BStarNode* sibling) {
    return sibling != NULL && sibling->numKeys > MIN_KEYS;
}

// Redistribute keys between node and sibling
void redistribute(BStarNode* node, BStarNode* sibling,
                  BStarNode* parent, int index, int isLeft) {
    if (isLeft) {
        // Borrow from left sibling
        // Shift keys in node to right
        for (int i = node->numKeys; i > 0; i--)
            node->keys[i] = node->keys[i - 1];

        // Move separator down
        node->keys[0] = parent->keys[index];

        // Move last key of sibling to parent
        parent->keys[index] = sibling->keys[sibling->numKeys - 1];

        // Handle children if not leaf
        if (!node->isLeaf) {
            for (int i = node->numKeys + 1; i > 0; i--)
                node->children[i] = node->children[i - 1];
            node->children[0] = sibling->children[sibling->numKeys];
            sibling->children[sibling->numKeys] = NULL;
        }

        sibling->numKeys--;
        node->numKeys++;
    } else {
        // Borrow from right sibling
        // Move separator down
        node->keys[node->numKeys] = parent->keys[index];

        // Move first key of sibling to parent
        parent->keys[index] = sibling->keys[0];

        // Shift sibling keys left
        for (int i = 0; i < sibling->numKeys - 1; i++)
            sibling->keys[i] = sibling->keys[i + 1];

        // Handle children if not leaf
        if (!node->isLeaf) {
            node->children[node->numKeys + 1] = sibling->children[0];
            for (int i = 0; i < sibling->numKeys; i++)
                sibling->children[i] = sibling->children[i + 1];
            sibling->children[sibling->numKeys] = NULL;
        }

        sibling->numKeys--;
        node->numKeys++;
    }
}

void printNode(BStarNode* node) {
    printf("[");
    for (int i = 0; i < node->numKeys; i++) {
        printf("%d", node->keys[i]);
        if (i < node->numKeys - 1)
            printf("|");
    }
    printf("]");
}
```

## Complexity Analysis

| Operation | B-Tree | B* Tree |
|-----------|--------|---------|
| Search | O(log n) | O(log n) |
| Insert | O(log n) | O(log n) |
| Delete | O(log n) | O(log n) |
| Split frequency | Higher | Lower |
| Disk I/O | More | Less |
| Space utilization | ~50-100% | ~66-100% |

**Note:** B* trees have same asymptotic complexity but better constants due to higher fill factor.

## Advantages of B* Trees

1. **Better Space Utilization**: 66.67% minimum vs 50% in B-trees
2. **Fewer Splits**: 2-to-3 split is less frequent than 1-to-2
3. **Reduced Disk I/O**: Fewer nodes means fewer disk accesses
4. **Better for Databases**: Higher fanout reduces tree height

## Disadvantages of B* Trees

1. **Complex Implementation**: 2-to-3 split is more complex
2. **More Memory Access**: May need to access sibling during insert
3. **Slower Single Insert**: Due to redistribution attempts

## Applications

1. **Database Systems**: File systems requiring high storage efficiency
2. **HFS+ File System**: Apple's file system uses B* trees
3. **Large-Scale Storage**: Systems with many disk accesses
4. **Index Structures**: Where space utilization is critical

## B-Tree Family Comparison

| Property | B-Tree | B+ Tree | B* Tree |
|----------|--------|---------|---------|
| Data storage | All nodes | Leaves only | All nodes |
| Min fill | 50% | 50% | 66.67% |
| Leaf linking | No | Yes | No |
| Range queries | Harder | Easy | Harder |
| Split type | 1-to-2 | 1-to-2 | 2-to-3 |

## Important Points

> **B* Tree guarantees at least 2/3 (66.67%) space utilization**

> **Uses two-to-three split instead of one-to-two split**

> **Redistribution is attempted before splitting**

> **Root node follows B-tree rules (minimum 2 children)**

> **Better space utilization means shorter trees**

> **Used in HFS+ (Apple Hierarchical File System)**

## Height Calculation

For n keys and order m:

```
B-Tree:  h <= log_ceil(m/2) ((n+1)/2)
B* Tree: h <= log_ceil(2m/3) ((n+1)/2)

Example: n = 1,000,000, m = 100
B-Tree:  h <= log_50(500000.5) ~ 3.35 -> 4 levels
B* Tree: h <= log_67(500000.5) ~ 3.12 -> 4 levels

For very large n, B* Tree tends to have slightly lower height.
```

## Previous Year Questions

> **UGC-NET June 2023**: In a B* tree of order m, what is the minimum number of keys in a non-root node?
>
> **Solution**: **ceil(2m/3) - 1** keys. For m=9, minimum = ceil(6) - 1 = 5 keys.

> **UGC-NET Dec 2022**: What is the main advantage of B* tree over B-tree?
>
> **Solution**: **Higher space utilization** (at least 66.67% vs 50%), resulting in fewer disk accesses.

> **UGC-NET June 2022**: Which split strategy is used in B* trees?
>
> **Solution**: **Two-to-three split** - when both a node and its sibling are full, they are split into three nodes.

> **UGC-NET Dec 2021**: B* trees are used in which file system?
>
> **Solution**: **HFS+ (Apple Hierarchical File System Plus)** uses B* trees for its catalog file structure.

---

*Add your own notes below:*
