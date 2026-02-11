---
title: Shortest Path Algorithms
lastUpdated: 2024-01-15
---

# Shortest Path Algorithms

## Introduction

Shortest path algorithms find the minimum cost path between vertices in a weighted graph.

```
Weighted Graph:
     2
  A ----- B
  |       |
 4|       |3
  |   1   |
  C ----- D

Shortest path A to D:
- A -> B -> D = 2 + 3 = 5
- A -> C -> D = 4 + 1 = 5
Both paths have same cost = 5
```

## Algorithm Overview

| Algorithm | Type | Negative Weights | Time Complexity |
|-----------|------|------------------|-----------------|
| Dijkstra | Single source | No | O(V^2) or O(E log V) |
| Bellman-Ford | Single source | Yes | O(VE) |
| Floyd-Warshall | All pairs | Yes | O(V^3) |
| A* | Single source | No | O(E) heuristic |

## Dijkstra's Algorithm

Finds shortest path from a **single source** to all other vertices. **Cannot handle negative weights**.

### Algorithm

```
1. Initialize distances: dist[src] = 0, dist[others] = infinity
2. Create set of unvisited vertices
3. While unvisited set is not empty:
   a. Pick vertex u with minimum distance
   b. Mark u as visited
   c. For each neighbor v of u:
      - If dist[u] + weight(u,v) < dist[v]:
        - Update dist[v] = dist[u] + weight(u,v)
```

### Implementation (Adjacency Matrix)

```c
#include <stdio.h>
#include <limits.h>

#define V 5
#define INF INT_MAX

int minDistance(int dist[], int visited[]) {
    int min = INF, minIndex;

    for (int v = 0; v < V; v++) {
        if (!visited[v] && dist[v] <= min) {
            min = dist[v];
            minIndex = v;
        }
    }
    return minIndex;
}

void dijkstra(int graph[V][V], int src) {
    int dist[V];      // Shortest distance from src
    int visited[V];   // Track visited vertices
    int parent[V];    // To reconstruct path

    // Initialize
    for (int i = 0; i < V; i++) {
        dist[i] = INF;
        visited[i] = 0;
        parent[i] = -1;
    }

    dist[src] = 0;

    // Find shortest path for all vertices
    for (int count = 0; count < V - 1; count++) {
        int u = minDistance(dist, visited);
        visited[u] = 1;

        // Update distances of adjacent vertices
        for (int v = 0; v < V; v++) {
            if (!visited[v] &&
                graph[u][v] &&
                dist[u] != INF &&
                dist[u] + graph[u][v] < dist[v]) {

                dist[v] = dist[u] + graph[u][v];
                parent[v] = u;
            }
        }
    }

    // Print results
    printf("Vertex\tDistance\n");
    for (int i = 0; i < V; i++) {
        printf("%d\t%d\n", i, dist[i]);
    }
}
```

### Dijkstra with Priority Queue (Efficient)

```c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int vertex;
    int distance;
} HeapNode;

typedef struct {
    HeapNode* arr;
    int size;
    int capacity;
    int* pos;  // Position of vertex in heap
} MinHeap;

// ... (heap operations: createHeap, insert, extractMin, decreaseKey)

void dijkstraPQ(int** graph, int V, int src) {
    int* dist = (int*)malloc(V * sizeof(int));
    MinHeap* heap = createHeap(V);

    for (int v = 0; v < V; v++) {
        dist[v] = INF;
        heap->arr[v] = (HeapNode){v, dist[v]};
        heap->pos[v] = v;
    }

    dist[src] = 0;
    decreaseKey(heap, src, dist[src]);
    heap->size = V;

    while (heap->size > 0) {
        HeapNode minNode = extractMin(heap);
        int u = minNode.vertex;

        for (int v = 0; v < V; v++) {
            if (graph[u][v] && heap->pos[v] < heap->size) {
                if (dist[u] + graph[u][v] < dist[v]) {
                    dist[v] = dist[u] + graph[u][v];
                    decreaseKey(heap, v, dist[v]);
                }
            }
        }
    }
}
```

### Dijkstra Step-by-Step Trace

