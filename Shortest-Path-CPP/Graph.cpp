#include "Graph.h"

#include <algorithm>
#include <iostream>
#include <sstream>

void Graph::addNode(int node) {
    if (adjacencyList.find(node) == adjacencyList.end()) {
        adjacencyList[node] = {};
    }
}

std::string Graph::addEdge(int u, int v, int weight) {
    addNode(u);
    addNode(v);

    if (hasEdge(u, v)) {
        updateEdge(u, v, weight);
        return "updated";
    }

    adjacencyList[u].push_back({v, weight});
    adjacencyList[v].push_back({u, weight});
    return "added";
}

bool Graph::hasEdge(int u, int v) const {
    auto it = adjacencyList.find(u);
    if (it == adjacencyList.end()) {
        return false;
    }

    for (const auto& edge : it->second) {
        if (edge.first == v) {
            return true;
        }
    }

    return false;
}

void Graph::updateEdge(int u, int v, int weight) {
    for (auto& edge : adjacencyList[u]) {
        if (edge.first == v) {
            edge.second = weight;
        }
    }

    for (auto& edge : adjacencyList[v]) {
        if (edge.first == u) {
            edge.second = weight;
        }
    }
}

std::vector<std::pair<int, int>> Graph::getNeighbors(int node) const {
    auto it = adjacencyList.find(node);
    if (it == adjacencyList.end()) {
        return {};
    }

    return it->second;
}

std::vector<int> Graph::getNodes() const {
    std::vector<int> nodes;
    for (const auto& item : adjacencyList) {
        nodes.push_back(item.first);
    }
    return nodes;
}

void Graph::display() const {
    std::cout << "\n  [1] Graph stored as Adjacency List\n";
    std::cout << "  ------------------------------------------------\n";

    for (const auto& item : adjacencyList) {
        std::cout << "  Node " << item.first << "  -> ";

        if (item.second.empty()) {
            std::cout << "no connections";
        } else {
            for (std::size_t i = 0; i < item.second.size(); ++i) {
                std::cout << item.second[i].first << "(w=" << item.second[i].second << ")";
                if (i + 1 < item.second.size()) {
                    std::cout << ", ";
                }
            }
        }

        std::cout << '\n';
    }

    std::cout << '\n';
}
