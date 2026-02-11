---
title: Graph Representations
lastUpdated: 2024-01-15
---

# Graph Representations

## Introduction to Graphs

A **graph** G = (V, E) consists of:
- **V**: Set of vertices (nodes)
- **E**: Set of edges connecting vertices

```
Graph Example:

    (0)-----(1)
     |  \    |
     |   \   |
     |    \  |
    (3)----(2)

V = {0, 1, 2, 3}
E = {(0,1), (0,2), (0,3), (1,2), (2,3)}
```

## Types of Graphs

### 1. Undirected Graph
Edges have no direction.

```
    A --- B
    |     |
    C --- D

Edge (A,B) = Edge (B,A)
```

### 2. Directed Graph (Digraph)
Edges have direction (arrows).

```
    A ---> B
    |      |
    v      v
    C ---> D

Edge (A,B) != Edge (B,A)
```

### 3. Weighted Graph
Edges have associated weights/costs.

```
    A ---5--- B
    |         |
    2         3
    |         |
    C ---1--- D
```

### 4. Other Types

| Type | Description |
|------|-------------|
| Complete Graph | Every vertex connected to every other |
| Bipartite Graph | Vertices divisible into two disjoint sets |
| Connected Graph | Path exists between every pair of vertices |
| Cyclic/Acyclic | Contains/doesn't contain cycles |
| Tree | Connected acyclic graph |
| DAG | Directed Acyclic Graph |

## Graph Representations

### 1. Adjacency Matrix

A 2D array where `matrix[i][j] = 1` if edge exists from vertex i to j.

```
Graph:
    0 --- 1
    |  \  |
    3 --- 2

Adjacency Matrix:
      0  1  2  3
   +-------------+
 0 |  0  1  1  1 |
 1 |  1  0  1  0 |
 2 |  1  1  0  1 |
 3 |  1  0  1  0 |
   +-------------+

For undirected graph: matrix[i][j] = matrix[j][i] (symmetric)
```

**Weighted Graph Matrix:**
```
      0  1  2  3
   +-------------+
 0 |  0  5  3  2 |
 1 |  5  0  1  - |
 2 |  3  1  0  4 |
 3 |  2  -  4  0 |
   +-------------+

- (or infinity) indicates no edge
```

```c
#define V 4
int graph[V][V];

// Initialize
void initGraph() {
    for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
            graph[i][j] = 0;
}

// Add edge (undirected)
void addEdge(int u, int v) {
    graph[u][v] = 1;
    graph[v][u] = 1;
}

// Add weighted edge
void addWeightedEdge(int u, int v, int weight) {
    graph[u][v] = weight;
    graph[v][u] = weight;
}

// Check if edge exists
int hasEdge(int u, int v) {
    return graph[u][v] != 0;
}

// Print adjacency matrix
void printGraph() {
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            printf("%d ", graph[i][j]);
        }
        printf("\n");
    }
}
```

### 2. Adjacency List

Array of linked lists. Each vertex has a list of adjacent vertices.

```
Graph:
    0 --- 1
    |  \  |
    3 --- 2

Adjacency List:
0 -> [1] -> [2] -> [3] -> NULL
1 -> [0] -> [2] -> NULL
2 -> [0] -> [1] -> [3] -> NULL
3 -> [0] -> [2] -> NULL
```

```c
#include <stdio.h>
#include <stdlib.h>

#define V 4

struct Node {
    int vertex;
    int weight;  // For weighted graphs
    struct Node* next;
};

struct Node* adjList[V];

void initGraph() {
    for (int i = 0; i < V; i++)
        adjList[i] = NULL;
}

struct Node* createNode(int v, int w) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->vertex = v;
    newNode->weight = w;
    newNode->next = NULL;
    return newNode;
}

// Add edge (undirected)
void addEdge(int u, int v, int weight) {
    // Add v to u's list
    struct Node* newNode = createNode(v, weight);
    newNode->next = adjList[u];
    adjList[u] = newNode;

    // Add u to v's list (for undirected)
    newNode = createNode(u, weight);
    newNode->next = adjList[v];
    adjList[v] = newNode;
}

// Print adjacency list
void printGraph() {
    for (int i = 0; i < V; i++) {
        printf("%d: ", i);
        struct Node* temp = adjList[i];
        while (temp) {
            printf("%d(%d) -> ", temp->vertex, temp->weight);
            temp = temp->next;
        }
        printf("NULL\n");
    }
}
```

### 3. Incidence Matrix

Rows represent vertices, columns represent edges.

```
Graph:
    0 --- 1
    |  \  |
    3 --- 2

Edges: e1(0,1), e2(0,2), e3(0,3), e4(1,2), e5(2,3)

Incidence Matrix:
      e1  e2  e3  e4  e5
   +--------------------+
 0 |  1   1   1   0   0 |
 1 |  1   0   0   1   0 |
 2 |  0   1   0   1   1 |
 3 |  0   0   1   0   1 |
   +--------------------+

For directed graph: 1 for outgoing, -1 for incoming edge
```

### 4. Edge List

Simple list of all edges.

```
Graph:
    0 --- 1
    |  \  |
    3 --- 2

Edge List:
[(0,1), (0,2), (0,3), (1,2), (2,3)]

With weights:
[(0,1,5), (0,2,3), (0,3,2), (1,2,1), (2,3,4)]
```

```c
struct Edge {
    int src;
    int dest;
    int weight;
};

struct Edge edges[100];
int numEdges = 0;

void addEdge(int u, int v, int w) {
    edges[numEdges].src = u;
    edges[numEdges].dest = v;
    edges[numEdges].weight = w;
    numEdges++;
}
```

