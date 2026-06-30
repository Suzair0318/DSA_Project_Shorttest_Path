# ============================================================
# DSA CONCEPT 1: GRAPH using Adjacency List
# A graph is a collection of nodes (vertices) connected by
# edges. We use a dictionary to represent the adjacency list.
# Each key is a node, its value is a list of (neighbor, weight)
# ============================================================

class Graph:
    def __init__(self):
        # adjacency list: { node: [(neighbor, weight), ...] }
        self.adj = {}

    def add_node(self, node):
        """Add a vertex to the graph."""
        if node not in self.adj:
            self.adj[node] = []

    def add_edge(self, u, v, weight):
        """Add or update an undirected weighted edge between u and v."""
        self.add_node(u)
        self.add_node(v)

        # If the same edge already exists, update it instead of duplicating it.
        if self.has_edge(u, v):
            self.update_edge(u, v, weight)
            return "updated"

        self.adj[u].append((v, weight))
        self.adj[v].append((u, weight))
        return "added"

    def has_edge(self, u, v):
        """Check whether an edge already exists between u and v."""
        return any(neighbor == v for neighbor, _ in self.adj.get(u, []))

    def update_edge(self, u, v, weight):
        """Update weight for an existing undirected edge."""
        self.adj[u] = [
            (neighbor, weight if neighbor == v else old_weight)
            for neighbor, old_weight in self.adj[u]
        ]
        self.adj[v] = [
            (neighbor, weight if neighbor == u else old_weight)
            for neighbor, old_weight in self.adj[v]
        ]

    def get_neighbors(self, node):
        """Return all (neighbor, weight) pairs for a node."""
        return self.adj.get(node, [])

    def get_nodes(self):
        """Return all nodes in the graph."""
        return list(self.adj.keys())

    def display(self):
        """Print the adjacency list."""
        print("\n  [1] Graph stored as Adjacency List")
        print("  " + "-" * 48)
        for node in sorted(self.adj):
            neighbors = ", ".join(
                f"{v}(w={w})" for v, w in self.adj[node]
            )
            print(f"  Node {node:<2} -> {neighbors if neighbors else 'no connections'}")
        print()
