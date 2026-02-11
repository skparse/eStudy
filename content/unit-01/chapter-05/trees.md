---
title: Trees
lastUpdated: 2024-01-15
---

# Trees

## Definition

A **tree** is a connected acyclic (no cycles) graph.

```
Tree Example:
        (A)
       / | \
      /  |  \
    (B) (C) (D)
    /\       |
   /  \      |
 (E)  (F)   (G)
```

## Equivalent Definitions

A graph G with n vertices is a tree if and only if ANY ONE of these holds:
1. G is connected and has n-1 edges
2. G has no cycles and has n-1 edges
3. G is connected and removing any edge disconnects it
4. G has no cycles and adding any edge creates exactly one cycle
5. There is exactly one path between any two vertices

## Tree Terminology

| Term | Definition |
|------|------------|
| Root | Designated top vertex (in rooted tree) |
| Parent | Vertex directly above (closer to root) |
| Child | Vertex directly below |
| Sibling | Vertices with same parent |
| Leaf | Vertex with no children (degree 1) |
| Internal node | Non-leaf vertex |
| Ancestor | Any vertex on path to root |
| Descendant | Any vertex in subtree below |
| Depth | Distance from root |
| Height | Maximum depth in tree |
| Level | Set of nodes at same depth |
| Subtree | Tree formed by a node and its descendants |

```
        (A)  <- Root, depth 0
       / | \
      /  |  \
    (B) (C) (D)  <- depth 1, B,C,D are siblings
    /\       |
   /  \      |
 (E)  (F)   (G)  <- depth 2, leaves (E,F,G)

Height = 2
E's ancestors: B, A
B's descendants: E, F
```

## Types of Trees

### 1. Rooted Tree
Tree with one designated root vertex.

### 2. Binary Tree
Each node has at most 2 children (left and right).

```
        (1)
       /   \
     (2)   (3)
     / \     \
   (4) (5)   (6)
```

### 3. Full Binary Tree
Every node has 0 or 2 children.

### 4. Complete Binary Tree
All levels filled except possibly last, which is filled left to right.

### 5. Perfect Binary Tree
All internal nodes have 2 children; all leaves at same level.

### 6. m-ary Tree
Each node has at most m children.

### 7. Ordered Tree
Children of each node are ordered (left to right).

## Binary Tree Properties

| Property | Formula |
|----------|---------|
| Max nodes at level i | 2^i |
| Max nodes in tree of height h | 2^(h+1) - 1 |
| Min height for n nodes | floor(log_2(n)) |
| Leaves in full binary tree with i internal nodes | i + 1 |
| Nodes in perfect tree of height h | 2^(h+1) - 1 |

### Key Relationships
```
For binary tree with n nodes:
- n = i + l (internal + leaves)
- For full binary tree: l = i + 1

For m-ary tree with i internal nodes:
- Max leaves: (m-1)*i + 1
```

## Tree Traversals

### Binary Tree Traversals

Given tree:
```
        (A)
       /   \
     (B)   (C)
     / \     \
   (D) (E)   (F)
```

| Traversal | Order | Result |
|-----------|-------|--------|
| Preorder | Root, Left, Right | A B D E C F |
| Inorder | Left, Root, Right | D B E A C F |
| Postorder | Left, Right, Root | D E B F C A |
| Level-order | Level by level | A B C D E F |

### Traversal Algorithms

**Preorder (recursive):**
```
preorder(node):
    if node != null:
        visit(node)
        preorder(node.left)
        preorder(node.right)
```

**Inorder (recursive):**
```
inorder(node):
    if node != null:
        inorder(node.left)
        visit(node)
        inorder(node.right)
```

**Postorder (recursive):**
```
postorder(node):
    if node != null:
        postorder(node.left)
        postorder(node.right)
        visit(node)
```

**Level-order (using queue):**
```
levelorder(root):
    queue.enqueue(root)
    while not queue.empty():
        node = queue.dequeue()
        visit(node)
        if node.left: queue.enqueue(node.left)
        if node.right: queue.enqueue(node.right)
```

## Spanning Trees

A **spanning tree** of graph G is a subgraph that:
- Contains all vertices of G
- Is a tree (connected, acyclic)