```
Graph:
        0 ---(4)--- 1
        |          /|
       (1)      (2) (3)
        |      /    |
        2 --(3)---- 3

Source = 0

Initial:
dist[] = [0, INF, INF, INF]
visited[] = [F, F, F, F]

Iteration 1: Pick u=0 (min distance)
- visited[0] = T
- Update neighbors:
  - dist[1] = min(INF, 0+4) = 4
  - dist[2] = min(INF, 0+1) = 1
dist[] = [0, 4, 1, INF]

Iteration 2: Pick u=2 (distance 1)
- visited[2] = T
- Update neighbors:
  - dist[1] = min(4, 1+2) = 3
  - dist[3] = min(INF, 1+3) = 4
dist[] = [0, 3, 1, 4]

Iteration 3: Pick u=1 (distance 3)
- visited[1] = T
- Update neighbors:
  - dist[3] = min(4, 3+3) = 4 (no change)
dist[] = [0, 3, 1, 4]

Iteration 4: Pick u=3 (distance 4)
- visited[3] = T
- All neighbors visited

Final distances from 0:
- To 0: 0
- To 1: 3 (via 0->2->1)
- To 2: 1 (via 0->2)
- To 3: 4 (via 0->2->3)
```

## Bellman-Ford Algorithm

Finds shortest path from single source. **Handles negative weights** and detects negative cycles.

### Algorithm

```
1. Initialize dist[src] = 0, dist[others] = infinity
2. Repeat V-1 times:
   - For each edge (u, v) with weight w:
     - If dist[u] + w < dist[v]:
       - dist[v] = dist[u] + w
3. Check for negative cycles:
   - For each edge (u, v) with weight w:
     - If dist[u] + w < dist[v]:
       - Negative cycle exists
```

### Implementation

```c
#include <stdio.h>
#include <limits.h>

#define V 5
#define E 8
#define INF INT_MAX

struct Edge {
    int src, dest, weight;
};

void bellmanFord(struct Edge edges[], int V, int E, int src) {
    int dist[V];

    // Initialize
    for (int i = 0; i < V; i++)
        dist[i] = INF;
    dist[src] = 0;

    // Relax all edges V-1 times
    for (int i = 1; i < V; i++) {
        for (int j = 0; j < E; j++) {
            int u = edges[j].src;
            int v = edges[j].dest;
            int w = edges[j].weight;

            if (dist[u] != INF && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }

    // Check for negative cycles
    for (int j = 0; j < E; j++) {
        int u = edges[j].src;
        int v = edges[j].dest;
        int w = edges[j].weight;

        if (dist[u] != INF && dist[u] + w < dist[v]) {
            printf("Graph contains negative cycle\n");
            return;
        }
    }

    // Print distances
    printf("Vertex\tDistance\n");
    for (int i = 0; i < V; i++) {
        printf("%d\t%d\n", i, dist[i]);
    }
}
```

### Bellman-Ford Trace

```
Graph with negative edge:
    0 ---(6)---> 1
    |            |
   (7)         (-3)
    |            v
    v            2
    3 <---(9)---

Edges: (0,1,6), (0,3,7), (1,2,-3), (2,3,9)
Source = 0

Initial: dist[] = [0, INF, INF, INF]

Iteration 1:
- Edge (0,1,6): dist[1] = 0+6 = 6
- Edge (0,3,7): dist[3] = 0+7 = 7
- Edge (1,2,-3): dist[2] = 6+(-3) = 3
- Edge (2,3,9): dist[3] = min(7, 3+9) = 7
dist[] = [0, 6, 3, 7]

Iterations 2-3: No changes (converged)

No negative cycles detected.
```

## Floyd-Warshall Algorithm

Finds shortest paths between **all pairs** of vertices. **Handles negative weights**.

### Algorithm

```
1. Initialize dist[][] with direct edge weights
2. For each intermediate vertex k:
   - For each pair (i, j):
     - dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
```

### Implementation

```c
#include <stdio.h>

#define V 4
#define INF 99999

void floydWarshall(int graph[V][V]) {
    int dist[V][V];

    // Initialize distance matrix
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            dist[i][j] = graph[i][j];

    // Consider each vertex as intermediate
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }

    // Check for negative cycles (diagonal < 0)
    for (int i = 0; i < V; i++) {
        if (dist[i][i] < 0) {
            printf("Negative cycle detected\n");
            return;
        }
    }

    // Print result
    printf("Shortest distances:\n");
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (dist[i][j] == INF)
                printf("%7s", "INF");
            else
                printf("%7d", dist[i][j]);
        }
        printf("\n");
    }
}
```

### Floyd-Warshall Trace

