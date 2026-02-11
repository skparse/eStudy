---
title: Graph Algorithms
lastUpdated: 2024-01-15
---

# Graph Algorithms

## Graph Traversal Algorithms

### Breadth-First Search (BFS)

Explores vertices level by level using a **queue**.

```
BFS(G, start):
    create queue Q
    mark start as visited
    Q.enqueue(start)

    while Q is not empty:
        v = Q.dequeue()
        process(v)
        for each neighbor u of v:
            if u is not visited:
                mark u as visited
                Q.enqueue(u)
```

**Properties:**
- Time: O(V + E)
- Space: O(V)
- Finds shortest path (unweighted)
- Produces BFS tree

**Example:**
```
Graph:          BFS from A:
  A---B         Visit order: A, B, C, D, E, F
  |\ /|
  | X |         BFS Tree:
  |/ \|             A
  C---D            /|\
   \ /            B C D
    E              \|/
    |               E
    F               |
                    F
```

### Depth-First Search (DFS)

Explores as deep as possible using a **stack** (or recursion).

```
DFS(G, start):
    mark start as visited
    process(start)
    for each neighbor u of start:
        if u is not visited:
            DFS(G, u)
```

**Iterative version:**
```
DFS_iterative(G, start):
    create stack S
    S.push(start)

    while S is not empty:
        v = S.pop()
        if v is not visited:
            mark v as visited
            process(v)
            for each neighbor u of v:
                S.push(u)
```

**Properties:**
- Time: O(V + E)
- Space: O(V)
- Used for: topological sort, cycle detection, connected components

**Example:**
```
Graph:          DFS from A:
  A---B         Visit order: A, B, D, C, E, F (depends on neighbor order)
  |\ /|
  | X |         DFS Tree:
  |/ \|             A
  C---D             |
   \ /              B
    E               |
    |               D
    F               |
                    C
                    |
                    E
                    |
                    F
```

### BFS vs DFS Comparison

| Aspect | BFS | DFS |
|--------|-----|-----|
| Data structure | Queue | Stack/Recursion |
| Order | Level by level | Deep first |
| Shortest path (unweighted) | Yes | No |
| Memory (worst case) | O(branching factor^depth) | O(depth) |
| Complete (finds solution if exists) | Yes | Yes |
| Optimal (finds best solution) | Yes (unweighted) | No |

## Shortest Path Algorithms

### Dijkstra's Algorithm

Finds shortest paths from source to all vertices (non-negative weights).

```
Dijkstra(G, source):
    dist[source] = 0
    dist[all other] = infinity
    Q = priority queue with all vertices

    while Q is not empty:
        u = vertex in Q with min dist[u]
        remove u from Q

        for each neighbor v of u:
            alt = dist[u] + weight(u, v)
            if alt < dist[v]:
                dist[v] = alt
                prev[v] = u

    return dist[], prev[]
```

**Properties:**
- Time: O(V^2) or O((V + E) log V) with heap
- Works only with non-negative weights

**Example:**
```
    A---(4)---B
    |         |
   (1)       (2)
    |         |
    C---(3)---D

From A:
dist[A] = 0
dist[C] = 1 (via A)
dist[B] = 4 (via A)
dist[D] = 4 (via C, path A-C-D = 1+3)
```

### Bellman-Ford Algorithm

Finds shortest paths from source; handles negative weights.

```
BellmanFord(G, source):
    dist[source] = 0
    dist[all other] = infinity

    for i = 1 to |V| - 1:
        for each edge (u, v) with weight w:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w

    // Check for negative cycles
    for each edge (u, v) with weight w:
        if dist[u] + w < dist[v]:
            report "Negative cycle exists"

    return dist[]
```

**Properties:**
- Time: O(V * E)
- Detects negative cycles
- Works with negative weights (unlike Dijkstra)

### Floyd-Warshall Algorithm

Finds shortest paths between all pairs of vertices.

```
FloydWarshall(G):
    // Initialize dist matrix
    dist[i][j] = weight(i,j) if edge exists
    dist[i][j] = infinity if no edge
    dist[i][i] = 0

    for k = 1 to |V|:
        for i = 1 to |V|:
            for j = 1 to |V|:
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]

    return dist[][]
```

**Properties:**
- Time: O(V^3)
- Space: O(V^2)
- Works with negative weights (no negative cycles)
- Dynamic programming approach

### Shortest Path Algorithms Comparison

| Algorithm | Time | Negative Weights | All Pairs |
|-----------|------|------------------|-----------|
| BFS | O(V + E) | No (unweighted only) | No |
| Dijkstra | O((V+E) log V) | No | No |
| Bellman-Ford | O(VE) | Yes | No |
| Floyd-Warshall | O(V^3) | Yes | Yes |

## Topological Sort

Linear ordering of vertices in a DAG (Directed Acyclic Graph) such that for every edge (u, v), u comes before v.

### DFS-based Topological Sort

