# Shortest Path Finder - Python CLI
**Author:** Ayesha Babar  
**Subject:** Data Structures & Algorithms  

---

## How to Run

Open terminal / PowerShell in this folder and type:

```
python -X utf8 main.py
```

The graph is already defined in code. You only enter:

```text
From node
To node
```

Recommended demo:

```text
From = 0
To   = 5
```

---

## Files & DSA Concepts

| File | What it does | DSA Concept |
|------|-------------|-------------|
| `graph.py` | Stores nodes and edges | **Graph - Adjacency List** |
| `min_heap.py` | Picks smallest distance node fast | **Min-Heap / Priority Queue** |
| `dijkstra.py` | Finds all shortest paths | **Dijkstra Algorithm + Relaxation** |
| `dijkstra.py` | Rebuilds the path | **Stack (backtracking)** |
| `main.py` | Predefined graph + terminal interface | **CLI** |

---

## DSA Concepts Explained (for Report)

### 1. Graph (Adjacency List)
- Each node stores a list of `(neighbor, weight)` pairs
- Space: O(V + E)

### 2. Min-Heap (Priority Queue)
- A binary tree where parent is always smaller than children
- `push` = O(log n), `pop` = O(log n)
- Used to always process the nearest unvisited node

### 3. Dijkstra's Algorithm
- Start with source distance = 0, all others = infinity
- Pick node with minimum distance from heap
- **Relax** neighbors: if `dist[u] + weight < dist[v]`, update `dist[v]`
- Repeat until all nodes are finalized

### 4. Stack (Path Reconstruction)
- Walk back through `parent[]` array from target to source
- Push each node onto a stack
- Pop the stack to get the correct forward order

---

## Sample Output

```
================================================================
   SHORTEST PATH FINDER - DIJKSTRA ALGORITHM
   Author: Ayesha Babar
================================================================

  [STEP 1] PREDEFINED WEIGHTED GRAPH
  Edges used in the graph:
  0 --4-- 1
  0 --1-- 2
  2 --2-- 1
  ...

  From node: 0
  To node: 5

  Visit order: 0 -> 2 -> 1 -> 3 -> 4 -> 5

  ALL SHORTEST DISTANCES FROM NODE 0
  Node    Distance    Path
  0       0           0
  1       3           0 -> 2 -> 1
  2       1           0 -> 2
  3       4           0 -> 2 -> 1 -> 3
  5       9           0 -> 2 -> 5

  FINAL SHORTEST PATH: 0 -> 5
  Total cost   : 9
  Route        : 0 -> 2 -> 5
```
