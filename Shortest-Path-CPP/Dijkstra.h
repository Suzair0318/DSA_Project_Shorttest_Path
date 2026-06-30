#ifndef DIJKSTRA_H
#define DIJKSTRA_H

#include "Graph.h"

#include <map>
#include <vector>

struct DijkstraResult {
    std::map<int, int> distance;
    std::map<int, int> parent;
    std::vector<int> visitOrder;
};

class Dijkstra {
public:
    static DijkstraResult run(const Graph& graph, int source);
    static std::vector<int> reconstructPath(
        const std::map<int, int>& parent,
        int source,
        int target
    );
};

#endif
