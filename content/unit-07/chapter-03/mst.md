---
title: Minimum Spanning Tree
lastUpdated: 2024-01-15
---

# Minimum Spanning Tree (MST)

## Definition

A **Spanning Tree** of a connected graph G is a subgraph that:
- Includes all vertices of G
- Is a tree (connected and acyclic)
- Has exactly V-1 edges

A **Minimum Spanning Tree** is a spanning tree with minimum total edge weight.

```
Original Graph:              Minimum Spanning Tree:

    A --4-- B                    A       B
    |\     /|                    |       |
   1| \   / |2                  1|       |2
    |  \ /  |                    |       |
    |   X   |         =>         |       |
    |  / \  |                    |       |
   5| /   \ |3                   |       |3
    |/     \|                    |       |
    C --6-- D                    C --6-- D

MST weight = 1 + 2 + 3 = 6
(Not using edges 4, 5, 6)
```

## Properties of MST

1. **Uniqueness**: MST is unique if all edge weights are distinct
2. **Edges**: MST has exactly V-1 edges
3. **Cut Property**: Minimum weight edge crossing any cut belongs to MST
4. **Cycle Property**: Maximum weight edge in any cycle doesn't belong to MST
5. **Connected**: Graph must be connected for MST to exist

## Prim's Algorithm

Builds MST by growing a single tree, adding one vertex at a time.

### Algorithm

```
1. Start with any vertex, add to MST
2. While MST doesn't include all vertices:
   a. Find minimum weight edge (u, v) where:
      - u is in MST
      - v is not in MST
   b. Add v to MST, add edge (u, v) to MST edges
```

### Prim's Implementation (Adjacency Matrix)

```c
#include <stdio.h>
#include <limits.h>

#define V 5
#define INF INT_MAX

int minKey(int key[], int inMST[]) {
    int min = INF, minIndex;

    for (int v = 0; v < V; v++) {
        if (!inMST[v] && key[v] < min) {
            min = key[v];
            minIndex = v;
        }
    }
    return minIndex;
}

void primMST(int graph[V][V]) {
    int parent[V];  // Stores MST
    int key[V];     // Minimum weight edge to vertex
    int inMST[V];   // Vertices in MST

    // Initialize
    for (int i = 0; i < V; i++) {
        key[i] = INF;
        inMST[i] = 0;
    }

    // Start with vertex 0
    key[0] = 0;
    parent[0] = -1;

    // MST has V vertices
    for (int count = 0; count < V - 1; count++) {
        // Pick minimum key vertex not in MST
        int u = minKey(key, inMST);
        inMST[u] = 1;

        // Update key values of adjacent vertices
        for (int v = 0; v < V; v++) {
            if (graph[u][v] &&
                !inMST[v] &&
                graph[u][v] < key[v]) {

                parent[v] = u;
                key[v] = graph[u][v];
            }
        }
    }

    // Print MST
    printf("Edge\tWeight\n");
    int totalWeight = 0;
    for (int i = 1; i < V; i++) {
        printf("%d - %d\t%d\n", parent[i], i, graph[parent[i]][i]);
        totalWeight += graph[parent[i]][i];
    }
    printf("Total MST weight: %d\n", totalWeight);
}
```

### Prim's with Priority Queue

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int vertex;
    int key;
} HeapNode;

// Min-heap operations...

void primMST_PQ(int** graph, int V) {
    int* parent = (int*)malloc(V * sizeof(int));
    int* key = (int*)malloc(V * sizeof(int));
    int* inMST = (int*)calloc(V, sizeof(int));

    MinHeap* heap = createMinHeap(V);

    for (int v = 0; v < V; v++) {
        key[v] = INF;
        heap->arr[v] = (HeapNode){v, key[v]};
        heap->pos[v] = v;
    }

    key[0] = 0;
    decreaseKey(heap, 0, key[0]);
    heap->size = V;

    while (heap->size > 0) {
        HeapNode minNode = extractMin(heap);
        int u = minNode.vertex;
        inMST[u] = 1;

        for (int v = 0; v < V; v++) {
            if (graph[u][v] && !inMST[v] && graph[u][v] < key[v]) {
                key[v] = graph[u][v];
                parent[v] = u;
                decreaseKey(heap, v, key[v]);
            }
        }
    }
}
```

### Prim's Step-by-Step Trace

```
Graph:
        0 --2-- 1
        |      /|\
       6|    3/ | \4
        |    /  |  \
        |   /  5|   \
        |  /    |    \
        2 ------3-----4
             1      7