```
Initial Graph (dist matrix):
      0    1    2    3
0 [   0    3  INF    7  ]
1 [   8    0    2  INF  ]
2 [   5  INF    0    1  ]
3 [   2  INF  INF    0  ]

k=0 (via vertex 0):
- dist[1][3] = min(INF, dist[1][0]+dist[0][3]) = min(INF, 8+7) = 15
- dist[2][1] = min(INF, dist[2][0]+dist[0][1]) = min(INF, 5+3) = 8
- dist[3][1] = min(INF, dist[3][0]+dist[0][1]) = min(INF, 2+3) = 5

k=1 (via vertex 1):
- dist[0][2] = min(INF, 3+2) = 5
- dist[3][2] = min(INF, 5+2) = 7

k=2 (via vertex 2):
- dist[0][3] = min(7, 5+1) = 6
- dist[1][3] = min(15, 2+1) = 3

k=3 (via vertex 3):
- dist[1][0] = min(8, 3+2) = 5
- etc.

Final dist matrix:
      0    1    2    3
0 [   0    3    5    6  ]
1 [   5    0    2    3  ]
2 [   3    6    0    1  ]
3 [   2    5    7    0  ]
```

## Python Implementation

```python
import heapq
from collections import defaultdict

# Dijkstra with Priority Queue
def dijkstra(graph, source, V):
    dist = [float('inf')] * V
    dist[source] = 0
    pq = [(0, source)]  # (distance, vertex)

    while pq:
        d, u = heapq.heappop(pq)

        if d > dist[u]:
            continue

        for v, weight in graph[u]:
            if dist[u] + weight < dist[v]:
                dist[v] = dist[u] + weight
                heapq.heappush(pq, (dist[v], v))

    return dist

# Bellman-Ford
def bellman_ford(edges, V, source):
    dist = [float('inf')] * V
    dist[source] = 0

    # Relax V-1 times
    for _ in range(V - 1):
        for u, v, w in edges:
            if dist[u] != float('inf') and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w

    # Check negative cycle
    for u, v, w in edges:
        if dist[u] != float('inf') and dist[u] + w < dist[v]:
            return None  # Negative cycle

    return dist

# Floyd-Warshall
def floyd_warshall(graph, V):
    dist = [[float('inf')] * V for _ in range(V)]

    # Initialize
    for i in range(V):
        dist[i][i] = 0
        for j, w in graph[i]:
            dist[i][j] = w

    # DP
    for k in range(V):
        for i in range(V):
            for j in range(V):
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])

    return dist

# Example usage
graph = defaultdict(list)
graph[0] = [(1, 4), (2, 1)]
graph[1] = [(3, 1)]
graph[2] = [(1, 2), (3, 5)]
graph[3] = []

print("Dijkstra:", dijkstra(graph, 0, 4))
```

## A* Algorithm (Brief Overview)

Informed search using heuristic function.

```
f(n) = g(n) + h(n)

where:
- g(n) = actual cost from start to n
- h(n) = heuristic estimate from n to goal

Priority queue ordered by f(n)
```

## Comparison Summary

| Feature | Dijkstra | Bellman-Ford | Floyd-Warshall |
|---------|----------|--------------|----------------|
| Type | Single source | Single source | All pairs |
| Negative weights | No | Yes | Yes |
| Negative cycles | No | Detects | Detects |
| Time | O(V^2) or O(E log V) | O(VE) | O(V^3) |
| Space | O(V) | O(V) | O(V^2) |
| Best for | Dense, no neg | Neg weights | All pairs |

## Important Points

> **Dijkstra fails with negative weights**

> **Bellman-Ford can detect negative cycles**

> **Floyd-Warshall uses dynamic programming**

> **For sparse graphs, Dijkstra with heap is O(E log V)**

> **A* is optimal when heuristic is admissible**

## Previous Year Questions

> **UGC-NET June 2023**: Which algorithm cannot handle negative edge weights?
>
> **Solution**: **Dijkstra's Algorithm**

> **UGC-NET Dec 2022**: Time complexity of Floyd-Warshall algorithm is:
>
> **Solution**: **O(V^3)**

> **UGC-NET June 2022**: Bellman-Ford algorithm runs for how many iterations?
>
> **Solution**: **V-1 iterations** (plus 1 more to detect negative cycles)

> **UGC-NET Dec 2021**: Which algorithm finds shortest path between all pairs of vertices?
>
> **Solution**: **Floyd-Warshall Algorithm**

---

*Add your own notes below:*
