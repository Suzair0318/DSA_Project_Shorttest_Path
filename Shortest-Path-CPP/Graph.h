#ifndef GRAPH_H
#define GRAPH_H

#include <map>
#include <string>
#include <utility>
#include <vector>

class Graph {
private:
    std::map<int, std::vector<std::pair<int, int>>> adjacencyList;

public:
    void addNode(int node);
    std::string addEdge(int u, int v, int weight);
    bool hasEdge(int u, int v) const;
    void updateEdge(int u, int v, int weight);
    std::vector<std::pair<int, int>> getNeighbors(int node) const;
    std::vector<int> getNodes() const;
    void display() const;
};

#endif
