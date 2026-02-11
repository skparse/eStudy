---
title: Graph Traversals
lastUpdated: 2024-01-15
---

# Graph Traversals

## Introduction

Graph traversal means visiting all vertices in a graph systematically. Two main approaches:
1. **BFS** (Breadth-First Search) - Level by level
2. **DFS** (Depth-First Search) - As deep as possible first

## Breadth-First Search (BFS)

BFS explores vertices level by level using a **queue**.

```
Graph:           BFS from vertex 0:
    0 --- 1
    |     |      Level 0: 0
    2 --- 3      Level 1: 1, 2
                 Level 2: 3

BFS Order: 0 -> 1 -> 2 -> 3
```

### BFS Algorithm

```
1. Start from source vertex, mark visited, enqueue
2. While queue is not empty:
   a. Dequeue vertex v
   b. For each unvisited neighbor u of v:
      - Mark u as visited
      - Enqueue u
```

### BFS Implementation

```c
#include <stdio.h>
#include <stdlib.h>

#define V 6

int adjMatrix[V][V];
int visited[V];

void BFS(int start) {
    int queue[V];
    int front = 0, rear = 0;

    // Initialize visited array
    for (int i = 0; i < V; i++)
        visited[i] = 0;

    // Enqueue start vertex
    visited[start] = 1;
    queue[rear++] = start;

    printf("BFS Traversal: ");

    while (front < rear) {
        int current = queue[front++];
        printf("%d ", current);

        // Visit all adjacent vertices
        for (int i = 0; i < V; i++) {
            if (adjMatrix[current][i] && !visited[i]) {
                visited[i] = 1;
                queue[rear++] = i;
            }
        }
    }
    printf("\n");
}

// BFS with Adjacency List
struct Node {
    int vertex;
    struct Node* next;
};

struct Node* adjList[V];

void BFS_List(int start) {
    int queue[V];
    int front = 0, rear = 0;

    for (int i = 0; i < V; i++)
        visited[i] = 0;

    visited[start] = 1;
    queue[rear++] = start;

    while (front < rear) {
        int current = queue[front++];
        printf("%d ", current);

        struct Node* temp = adjList[current];
        while (temp) {
            int adj = temp->vertex;
            if (!visited[adj]) {
                visited[adj] = 1;
                queue[rear++] = adj;
            }
            temp = temp->next;
        }
    }
}
```

### BFS Step-by-Step Trace

```
Graph:
        0
       /|\
      1 2 3
      |/  |
      4   5

BFS from 0:

Step 1: Start at 0
        Queue: [0]  Visited: {0}
        Output: 0

Step 2: Dequeue 0, enqueue neighbors 1,2,3
        Queue: [1,2,3]  Visited: {0,1,2,3}
        Output: 0, 1

Step 3: Dequeue 1, enqueue unvisited neighbor 4
        Queue: [2,3,4]  Visited: {0,1,2,3,4}
        Output: 0, 1, 2

Step 4: Dequeue 2, neighbor 4 already visited
        Queue: [3,4]
        Output: 0, 1, 2, 3

Step 5: Dequeue 3, enqueue neighbor 5
        Queue: [4,5]  Visited: {0,1,2,3,4,5}
        Output: 0, 1, 2, 3, 4

Step 6: Dequeue 4, no unvisited neighbors
        Queue: [5]
        Output: 0, 1, 2, 3, 4, 5

Step 7: Dequeue 5, no unvisited neighbors
        Queue: []

Final BFS: 0 -> 1 -> 2 -> 3 -> 4 -> 5
```

## Depth-First Search (DFS)

DFS explores as deep as possible before backtracking. Uses **stack** (or recursion).

```
Graph:           DFS from vertex 0:
    0 --- 1
    |     |      Go deep: 0 -> 1 -> 3 -> 2
    2 --- 3      Backtrack when stuck

DFS Order: 0 -> 1 -> 3 -> 2
```

### DFS Algorithm

```
Recursive:
1. Mark current vertex as visited
2. For each unvisited neighbor:
   - Recursively call DFS

Iterative (with stack):
1. Push start vertex
2. While stack not empty:
   a. Pop vertex v
   b. If not visited, mark visited and process
   c. Push all unvisited neighbors
```

### DFS Implementation

