# ============================================================
# DSA CONCEPT 2: MIN-HEAP (Priority Queue)
# A Min-Heap is a complete binary tree where every parent
# is smaller than its children. Used to always pick the
# node with the smallest known distance efficiently.
# Time complexity: insert O(log n), extract-min O(log n)
# ============================================================

class MinHeap:
    def __init__(self):
        self.heap = []   # list of (distance, node)

    def push(self, distance, node):
        """Insert (distance, node) and restore heap order."""
        self.heap.append((distance, node))
        self._bubble_up(len(self.heap) - 1)

    def pop(self):
        """Remove and return the (distance, node) with min distance."""
        if len(self.heap) == 0:
            return None
        if len(self.heap) == 1:
            return self.heap.pop()

        # swap root with last element, then bubble down
        min_item = self.heap[0]
        self.heap[0] = self.heap.pop()
        self._bubble_down(0)
        return min_item

    def is_empty(self):
        return len(self.heap) == 0

    def _bubble_up(self, index):
        """Move element up until heap property is restored."""
        while index > 0:
            parent = (index - 1) // 2
            if self.heap[parent][0] <= self.heap[index][0]:
                break
            # swap with parent
            self.heap[parent], self.heap[index] = (
                self.heap[index], self.heap[parent]
            )
            index = parent

    def _bubble_down(self, index):
        """Move element down until heap property is restored."""
        size = len(self.heap)
        while True:
            left  = 2 * index + 1
            right = 2 * index + 2
            smallest = index

            if left < size and self.heap[left][0] < self.heap[smallest][0]:
                smallest = left
            if right < size and self.heap[right][0] < self.heap[smallest][0]:
                smallest = right

            if smallest == index:
                break

            self.heap[index], self.heap[smallest] = (
                self.heap[smallest], self.heap[index]
            )
            index = smallest