Step 1: Start at vertex 0
- MST: {0}
- Edges from MST: (0,1,2), (0,2,6)
- Pick minimum: (0,1,2)
- Add vertex 1, edge (0,1)

Step 2: MST: {0, 1}
- Edges: (0,2,6), (1,2,3), (1,3,5), (1,4,4)
- Pick minimum: (1,2,3)
- Add vertex 2, edge (1,2)

Step 3: MST: {0, 1, 2}
- Edges: (1,3,5), (1,4,4), (2,3,1)
- Pick minimum: (2,3,1)
- Add vertex 3, edge (2,3)

Step 4: MST: {0, 1, 2, 3}
- Edges: (1,4,4), (3,4,7)
- Pick minimum: (1,4,4)
- Add vertex 4, edge (1,4)

Final MST:
- Edges: (0,1), (1,2), (2,3), (1,4)
- Total weight: 2 + 3 + 1 + 4 = 10
```

## Kruskal's Algorithm

Builds MST by sorting edges and adding them if they don't form a cycle.

### Algorithm

```
1. Sort all edges by weight
2. Initialize MST as empty
3. For each edge (u, v) in sorted order:
   a. If adding edge doesn't form cycle:
      - Add edge to MST
4. Stop when MST has V-1 edges
```

### Union-Find Data Structure

Used to detect cycles efficiently.

```c
int parent[V];
int rank[V];

void makeSet(int n) {
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        rank[i] = 0;
    }
}

int find(int x) {
    if (parent[x] != x) {
        parent[x] = find(parent[x]);  // Path compression
    }
    return parent[x];
}

void unionSets(int x, int y) {
    int rootX = find(x);
    int rootY = find(y);

    if (rootX != rootY) {
        // Union by rank
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
    }
}
```

### Kruskal's Implementation

```c
#include <stdio.h>
#include <stdlib.h>

struct Edge {
    int src, dest, weight;
};

int compare(const void* a, const void* b) {
    return ((struct Edge*)a)->weight - ((struct Edge*)b)->weight;
}

void kruskalMST(struct Edge edges[], int V, int E) {
    // Sort edges by weight
    qsort(edges, E, sizeof(struct Edge), compare);

    // Initialize Union-Find
    makeSet(V);

    struct Edge result[V - 1];
    int resultCount = 0;
    int i = 0;

    while (resultCount < V - 1 && i < E) {
        struct Edge nextEdge = edges[i++];

        int srcRoot = find(nextEdge.src);
        int destRoot = find(nextEdge.dest);

        // If adding edge doesn't form cycle
        if (srcRoot != destRoot) {
            result[resultCount++] = nextEdge;
            unionSets(srcRoot, destRoot);
        }
    }

    // Print MST
    printf("MST Edges:\n");
    int totalWeight = 0;
    for (int j = 0; j < resultCount; j++) {
        printf("%d - %d: %d\n",
               result[j].src, result[j].dest, result[j].weight);
        totalWeight += result[j].weight;
    }
    printf("Total weight: %d\n", totalWeight);
}
```

### Kruskal's Step-by-Step Trace

```
Graph Edges (sorted by weight):
(2,3,1), (0,1,2), (1,2,3), (1,4,4), (1,3,5), (0,2,6), (3,4,7)

Step 1: Consider (2,3,1)
- Find(2)=2, Find(3)=3, different sets
- Add edge, Union(2,3)
- MST edges: [(2,3,1)]

Step 2: Consider (0,1,2)
- Find(0)=0, Find(1)=1, different sets
- Add edge, Union(0,1)
- MST edges: [(2,3,1), (0,1,2)]

Step 3: Consider (1,2,3)
- Find(1)=0, Find(2)=2, different sets
- Add edge, Union(0,2)
- MST edges: [(2,3,1), (0,1,2), (1,2,3)]