```c
// Recursive DFS
void DFS_recursive(int v) {
    visited[v] = 1;
    printf("%d ", v);

    for (int i = 0; i < V; i++) {
        if (adjMatrix[v][i] && !visited[i]) {
            DFS_recursive(i);
        }
    }
}

// Iterative DFS
void DFS_iterative(int start) {
    int stack[V];
    int top = -1;

    for (int i = 0; i < V; i++)
        visited[i] = 0;

    stack[++top] = start;

    printf("DFS Traversal: ");

    while (top >= 0) {
        int current = stack[top--];

        if (!visited[current]) {
            visited[current] = 1;
            printf("%d ", current);

            // Push neighbors in reverse order for consistent ordering
            for (int i = V - 1; i >= 0; i--) {
                if (adjMatrix[current][i] && !visited[i]) {
                    stack[++top] = i;
                }
            }
        }
    }
    printf("\n");
}

// DFS with Adjacency List
void DFS_List(int v) {
    visited[v] = 1;
    printf("%d ", v);

    struct Node* temp = adjList[v];
    while (temp) {
        if (!visited[temp->vertex]) {
            DFS_List(temp->vertex);
        }
        temp = temp->next;
    }
}
```

### DFS Step-by-Step Trace

```
Graph:
        0
       /|\
      1 2 3
      |/  |
      4   5

DFS from 0 (recursive):

Call DFS(0):
    Visit 0, neighbors: 1,2,3
    Call DFS(1):
        Visit 1, neighbors: 0,4
        Call DFS(4):
            Visit 4, neighbors: 1,2
            2 unvisited, Call DFS(2):
                Visit 2, neighbors: 0,4
                All visited, return
            Return from DFS(4)
        Return from DFS(1)
    Call DFS(3):
        Visit 3, neighbors: 0,5
        Call DFS(5):
            Visit 5, neighbors: 3
            All visited, return
        Return from DFS(3)
    Return from DFS(0)

DFS Order: 0 -> 1 -> 4 -> 2 -> 3 -> 5
```

## Python Implementation

```python
from collections import deque, defaultdict

class Graph:
    def __init__(self):
        self.graph = defaultdict(list)

    def add_edge(self, u, v):
        self.graph[u].append(v)
        self.graph[v].append(u)  # For undirected graph

    def bfs(self, start):
        visited = set()
        queue = deque([start])
        visited.add(start)
        result = []

        while queue:
            vertex = queue.popleft()
            result.append(vertex)

            for neighbor in self.graph[vertex]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)

        return result

    def dfs_recursive(self, start, visited=None):
        if visited is None:
            visited = set()

        visited.add(start)
        result = [start]

        for neighbor in self.graph[start]:
            if neighbor not in visited:
                result.extend(self.dfs_recursive(neighbor, visited))

        return result

    def dfs_iterative(self, start):
        visited = set()
        stack = [start]
        result = []

        while stack:
            vertex = stack.pop()
            if vertex not in visited:
                visited.add(vertex)
                result.append(vertex)
                # Add neighbors in reverse for consistent ordering
                stack.extend(reversed(self.graph[vertex]))

        return result

# Usage
g = Graph()
g.add_edge(0, 1)
g.add_edge(0, 2)
g.add_edge(1, 2)
g.add_edge(2, 3)

print("BFS:", g.bfs(0))        # [0, 1, 2, 3]
print("DFS:", g.dfs_iterative(0))  # [0, 1, 2, 3]
```

## Applications of BFS

### 1. Shortest Path in Unweighted Graph

```c
void shortestPath(int src, int dest) {
    int dist[V], parent[V];
    int queue[V];
    int front = 0, rear = 0;

    for (int i = 0; i < V; i++) {
        dist[i] = -1;
        parent[i] = -1;
    }

    dist[src] = 0;
    queue[rear++] = src;

    while (front < rear) {
        int u = queue[front++];

        for (int v = 0; v < V; v++) {
            if (adjMatrix[u][v] && dist[v] == -1) {
                dist[v] = dist[u] + 1;
                parent[v] = u;
                queue[rear++] = v;
            }
        }
    }

    // Print path
    printf("Shortest distance: %d\n", dist[dest]);
}
```

### 2. Connected Components

```c
void findConnectedComponents() {
    int numComponents = 0;

    for (int i = 0; i < V; i++)
        visited[i] = 0;

    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            printf("Component %d: ", ++numComponents);
            BFS(i);
        }
    }
}
```

### 3. Bipartite Check

```c
int isBipartite(int src) {
    int color[V];
    for (int i = 0; i < V; i++)
        color[i] = -1;

    int queue[V];
    int front = 0, rear = 0;

    color[src] = 0;
    queue[rear++] = src;

    while (front < rear) {
        int u = queue[front++];

        for (int v = 0; v < V; v++) {
            if (adjMatrix[u][v]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    queue[rear++] = v;
                } else if (color[v] == color[u]) {
                    return 0;  // Not bipartite
                }
            }
        }
    }
    return 1;  // Bipartite
}
```