### Number of Spanning Trees
- **K_n:** n^(n-2) spanning trees (Cayley's formula)
- **C_n (cycle):** n spanning trees
- **K_{m,n}:** m^(n-1) * n^(m-1) spanning trees

### Minimum Spanning Tree (MST)
Spanning tree with minimum total edge weight.

## MST Algorithms

### 1. Prim's Algorithm
Grow tree by adding minimum weight edge from tree to non-tree vertex.

```
Prim(G, start):
    MST = {start}
    while MST doesn't include all vertices:
        Find minimum weight edge (u, v) where
            u is in MST and v is not
        Add v to MST with edge (u, v)
```

**Time Complexity:** O(V^2) or O(E log V) with heap

### 2. Kruskal's Algorithm
Add edges in increasing weight order, avoiding cycles.

```
Kruskal(G):
    Sort edges by weight
    MST = empty
    for each edge (u, v) in sorted order:
        if adding (u, v) doesn't create cycle:
            Add (u, v) to MST
    return MST
```

**Time Complexity:** O(E log E) or O(E log V)

### Example

```
Graph:
    A---4---B
    |      /|
    1    2  3
    |  /    |
    C---5---D

Kruskal's steps:
1. Edge (A,C) weight 1 - Add
2. Edge (B,C) weight 2 - Add
3. Edge (B,D) weight 3 - Add
4. Edge (A,B) weight 4 - Skip (creates cycle)
5. Edge (C,D) weight 5 - Skip (creates cycle)

MST: {(A,C), (B,C), (B,D)} with total weight 6
```

## Binary Search Tree (BST)

A BST is a binary tree where for each node:
- All values in left subtree < node value
- All values in right subtree > node value

```
        (8)
       /   \
     (3)   (10)
     / \      \
   (1) (6)   (14)
       / \   /
     (4) (7)(13)
```

### BST Operations

| Operation | Average | Worst |
|-----------|---------|-------|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |

### BST Property
**Inorder traversal of BST gives sorted sequence.**

## Expression Trees

Binary tree representing arithmetic expression:
- Leaves: operands
- Internal nodes: operators

```
Expression: (a + b) * (c - d)

Tree:
        (*)
       /   \
     (+)   (-)
     / \   / \
   (a) (b)(c)(d)
```

## Huffman Trees

Used for optimal prefix-free encoding (data compression).

**Algorithm:**
1. Create leaf nodes for each symbol with frequency
2. While more than one node:
   - Remove two nodes with lowest frequency
   - Create new node with these as children
   - New node's frequency = sum of children's
3. Root is Huffman tree

**Example:**
```
Symbols: A(5), B(9), C(12), D(13), E(16), F(45)

Step 1: Combine A(5) and B(9) -> AB(14)
Step 2: Combine C(12) and D(13) -> CD(25)
Step 3: Combine AB(14) and E(16) -> ABE(30)
Step 4: Combine CD(25) and ABE(30) -> CDEAB(55)
Step 5: Combine F(45) and CDEAB(55) -> Root(100)

Codes: F=0, C=100, D=101, A=1100, B=1101, E=111
```

## Important Formulas Summary

| Formula | Description |
|---------|-------------|
| Edges = n - 1 | Tree with n vertices |
| Spanning trees of K_n = n^(n-2) | Cayley's formula |
| Height of balanced tree with n nodes | O(log n) |
| Nodes at level i = 2^i | Perfect binary tree |
| Internal nodes + 1 = leaves | Full binary tree |

## Exam Tips

1. **Tree definition:** Connected + acyclic, or n vertices + n-1 edges
2. **Traversals:** Practice writing sequences for all four types
3. **MST algorithms:** Know when Prim vs Kruskal is better
4. **BST inorder:** Always gives sorted output
5. **Huffman:** Build from lowest frequencies up
6. **Spanning trees count:** Use Cayley's formula for complete graphs

## Practice Problems

> **Problem 1:** How many edges does a tree with 15 vertices have?
>
> **Solution:** n - 1 = 15 - 1 = **14 edges**

> **Problem 2:** How many spanning trees does K_4 have?
>
> **Solution:** By Cayley's formula: 4^(4-2) = 4^2 = **16**

> **Problem 3:** Given preorder: A B D E C F and inorder: D B E A C F, construct the tree.
>
> **Solution:**
> - First in preorder (A) is root
> - In inorder, left of A is left subtree: D B E
> - In inorder, right of A is right subtree: C F
> ```
>         (A)
>        /   \
>      (B)   (C)
>      / \     \
>    (D) (E)   (F)
> ```

---

*Add your own notes below:*
