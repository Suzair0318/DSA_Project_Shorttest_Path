#include "MinHeap.h"

#include <stdexcept>

void MinHeap::push(int distance, int node) {
    heap.push_back({distance, node});
    bubbleUp(static_cast<int>(heap.size()) - 1);
}

std::pair<int, int> MinHeap::pop() {
    if (heap.empty()) {
        throw std::runtime_error("Cannot pop from an empty heap.");
    }

    if (heap.size() == 1) {
        auto minItem = heap.back();
        heap.pop_back();
        return minItem;
    }

    auto minItem = heap[0];
    heap[0] = heap.back();
    heap.pop_back();
    bubbleDown(0);
    return minItem;
}

bool MinHeap::isEmpty() const {
    return heap.empty();
}

void MinHeap::bubbleUp(int index) {
    while (index > 0) {
        int parent = (index - 1) / 2;

        if (heap[parent].first <= heap[index].first) {
            break;
        }

        std::swap(heap[parent], heap[index]);
        index = parent;
    }
}

void MinHeap::bubbleDown(int index) {
    int size = static_cast<int>(heap.size());

    while (true) {
        int left = 2 * index + 1;
        int right = 2 * index + 2;
        int smallest = index;

        if (left < size && heap[left].first < heap[smallest].first) {
            smallest = left;
        }

        if (right < size && heap[right].first < heap[smallest].first) {
            smallest = right;
        }

        if (smallest == index) {
            break;
        }

        std::swap(heap[index], heap[smallest]);
        index = smallest;
    }
}