## Applications of DFS

### 1. Cycle Detection (Undirected Graph)

```c
int hasCycle_DFS(int v, int parent) {
    visited[v] = 1;

    for (int i = 0; i < V; i++) {
        if (adjMatrix[v][i]) {
            if (!visited[i]) {
                if (hasCycle_DFS(i, v))
                    return 1;
            } else if (i != parent) {
                return 1;  // Cycle found
            }
        }
    }
    return 0;
}
```

### 2. Cycle Detection (Directed Graph)

```c
// Uses colors: 0=white(unvisited), 1=gray(in progress), 2=black(done)
int hasCycle_Directed(int v, int color[]) {
    color[v] = 1;  // Gray

    for (int i = 0; i < V; i++) {
        if (adjMatrix[v][i]) {
            if (color[i] == 1)  // Back edge to gray vertex
                return 1;
            if (color[i] == 0 && hasCycle_Directed(i, color))
                return 1;
        }
    }

    color[v] = 2;  // Black
    return 0;
}
```

### 3. Topological Sort

Order vertices in DAG so that for every edge (u,v), u comes before v.

```c
void topologicalSort_DFS(int v, int stack[], int* top) {
    visited[v] = 1;

    for (int i = 0; i < V; i++) {
        if (adjMatrix[v][i] && !visited[i]) {
            topologicalSort_DFS(i, stack, top);
        }
    }

    stack[(*top)++] = v;  // Push after processing all descendants
}

void topologicalSort() {
    int stack[V];
    int top = 0;

    for (int i = 0; i < V; i++)
        visited[i] = 0;

    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            topologicalSort_DFS(i, stack, &top);
        }
    }

    // Print in reverse order
    printf("Topological Order: ");
    for (int i = top - 1; i >= 0; i--) {
        printf("%d ", stack[i]);
    }
}
```

### Topological Sort Using BFS (Kahn's Algorithm)

```c
void topologicalSort_BFS() {
    int inDegree[V] = {0};
    int queue[V];
    int front = 0, rear = 0;

    // Calculate in-degrees
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (adjMatrix[j][i])
                inDegree[i]++;
        }
    }

    // Enqueue vertices with 0 in-degree
    for (int i = 0; i < V; i++) {
        if (inDegree[i] == 0)
            queue[rear++] = i;
    }

    int count = 0;
    printf("Topological Order: ");

    while (front < rear) {
        int u = queue[front++];
        printf("%d ", u);
        count++;

        for (int v = 0; v < V; v++) {
            if (adjMatrix[u][v]) {
                inDegree[v]--;
                if (inDegree[v] == 0)
                    queue[rear++] = v;
            }
        }
    }

    if (count != V) {
        printf("\nGraph has cycle - topological sort not possible");
    }
}
```

## BFS vs DFS Comparison

| Feature | BFS | DFS |
|---------|-----|-----|
| Data Structure | Queue | Stack (or recursion) |
| Approach | Level by level | Depth first |
| Shortest Path (unweighted) | Finds | Not guaranteed |
| Space Complexity | O(V) for queue | O(V) for stack |
| Applications | Shortest path, level order | Cycle detection, topological sort |
| Connected Components | Yes | Yes |

## Complexity Analysis

| Algorithm | Time (Matrix) | Time (List) | Space |
|-----------|---------------|-------------|-------|
| BFS | O(V^2) | O(V + E) | O(V) |
| DFS | O(V^2) | O(V + E) | O(V) |

## Important Points

> **BFS uses Queue, DFS uses Stack**

> **BFS gives shortest path in unweighted graphs**

> **DFS is better for cycle detection and topological sort**

> **Both visit each vertex and edge once: O(V + E)**

> **Topological sort only exists for DAGs**

## Previous Year Questions

> **UGC-NET June 2023**: Which data structure is used in BFS?
>
> **Solution**: **Queue**

> **UGC-NET Dec 2022**: Time complexity of BFS with adjacency list is:
>
> **Solution**: **O(V + E)**

> **UGC-NET June 2022**: Which traversal gives shortest path in unweighted graph?
>
> **Solution**: **BFS**

> **UGC-NET Dec 2021**: Topological sorting is possible for which type of graph?
>
> **Solution**: **Directed Acyclic Graph (DAG)**

---

*Add your own notes below:*
