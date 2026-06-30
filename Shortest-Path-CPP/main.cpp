#include "Dijkstra.h"
#include "Graph.h"

#include <iostream>
#include <limits>
#include <string>
#include <tuple>
#include <vector>

const std::string SEPARATOR(64, '=');
const int INF_DISTANCE = std::numeric_limits<int>::max() / 4;

void printHeader() {
    std::cout << "\n" << SEPARATOR << '\n';
    std::cout << "   SHORTEST PATH FINDER - DIJKSTRA ALGORITHM\n";
    std::cout << "   Language: C++ OOP Version\n";
    std::cout << "   Data Structures Used: Graph, Min-Heap, Stack\n";
    std::cout << SEPARATOR << '\n';
}

void printSection(const std::string& title) {
    std::cout << "\n  " << title << '\n';
    std::cout << "  " << std::string(title.length(), '-') << '\n';
}

int getInt(const std::string& prompt) {
    int value;

    while (true) {
        std::cout << prompt;

        if (std::cin >> value) {
            return value;
        }

        std::cout << "  Please enter one whole number only. Example: 0\n";
        std::cin.clear();
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    }
}

Graph createPredefinedGraph(int& nodeCount) {
    Graph graph;
    std::vector<std::tuple<int, int, int>> edges = {
        {0, 1, 4},
        {0, 2, 1},
        {2, 1, 2},
        {1, 3, 1},
        {2, 3, 5},
        {3, 4, 3},
        {1, 4, 7},
        {2, 5, 8},
        {4, 5, 2}
    };

    for (const auto& edge : edges) {
        int u;
        int v;
        int weight;
        std::tie(u, v, weight) = edge;
        graph.addEdge(u, v, weight);
    }

    nodeCount = 6;
    return graph;
}

void explainProject() {
    printSection("[PROJECT IDEA]");
    std::cout << "  This program finds the minimum-cost path between nodes in a graph.\n";
    std::cout << "  Real-life example: shortest road route, network routing, delivery path.\n";
    std::cout << "\n  DSA Concepts used:\n";
    std::cout << "  1. Graph: stores nodes and weighted edges\n";
    std::cout << "  2. Adjacency List: memory-efficient graph representation\n";
    std::cout << "  3. Min-Heap: quickly selects the closest unvisited node\n";
    std::cout << "  4. Dijkstra Algorithm: calculates shortest distance\n";
    std::cout << "  5. Stack: reconstructs the final path from destination to source\n";
}

void printEdgeList() {
    printSection("[STEP 1] PREDEFINED WEIGHTED GRAPH");
    std::cout << "  This graph is already created in code.\n";
    std::cout << "  You only need to enter From and To nodes for the demo.\n";
    std::cout << "\n  Edges used in the graph:\n";
    std::cout << "  0 --4-- 1\n";
    std::cout << "  0 --1-- 2\n";
    std::cout << "  2 --2-- 1\n";
    std::cout << "  1 --1-- 3\n";
    std::cout << "  2 --5-- 3\n";
    std::cout << "  3 --3-- 4\n";
    std::cout << "  1 --7-- 4\n";
    std::cout << "  2 --8-- 5\n";
    std::cout << "  4 --2-- 5\n";
    std::cout << "\n  Available nodes: 0, 1, 2, 3, 4, 5\n";
    std::cout << "  Recommended demo: From = 0, To = 5\n";
}

std::string formatPath(const std::vector<int>& path) {
    std::string output;

    for (std::size_t i = 0; i < path.size(); ++i) {
        output += std::to_string(path[i]);

        if (i + 1 < path.size()) {
            output += " -> ";
        }
    }

    return output;
}

void showVisitOrder(const std::vector<int>& visitOrder) {
    printSection("[STEP 3] ALGORITHM VISIT ORDER");
    std::cout << "  Dijkstra always finalizes the currently nearest node first.\n";
    std::cout << "  Visit order: " << formatPath(visitOrder) << "\n\n";
}

void showAllDistances(
    const std::map<int, int>& distance,
    const std::map<int, int>& parent,
    int source,
    int nodeCount
) {
    printSection("[STEP 4] ALL SHORTEST DISTANCES FROM NODE " + std::to_string(source));
    std::cout << "  Node     Distance     Path\n";
    std::cout << "  --------------------------------------------\n";

    for (int node = 0; node < nodeCount; ++node) {
        if (distance.at(node) >= INF_DISTANCE) {
            std::cout << "  " << node << "        Unreachable  -\n";
        } else {
            std::vector<int> path = Dijkstra::reconstructPath(parent, source, node);
            std::cout << "  " << node << "        " << distance.at(node) << "            ";
            std::cout << formatPath(path) << '\n';
        }
    }
}

void showSinglePath(
    const std::map<int, int>& distance,
    const std::map<int, int>& parent,
    int source,
    int target
) {
    printSection("[STEP 5] FINAL SHORTEST PATH: " + std::to_string(source) + " -> " + std::to_string(target));

    if (distance.at(target) >= INF_DISTANCE) {
        std::cout << "\n  Node " << target << " is NOT reachable from node " << source << ".\n";
        std::cout << "  Reason: there is no connected route from source to this node.\n\n";
        return;
    }

    std::vector<int> path = Dijkstra::reconstructPath(parent, source, target);

    std::cout << "\n  Total cost   : " << distance.at(target) << '\n';
    std::cout << "  Path length  : " << path.size() - 1 << " edge(s)\n";
    std::cout << "  Route        : " << formatPath(path) << '\n';

    std::cout << "\n  Path explanation:\n";
    for (std::size_t i = 0; i < path.size(); ++i) {
        std::string label;

        if (i == 0) {
            label = "START";
        } else if (i == path.size() - 1) {
            label = "END";
        } else {
            label = "STEP " + std::to_string(i);
        }

        std::string marker = (i < path.size() - 1) ? "next" : "done";
        std::cout << "    " << label << "   Node " << path[i] << "  (" << marker << ")\n";
    }

    std::cout << '\n';
}

int main() {
    printHeader();
    explainProject();

    int nodeCount = 0;
    Graph graph = createPredefinedGraph(nodeCount);

    printEdgeList();
    graph.display();

    printSection("[STEP 2] ENTER FROM AND TO NODES");
    std::cout << "  From node = starting point\n";
    std::cout << "  To node   = destination point\n";
    std::cout << "  Enter ONE node number only, from 0 to " << nodeCount - 1 << ".\n";

    int source = getInt("  From node: ");
    if (source < 0 || source >= nodeCount) {
        std::cout << "  Invalid From node.\n";
        return 0;
    }

    int target = getInt("  To node: ");
    if (target < 0 || target >= nodeCount) {
        std::cout << "  Invalid To node.\n";
        return 0;
    }

    if (source == target) {
        std::cout << "  From and To are the same node. Distance is 0.\n";
        return 0;
    }

    std::cout << "\n  Running Dijkstra from node " << source << " ...\n";
    std::cout << "  The algorithm will repeatedly pick the nearest unvisited node.\n";

    DijkstraResult result = Dijkstra::run(graph, source);

    showVisitOrder(result.visitOrder);
    showAllDistances(result.distance, result.parent, source, nodeCount);
    showSinglePath(result.distance, result.parent, source, target);

    std::cout << "\n" << SEPARATOR << '\n';
    std::cout << "  Thank you! Shortest Path Finder C++ OOP Version\n";
    std::cout << SEPARATOR << "\n\n";

    return 0;
}
