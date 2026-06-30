# Shortest Path Finder - C++ OOP Version

This is the C++ Object-Oriented Programming version of the Python shortest path project.
It finds the minimum-cost path between two nodes in a weighted undirected graph using
Dijkstra's Algorithm.

## How to Compile

Open PowerShell or terminal in this folder and run:

```bash
g++ -std=c++17 main.cpp Graph.cpp MinHeap.cpp Dijkstra.cpp -o shortest_path
```

## How to Run

```bash
./shortest_path
```

On Windows PowerShell, you may need:

```powershell
.\shortest_path.exe
```

## Files and OOP Classes

| File | Class / Concept | Purpose |
|------|-----------------|---------|
| `Graph.h`, `Graph.cpp` | `Graph` | Stores nodes and weighted edges using an adjacency list |
| `MinHeap.h`, `MinHeap.cpp` | `MinHeap` | Custom priority queue for selecting the nearest unvisited node |
| `Dijkstra.h`, `Dijkstra.cpp` | `Dijkstra` | Runs Dijkstra's Algorithm and reconstructs shortest paths |
| `main.cpp` | CLI program | Creates the graph, takes input, and displays results |

## DSA Concepts Used

1. Graph
2. Adjacency List
3. Min-Heap / Priority Queue
4. Dijkstra's Algorithm
5. Relaxation
6. Stack-based path reconstruction
7. Distance table
8. Parent table
9. Visited set

## Predefined Graph

```text
0 --4-- 1
0 --1-- 2
2 --2-- 1
1 --1-- 3
2 --5-- 3
3 --3-- 4
1 --7-- 4
2 --8-- 5
4 --2-- 5
```

Available nodes:

```text
0, 1, 2, 3, 4, 5
```

Recommended demo:

```text
From = 0
To   = 5
```

## Algorithm Complexity

- MinHeap insertion: O(log n)
- MinHeap remove minimum: O(log n)
- Dijkstra time complexity: O((V + E) log V)
- Dijkstra space complexity: O(V)
- Graph adjacency list space complexity: O(V + E)