```
TopologicalSort(G):
    result = empty list
    visited = empty set

    for each vertex v in G:
        if v not in visited:
            DFS_visit(v, visited, result)

    return reverse(result)

DFS_visit(v, visited, result):
    visited.add(v)
    for each neighbor u of v:
        if u not in visited:
            DFS_visit(u, visited, result)
    result.append(v)
```

### Kahn's Algorithm (BFS-based)

```
KahnTopologicalSort(G):
    compute in_degree for each vertex
    Q = queue of all vertices with in_degree 0
    result = empty list

    while Q is not empty:
        u = Q.dequeue()
        result.append(u)
        for each neighbor v of u:
            in_degree[v]--
            if in_degree[v] == 0:
                Q.enqueue(v)

    if |result| != |V|:
        report "Cycle exists"
    return result
```

**Example:**
```
DAG:
    A --> B --> D
    |     |
    v     v
    C --> E

Topological orders: A, B, C, D, E or A, C, B, E, D or A, B, C, E, D
(Multiple valid orderings possible)
```

## Cycle Detection

### In Undirected Graph
Use DFS: if we visit an already-visited vertex (not parent), cycle exists.

```
hasCycleUndirected(G):
    for each unvisited vertex v:
        if DFS_cycle(v, null):
            return true
    return false

DFS_cycle(v, parent):
    mark v as visited
    for each neighbor u of v:
        if u is not visited:
            if DFS_cycle(u, v):
                return true
        else if u != parent:
            return true  // Back edge found
    return false
```

### In Directed Graph
Use DFS with three colors: white (unvisited), gray (in progress), black (done).

```
hasCycleDirected(G):
    color all vertices white

    for each white vertex v:
        if DFS_cycle(v):
            return true
    return false

DFS_cycle(v):
    color[v] = gray
    for each neighbor u of v:
        if color[u] == gray:
            return true  // Back edge
        if color[u] == white and DFS_cycle(u):
            return true
    color[v] = black
    return false
```

## Connected Components

### Undirected Graph
```
findComponents(G):
    component_id = 0
    for each vertex v:
        if v not visited:
            DFS/BFS from v, marking all reachable as component_id
            component_id++
    return component assignments
```

### Strongly Connected Components (Directed)
Use Kosaraju's or Tarjan's algorithm.

**Kosaraju's Algorithm:**
1. Do DFS on G, push vertices to stack in finish order
2. Create transpose graph G^T (reverse all edges)
3. Pop vertices from stack, do DFS on G^T
4. Each DFS tree is a strongly connected component

## Graph Coloring

Assign colors to vertices such that no adjacent vertices have same color.

### Greedy Coloring
```
greedyColoring(G):
    for each vertex v (in some order):
        find smallest color not used by v's neighbors
        assign that color to v
```

**Properties:**
- Uses at most d + 1 colors where d is max degree
- Optimal coloring is NP-hard
- Bipartite graphs need 2 colors

### Chromatic Number
Minimum colors needed to color graph G: chi(G)

| Graph | chi(G) |
|-------|--------|
| K_n | n |
| Bipartite | 2 |
| Tree | 2 |
| Odd cycle | 3 |
| Even cycle | 2 |
| Planar | <= 4 (Four Color Theorem) |

## Algorithm Complexity Summary

| Algorithm | Time | Space |
|-----------|------|-------|
| BFS | O(V + E) | O(V) |
| DFS | O(V + E) | O(V) |
| Dijkstra (heap) | O((V+E) log V) | O(V) |
| Bellman-Ford | O(VE) | O(V) |
| Floyd-Warshall | O(V^3) | O(V^2) |
| Prim (heap) | O((V+E) log V) | O(V) |
| Kruskal | O(E log E) | O(V) |
| Topological Sort | O(V + E) | O(V) |

## Exam Tips

1. **BFS vs DFS:** BFS for shortest path (unweighted), DFS for topological sort
2. **Dijkstra fails:** When negative weights exist; use Bellman-Ford
3. **All-pairs shortest:** Use Floyd-Warshall or run Dijkstra V times
4. **Cycle detection:** Check for back edges during DFS
5. **Topological sort:** Only works on DAGs; use in-degree or DFS
6. **Time complexity:** Know the big-O for each algorithm

## Practice Problems

> **Problem 1:** Can Dijkstra handle the graph with edge A->B weight -2?
>
> **Solution:** No. Dijkstra requires non-negative weights. Use Bellman-Ford.

> **Problem 2:** What is the time complexity of BFS on a graph with 100 vertices and 200 edges?
>
> **Solution:** O(V + E) = O(100 + 200) = **O(300) = O(V + E)**

> **Problem 3:** Find a topological ordering of: A->B, A->C, B->D, C->D
>
> **Solution:** A must come first, D must come last.
> Valid orderings: **A, B, C, D** or **A, C, B, D**

---

*Add your own notes below:*
