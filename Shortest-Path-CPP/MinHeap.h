#ifndef MIN_HEAP_H
#define MIN_HEAP_H

#include <utility>
#include <vector>

class MinHeap {
private:
    std::vector<std::pair<int, int>> heap;

    void bubbleUp(int index);
    void bubbleDown(int index);

public:
    void push(int distance, int node);
    std::pair<int, int> pop();
    bool isEmpty() const;
};

#endif
