# ============================================================
#  Shortest Path Finder - Command Line Interface
#  Author  : Ayesha Babar
#  Subject : Data Structures & Algorithms
#  Topic   : Dijkstra's Algorithm Visualization (CLI)
# ============================================================
import sys, io
# Force UTF-8 output so arrows print correctly on all terminals
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")

from graph     import Graph
from dijkstra  import dijkstra, reconstruct_path

SEPARATOR = "=" * 64


def print_header():
    print("\n" + SEPARATOR)
    print("   SHORTEST PATH FINDER - DIJKSTRA ALGORITHM")
    print("   Author: Ayesha Babar")
    print("   Data Structures Used: Graph, Min-Heap, Stack")
    print(SEPARATOR)


def print_section(title):
    print(f"\n  {title}")
    print("  " + "-" * len(title))


def get_int(prompt):
    """Keep asking until user enters a valid integer."""
    while True:
        try:
            return int(input(prompt).strip())
        except ValueError:
            print("  Please enter one whole number only. Example: 0")


def create_predefined_graph():
    """Create a fixed graph so the demo stays simple and understandable."""
    g = Graph()
    edges = [
        (0, 1, 4),
        (0, 2, 1),
        (2, 1, 2),
        (1, 3, 1),
        (2, 3, 5),
        (3, 4, 3),
        (1, 4, 7),
        (2, 5, 8),
        (4, 5, 2),
    ]
    for u, v, w in edges:
        g.add_edge(u, v, w)
    return g, 6


def explain_project():
    """Show short explanation before running the algorithm."""
    print_section("[PROJECT IDEA]")
    print("  This program finds the minimum-cost path between nodes in a graph.")
    print("  Real-life example: shortest road route, network routing, delivery path.")
    print("\n  DSA Concepts used:")
    print("  1. Graph: stores nodes and weighted edges")
    print("  2. Adjacency List: memory-efficient graph representation")
    print("  3. Min-Heap: quickly selects the closest unvisited node")
    print("  4. Dijkstra Algorithm: calculates shortest distance")
    print("  5. Stack: reconstructs the final path from destination to source")


def show_all_distances(distance, source, parent, n):
    """Print the distance table and paths to every node."""
    print_section("[STEP 4] ALL SHORTEST DISTANCES FROM NODE " + str(source))
    print(f"  {'Node':<8} {'Distance':<12} {'Path'}")
    print("  " + "-" * 44)
    for node in range(n):
        if distance[node] == float('inf'):
            print(f"  {node:<8} {'Unreachable':<12} —")
        else:
            path = reconstruct_path(parent, source, node)
            path_str = " -> ".join(str(p) for p in path)
            print(f"  {node:<8} {distance[node]:<12} {path_str}")


def show_single_path(distance, parent, source, target):
    """Animate (print step-by-step) the shortest path."""
    print_section(f"[STEP 5] FINAL SHORTEST PATH: {source} -> {target}")

    if distance[target] == float('inf'):
        print(f"\n  Node {target} is NOT reachable from node {source}.")
        print("  Reason: there is no connected route from source to this node.\n")
        return

    path = reconstruct_path(parent, source, target)

    print(f"\n  Total cost   : {distance[target]}")
    print(f"  Path length  : {len(path) - 1} edge(s)")
    print(f"  Route        : {' -> '.join(str(p) for p in path)}")

    print("\n  Path explanation:")
    for i, node in enumerate(path):
        if i == 0:
            label = "START"
        elif i == len(path) - 1:
            label = "END"
        else:
            label = f"STEP {i}"
        marker = "next" if i < len(path) - 1 else "done"
        print(f"    {label:<7} Node {node}  ({marker})")
    print()


def print_edge_list():
    print_section("[STEP 1] PREDEFINED WEIGHTED GRAPH")
    print("  This graph is already created in code.")
    print("  You only need to enter From and To nodes for the demo.")
    print("\n  Edges used in the graph:")
    print("  0 --4-- 1")
    print("  0 --1-- 2")
    print("  2 --2-- 1")
    print("  1 --1-- 3")
    print("  2 --5-- 3")
    print("  3 --3-- 4")
    print("  1 --7-- 4")
    print("  2 --8-- 5")
    print("  4 --2-- 5")
    print("\n  Available nodes: 0, 1, 2, 3, 4, 5")
    print("  Recommended demo: From = 0, To = 5")


def show_visit_order(visit_order):
    """Show the order Dijkstra visited (finalized) nodes."""
    print_section("[STEP 3] ALGORITHM VISIT ORDER")
    print("  Dijkstra always finalizes the currently nearest node first.")
    print("  Visit order: " + " -> ".join(str(n) for n in visit_order))
    print()


def main():
    print_header()
    explain_project()

    g, n = create_predefined_graph()
    print_edge_list()
    g.display()

    # ── Run Dijkstra ────────────────────────────────────
    print_section("[STEP 2] ENTER FROM AND TO NODES")
    print("  From node = starting point")
    print("  To node   = destination point")
    print(f"  Enter ONE node number only, from 0 to {n - 1}.")
    source = get_int("  From node: ")
    if source not in range(n):
        print("  Invalid From node.")
        return

    target = get_int("  To node: ")
    if target not in range(n):
        print("  Invalid To node.")
        return

    if source == target:
        print("  From and To are the same node. Distance is 0.")
        return

    print(f"\n  Running Dijkstra from node {source} ...")
    print("  The algorithm will repeatedly pick the nearest unvisited node.")
    distance, parent, visit_order = dijkstra(g, source)

    show_visit_order(visit_order)
    show_all_distances(distance, source, parent, n)
    show_single_path(distance, parent, source, target)

    print("\n" + SEPARATOR)
    print("  Thank you! — Shortest Path Finder by Ayesha Babar")
    print(SEPARATOR + "\n")


if __name__ == "__main__":
    main()
