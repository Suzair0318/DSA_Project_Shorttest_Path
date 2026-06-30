# ============================================================
# DSA CONCEPT 3: DIJKSTRA'S ALGORITHM
# Finds the shortest path from a source node to all others.
#
# Core ideas used:
#   - Graph (adjacency list)
#   - Min-Heap / Priority Queue  → always pick closest node
#   - Distance array             → track best known distances
#   - Parent array               → reconstruct path later
#   - Stack                      → rebuild path in order
#
# Time Complexity : O((V + E) log V)
# Space Complexity: O(V)
# ============================================================

from min_heap import MinHeap

INF = float('inf')


def dijkstra(graph, source):
    """
    Run Dijkstra from source node.

    Returns:
        distance  (dict) - shortest distance from source to each node
        parent    (dict) - previous node on the shortest path
        visit_order (list) - order in which nodes were finalized
    """
    nodes = graph.get_nodes()

    # Step 1: Initialize distances to infinity
    distance = {node: INF for node in nodes}
    distance[source] = 0

    # Step 2: Initialize parent table (for path reconstruction)
    parent = {node: None for node in nodes}

    # Step 3: Min-Heap priority queue - start with source
    pq = MinHeap()
    pq.push(0, source)          # (distance, node)

    visited    = set()
    visit_order = []

    # Step 4: Main loop
    while not pq.is_empty():
        current_dist, current_node = pq.pop()

        # Skip if already finalized
        if current_node in visited:
            continue
        if current_dist > distance[current_node]:
            continue

        visited.add(current_node)
        visit_order.append(current_node)

        # Step 5: Relax all neighbors
        for neighbor, weight in graph.get_neighbors(current_node):
            if neighbor in visited:
                continue

            candidate = distance[current_node] + weight

            # RELAXATION: if we found a shorter path, update
            if candidate < distance[neighbor]:
                distance[neighbor] = candidate
                parent[neighbor]   = current_node
                pq.push(candidate, neighbor)

    return distance, parent, visit_order


def reconstruct_path(parent, source, target):
    """
    DSA CONCEPT 4: STACK-based path reconstruction.
    Walk back through parent pointers, push to stack,
    then pop to get the path in correct order.
    """
    stack = []
    current = target

    while current is not None:
        stack.append(current)
        current = parent[current]

    # If source is not at top, target is unreachable
    if not stack or stack[-1] != source:
        return []

    # Pop stack = reverse order = correct path
    path = []
    while stack:
        path.append(stack.pop())

    return path
