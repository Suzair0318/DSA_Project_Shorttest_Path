#include "Dijkstra.h"

#include "MinHeap.h"

#include <limits>
#include <set>
#include <vector>

const int INF = std::numeric_limits<int>::max() / 4;

DijkstraResult Dijkstra::run(const Graph& graph, int source) {
    DijkstraResult result;
    std::vector<int> nodes = graph.getNodes();

    for (int node : nodes) {
        result.distance[node] = INF;
        result.parent[node] = -1;
    }

    result.distance[source] = 0;

    MinHeap priorityQueue;
    priorityQueue.push(0, source);

    std::set<int> visited;

    while (!priorityQueue.isEmpty()) {
        auto [currentDistance, currentNode] = priorityQueue.pop();

        if (visited.find(currentNode) != visited.end()) {
            continue;
        }

        if (currentDistance > result.distance[currentNode]) {
            continue;
        }

        visited.insert(currentNode);
        result.visitOrder.push_back(currentNode);

        for (const auto& edge : graph.getNeighbors(currentNode)) {
            int neighbor = edge.first;
            int weight = edge.second;

            if (visited.find(neighbor) != visited.end()) {
                continue;
            }

            int candidate = result.distance[currentNode] + weight;

            // Relaxation: update if this route is shorter than the best known route.
            if (candidate < result.distance[neighbor]) {
                result.distance[neighbor] = candidate;
                result.parent[neighbor] = currentNode;
                priorityQueue.push(candidate, neighbor);
            }
        }
    }

    return result;
}

std::vector<int> Dijkstra::reconstructPath(
    const std::map<int, int>& parent,
    int source,
    int target
) {
    std::vector<int> stack;
    int current = target;

    while (current != -1) {
        stack.push_back(current);

        auto it = parent.find(current);
        if (it == parent.end()) {
            break;
        }

        current = it->second;
    }

    if (stack.empty() || stack.back() != source) {
        return {};
    }

    std::vector<int> path;
    while (!stack.empty()) {
        path.push_back(stack.back());
        stack.pop_back();
    }

    return path;
}