Step 4: Consider (1,4,4)
- Find(1)=0, Find(4)=4, different sets
- Add edge, Union(0,4)
- MST edges: [(2,3,1), (0,1,2), (1,2,3), (1,4,4)]

MST complete (V-1 = 4 edges)
Total weight: 1 + 2 + 3 + 4 = 10
```

## Python Implementation

```python
import heapq
from collections import defaultdict

# Prim's Algorithm
def prim_mst(graph, V):
    visited = [False] * V
    mst_edges = []
    total_weight = 0

    # Min-heap: (weight, from_vertex, to_vertex)
    heap = [(0, -1, 0)]  # Start from vertex 0

    while heap and len(mst_edges) < V - 1:
        weight, u, v = heapq.heappop(heap)

        if visited[v]:
            continue

        visited[v] = True
        if u != -1:
            mst_edges.append((u, v, weight))
            total_weight += weight

        for neighbor, w in graph[v]:
            if not visited[neighbor]:
                heapq.heappush(heap, (w, v, neighbor))

    return mst_edges, total_weight

# Kruskal's Algorithm
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py:
            return False
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1
        return True

def kruskal_mst(edges, V):
    # Sort edges by weight
    edges.sort(key=lambda x: x[2])

    uf = UnionFind(V)
    mst_edges = []
    total_weight = 0

    for u, v, w in edges:
        if uf.union(u, v):
            mst_edges.append((u, v, w))
            total_weight += w
            if len(mst_edges) == V - 1:
                break

    return mst_edges, total_weight

# Example usage
graph = defaultdict(list)
graph[0] = [(1, 2), (2, 6)]
graph[1] = [(0, 2), (2, 3), (3, 5), (4, 4)]
graph[2] = [(0, 6), (1, 3), (3, 1)]
graph[3] = [(1, 5), (2, 1), (4, 7)]
graph[4] = [(1, 4), (3, 7)]

edges = [(0, 1, 2), (0, 2, 6), (1, 2, 3), (1, 3, 5),
         (1, 4, 4), (2, 3, 1), (3, 4, 7)]

print("Prim's MST:", prim_mst(graph, 5))
print("Kruskal's MST:", kruskal_mst(edges, 5))
```

## Prim's vs Kruskal's Comparison

| Feature | Prim's | Kruskal's |
|---------|--------|-----------|
| Approach | Grow single tree | Forest merge |
| Data Structure | Priority queue | Union-Find |
| Edge consideration | Adjacent edges only | All edges |
| Time (matrix) | O(V^2) | O(E log E) |
| Time (list + heap) | O(E log V) | O(E log E) |
| Better for | Dense graphs | Sparse graphs |
| Starting point | Single vertex | Any edge |

## Complexity Analysis

| Algorithm | Time Complexity | Space |
|-----------|-----------------|-------|
| Prim's (matrix) | O(V^2) | O(V) |
| Prim's (heap) | O(E log V) | O(V) |
| Kruskal's | O(E log E) | O(V) |

## Applications of MST

1. **Network Design** - Minimum cost to connect all nodes
2. **Cluster Analysis** - Grouping data points
3. **Image Segmentation**
4. **Circuit Design** - Minimize wire length
5. **Approximation Algorithms** - TSP approximation

## Important Points

> **MST has exactly V-1 edges**

> **Prim's grows from single vertex, Kruskal's sorts all edges**

> **Union-Find with path compression and rank: O(alpha(n)) per operation**

> **Cut property: Minimum edge crossing any cut is in MST**

> **MST is unique if all edge weights are distinct**

## Previous Year Questions

> **UGC-NET June 2023**: Minimum Spanning Tree of a graph with V vertices has how many edges?
>
> **Solution**: **V - 1** edges

> **UGC-NET Dec 2022**: Which data structure is used in Kruskal's algorithm to detect cycles?
>
> **Solution**: **Union-Find (Disjoint Set Union)**

> **UGC-NET June 2022**: Time complexity of Prim's algorithm with adjacency matrix is:
>
> **Solution**: **O(V^2)**

> **UGC-NET Dec 2021**: Kruskal's algorithm is based on which approach?
>
> **Solution**: **Greedy approach** (always picks minimum weight edge)

---

*Add your own notes below:*