## Python Implementation

```python
# Adjacency Matrix
class GraphMatrix:
    def __init__(self, num_vertices):
        self.V = num_vertices
        self.graph = [[0] * num_vertices for _ in range(num_vertices)]

    def add_edge(self, u, v, weight=1):
        self.graph[u][v] = weight
        self.graph[v][u] = weight  # For undirected

    def has_edge(self, u, v):
        return self.graph[u][v] != 0

    def get_neighbors(self, v):
        return [i for i in range(self.V) if self.graph[v][i] != 0]

    def print_graph(self):
        for row in self.graph:
            print(row)

# Adjacency List
from collections import defaultdict

class GraphList:
    def __init__(self):
        self.graph = defaultdict(list)

    def add_edge(self, u, v, weight=1):
        self.graph[u].append((v, weight))
        self.graph[v].append((u, weight))  # For undirected

    def get_neighbors(self, v):
        return self.graph[v]

    def print_graph(self):
        for vertex in self.graph:
            print(f"{vertex}: {self.graph[vertex]}")

# Edge List
class GraphEdgeList:
    def __init__(self):
        self.edges = []
        self.vertices = set()

    def add_edge(self, u, v, weight=1):
        self.edges.append((u, v, weight))
        self.vertices.add(u)
        self.vertices.add(v)

    def print_graph(self):
        for edge in self.edges:
            print(f"({edge[0]}, {edge[1]}) - weight: {edge[2]}")

# Using NetworkX library
import networkx as nx

G = nx.Graph()  # Undirected
# G = nx.DiGraph()  # Directed

G.add_edge(0, 1, weight=5)
G.add_edge(0, 2, weight=3)
G.add_edge(1, 2, weight=1)

print(list(G.neighbors(0)))  # [1, 2]
print(nx.adjacency_matrix(G).todense())
```

## Comparison of Representations

| Representation | Space | Check Edge | List Neighbors | Add Edge |
|----------------|-------|------------|----------------|----------|
| Adjacency Matrix | O(V^2) | O(1) | O(V) | O(1) |
| Adjacency List | O(V + E) | O(degree) | O(degree) | O(1) |
| Incidence Matrix | O(V * E) | O(E) | O(E) | O(V * E) |
| Edge List | O(E) | O(E) | O(E) | O(1) |

## When to Use Which?

### Adjacency Matrix
**Best for:**
- Dense graphs (E close to V^2)
- Frequent edge existence checks
- Weighted graphs
- Small graphs

**Drawbacks:**
- Wastes space for sparse graphs
- O(V) to find all neighbors

### Adjacency List
**Best for:**
- Sparse graphs (E << V^2)
- Most graph algorithms (BFS, DFS)
- Memory-constrained systems
- Large graphs

**Drawbacks:**
- O(degree) edge lookup
- Slightly more complex implementation

## Graph Properties Formulas

| Property | Undirected | Directed |
|----------|------------|----------|
| Max edges | V(V-1)/2 | V(V-1) |
| Sum of degrees | 2E | Sum(in) = Sum(out) = E |
| Complete graph edges | V(V-1)/2 | V(V-1) |
| Tree edges | V - 1 | V - 1 |

## Important Concepts

### Degree of Vertex

```
Undirected Graph:
degree(v) = number of edges incident on v

Directed Graph:
in-degree(v) = number of incoming edges
out-degree(v) = number of outgoing edges
degree(v) = in-degree + out-degree

Example:
    A ---> B
    |      |
    v      v
    C ---> D

in-degree(A) = 0, out-degree(A) = 2
in-degree(D) = 2, out-degree(D) = 0
```

### Path and Cycle

```
Path: Sequence of vertices where each adjacent pair is connected
Simple Path: No vertex repeated
Cycle: Path starting and ending at same vertex
Simple Cycle: No vertex repeated except start/end

Example Path: A -> B -> D
Example Cycle: A -> B -> C -> A
```

### Connectivity

```
Connected Graph (Undirected):
Path exists between every pair of vertices

Strongly Connected (Directed):
Path exists in both directions between every pair

Weakly Connected (Directed):
Connected when direction ignored
```

## Space Complexity Analysis

```
For graph with V vertices and E edges:

Dense Graph: E = O(V^2)
Sparse Graph: E = O(V)

Adjacency Matrix: Always O(V^2)
Adjacency List: O(V + E)

Example:
V = 1000 vertices

Dense (E = 500,000):
- Matrix: 1,000,000 entries
- List: ~501,000 entries

Sparse (E = 5,000):
- Matrix: 1,000,000 entries
- List: ~6,000 entries

For sparse graphs, adjacency list is much better!
```

## Important Points

> **Adjacency Matrix is symmetric for undirected graphs**

> **Diagonal elements are 0 for simple graphs (no self-loops)**

> **Adjacency List is preferred for most applications**

> **Sum of all degrees = 2 * number of edges (Handshaking Lemma)**

## Previous Year Questions

> **UGC-NET June 2023**: Space complexity of adjacency matrix for a graph with n vertices is:
>
> **Solution**: **O(n^2)**

> **UGC-NET Dec 2022**: Which representation is best for sparse graphs?
>
> **Solution**: **Adjacency List** - O(V + E) space

> **UGC-NET June 2022**: Time to check if edge (u,v) exists in adjacency matrix:
>
> **Solution**: **O(1)** - Direct array access

> **UGC-NET Dec 2021**: In a directed graph with n vertices, maximum number of edges is:
>
> **Solution**: **n(n-1)** (or n^2 if self-loops allowed)

---

*Add your own notes below:*
