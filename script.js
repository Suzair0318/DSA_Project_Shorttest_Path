const blocks = document.getElementById("graph-plane");
const drawingArea = document.getElementById("drawing-area");
const axisSvg = document.getElementById("axis-svg");
const AXIS_LEFT = 44;
const AXIS_BOTTOM = 32;
const TICK_STEP = 50;
const addEdgeBtn = document.getElementById("add-edge-enable");
const runBtn = document.querySelector(".run-btn");
const resetBtn = document.getElementById("clear-btn");
const sourceInput = document.getElementById("source-node");
const destInput = document.getElementById("dest-node");
const replayBtn = document.getElementById("replay-path-btn");
const pathBanner = document.getElementById("path-banner");
const pathBannerText = document.getElementById("path-banner-text");
const pathTraveler = document.getElementById("path-traveler");
const pathContainer = document.querySelector(".path");
const summaryEl = document.getElementById("graph-summary");
const stepsList = document.getElementById("steps-list");
const selectedPathText = document.getElementById("selected-path-text");

let addEdge = false;
let cnt = 0;
let dist = [];
let arr = [];
const maxVertices = 20;
let latestRun = null;
let lastAnimatedPath = null;

const alerted = localStorage.getItem("alerted") || "";
if (alerted !== "yes") {
  alert(
    "Read instructions before proceeding by clicking i-icon in the top-right corner."
  );
  localStorage.setItem("alerted", "yes");
}

class MinPriorityQueue {
  constructor() {
    this.heap = [];
  }

  push(value) {
    this.heap.push(value);
    this.bubbleUp(this.heap.length - 1);
  }

  bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[parentIndex].distance <= this.heap[index].distance) break;
      [this.heap[parentIndex], this.heap[index]] = [
        this.heap[index],
        this.heap[parentIndex],
      ];
      index = parentIndex;
    }
  }

  pop() {
    if (this.heap.length === 1) return this.heap.pop();
    if (this.heap.length === 0) return null;
    const top = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.bubbleDown(0);
    return top;
  }

  bubbleDown(index) {
    const length = this.heap.length;
    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let smallest = index;

      if (left < length && this.heap[left].distance < this.heap[smallest].distance) {
        smallest = left;
      }
      if (
        right < length &&
        this.heap[right].distance < this.heap[smallest].distance
      ) {
        smallest = right;
      }

      if (smallest === index) break;
      [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
      index = smallest;
    }
  }

  isEmpty() {
    return this.heap.length === 0;
  }
}

const initializeAdjacency = () => {
  dist = new Array(cnt).fill(null).map(() => new Array(cnt).fill(Infinity));
  for (let i = 0; i < cnt; i += 1) dist[i][i] = 0;
};

const getEdgeId = (u, v) => (u < v ? `line-${u}-${v}` : `line-${v}-${u}`);

const parseNodeInput = (input) => {
  const raw = input.value.trim();
  if (raw === "") return null;
  const value = Number(raw);
  if (!Number.isInteger(value)) return null;
  return value;
};

const isValidNode = (nodeId) =>
  nodeId !== null && nodeId >= 0 && nodeId < cnt;

const setSummary = (message) => {
  summaryEl.textContent = message;
};

const setSelectedPathText = (message) => {
  selectedPathText.textContent = message;
};

const appendStep = (text) => {
  const li = document.createElement("li");
  li.textContent = text;
  stepsList.appendChild(li);
};

const clearSteps = () => {
  stepsList.innerHTML = "";
};

const getNodeCoords = (nodeId) => {
  const node = document.getElementById(String(nodeId));
  return {
    x: Number(node.style.left.slice(0, -2)),
    y: Number(node.style.top.slice(0, -2)),
  };
};

const svgEl = (tag, attrs = {}) => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, String(value));
  });
  return el;
};

const buildAxes = () => {
  if (!axisSvg || !drawingArea || !blocks) return;

  const width = drawingArea.clientWidth;
  const height = drawingArea.clientHeight;
  const plotLeft = AXIS_LEFT;
  const plotTop = 8;
  const plotRight = width - 8;
  const plotBottom = height - AXIS_BOTTOM;
  const plotWidth = plotRight - plotLeft;
  const plotHeight = plotBottom - plotTop;

  axisSvg.innerHTML = "";
  axisSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  axisSvg.setAttribute("width", width);
  axisSvg.setAttribute("height", height);

  const axisColor = "#5f6b7a";
  const tickColor = "#b8c0cc";
  const labelStyle = {
    fill: "#5f6b7a",
    "font-size": 10,
    "font-family": "Inter, Segoe UI, sans-serif",
  };

  axisSvg.appendChild(
    svgEl("line", {
      x1: plotLeft,
      y1: plotBottom,
      x2: plotRight,
      y2: plotBottom,
      stroke: axisColor,
      "stroke-width": 1.5,
    })
  );

  axisSvg.appendChild(
    svgEl("line", {
      x1: plotLeft,
      y1: plotBottom,
      x2: plotLeft,
      y2: plotTop,
      stroke: axisColor,
      "stroke-width": 1.5,
    })
  );

  axisSvg.appendChild(
    svgEl("polygon", {
      points: `${plotRight},${plotBottom} ${plotRight - 8},${plotBottom - 4} ${plotRight - 8},${plotBottom + 4}`,
      fill: axisColor,
    })
  );

  axisSvg.appendChild(
    svgEl("polygon", {
      points: `${plotLeft},${plotTop} ${plotLeft - 4},${plotTop + 8} ${plotLeft + 4},${plotTop + 8}`,
      fill: axisColor,
    })
  );

  const xLabel = svgEl("text", { x: plotRight - 4, y: plotBottom + 22, ...labelStyle });
  xLabel.textContent = "x";
  axisSvg.appendChild(xLabel);

  const yLabel = svgEl("text", { x: 8, y: plotTop + 4, ...labelStyle });
  yLabel.textContent = "y";
  axisSvg.appendChild(yLabel);

  const originLabel = svgEl("text", {
    x: plotLeft - 6,
    y: plotBottom + 14,
    ...labelStyle,
    "text-anchor": "end",
  });
  originLabel.textContent = "O";
  axisSvg.appendChild(originLabel);

  const originHint = svgEl("text", {
    x: plotLeft + 4,
    y: plotBottom - 4,
    ...labelStyle,
    "font-size": 9,
  });
  originHint.textContent = "(0,0)";
  axisSvg.appendChild(originHint);

  for (let x = TICK_STEP; x <= plotWidth; x += TICK_STEP) {
    const px = plotLeft + x;
    axisSvg.appendChild(
      svgEl("line", {
        x1: px,
        y1: plotBottom,
        x2: px,
        y2: plotBottom + 5,
        stroke: tickColor,
        "stroke-width": 1,
      })
    );
    const tickLabel = svgEl("text", {
      x: px,
      y: plotBottom + 16,
      ...labelStyle,
      "text-anchor": "middle",
    });
    tickLabel.textContent = String(x);
    axisSvg.appendChild(tickLabel);
  }

  for (let y = TICK_STEP; y <= plotHeight; y += TICK_STEP) {
    const py = plotBottom - y;
    axisSvg.appendChild(
      svgEl("line", {
        x1: plotLeft - 5,
        y1: py,
        x2: plotLeft,
        y2: py,
        stroke: tickColor,
        "stroke-width": 1,
      })
    );
    const tickLabel = svgEl("text", {
      x: plotLeft - 8,
      y: py + 3,
      ...labelStyle,
      "text-anchor": "end",
    });
    tickLabel.textContent = String(y);
    axisSvg.appendChild(tickLabel);
  }
};

window.addEventListener("resize", buildAxes);
if (window.ResizeObserver && drawingArea) {
  new ResizeObserver(buildAxes).observe(drawingArea);
}
buildAxes();

const addEdges = () => {
  if (cnt < 2) {
    alert("Create at least two nodes to add an edge.");
    return;
  }
  addEdge = true;
  addEdgeBtn.disabled = true;
  runBtn.disabled = false;
  initializeAdjacency();
  setSummary("Edge mode enabled. Select two nodes to create each edge.");
};

const toGraphY = (screenY) => Math.round(blocks.clientHeight - screenY);

const appendBlock = (x, y) => {
  resetBtn.disabled = false;
  const instruction = document.querySelector(".click-instruction");
  if (instruction) instruction.style.display = "none";

  const block = document.createElement("div");
  block.classList.add("block");
  block.style.top = `${y}px`;
  block.style.left = `${x}px`;
  block.style.transform = "translate(-50%, -50%)";
  block.id = String(cnt);
  const graphY = toGraphY(y);
  block.innerHTML = `<span class="node-id">${cnt}</span><span class="node-coord">(${Math.round(x)}, ${graphY})</span>`;
  cnt += 1;

  block.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!addEdge) return;

    block.classList.add("selected-node");
    arr.push(block.id);

    if (arr.length === 2) {
      drawUsingId(arr);
      arr = [];
    }
  });
  blocks.appendChild(block);
  setSummary(`Nodes: ${cnt}. Click "Add edges" when node placement is complete.`);
};

blocks.addEventListener("click", (e) => {
  if (addEdge) return;
  if (cnt >= maxVertices) {
    alert(`Cannot add more than ${maxVertices} vertices.`);
    return;
  }
  const rect = blocks.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  appendBlock(x, y);
});

const drawLine = (x1, y1, x2, y2, nodePair) => {
  const n1 = Number(nodePair[0]);
  const n2 = Number(nodePair[1]);

  if (n1 === n2) {
    resetNodeSelection();
    return;
  }

  if (dist[n1][n2] !== Infinity) {
    resetNodeSelection();
    return;
  }

  const len = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
  const slope = x2 !== x1 ? (y2 - y1) / (x2 - x1) : y2 > y1 ? 90 : -90;
  const weight = Math.max(1, Math.round(len / 10));

  dist[n1][n2] = weight;
  dist[n2][n1] = weight;

  const line = document.createElement("div");
  line.id = getEdgeId(n1, n2);
  line.classList.add("line");
  line.style.width = `${len}px`;
  line.style.left = `${x1}px`;
  line.style.top = `${y1}px`;

  const p = document.createElement("p");
  p.classList.add("edge-weight");
  p.innerText = String(weight);
  p.contentEditable = "true";
  p.inputMode = "numeric";

  p.addEventListener("blur", (event) => {
    const nextWeight = Number(event.target.innerText.trim());
    if (Number.isNaN(nextWeight) || nextWeight <= 0) {
      alert("Enter a valid positive edge weight.");
      event.target.innerText = String(dist[n1][n2]);
      return;
    }
    dist[n1][n2] = nextWeight;
    dist[n2][n1] = nextWeight;
  });

  line.style.transform = `rotate(${
    x1 > x2 ? Math.PI + Math.atan(slope) : Math.atan(slope)
  }rad)`;

  p.style.transform = `rotate(${
    x1 > x2 ? (Math.PI + Math.atan(slope)) * -1 : Math.atan(slope) * -1
  }rad)`;

  line.append(p);
  blocks.appendChild(line);
  resetNodeSelection();
};

const resetNodeSelection = () => {
  document.querySelectorAll(".block").forEach((node) => {
    node.classList.remove("selected-node");
  });
};

const drawUsingId = (nodePair) => {
  const from = getNodeCoords(nodePair[0]);
  const to = getNodeCoords(nodePair[1]);
  drawLine(from.x, from.y, to.x, to.y, nodePair);
};

const reconstructPath = (parent, target) => {
  const path = [];
  let current = target;
  while (current !== -1 && current !== undefined) {
    path.push(current);
    current = parent[current];
  }
  path.reverse();
  return path;
};

const dijkstra = (source) => {
  const distance = new Array(cnt).fill(Infinity);
  const parent = new Array(cnt).fill(-1);
  const visited = new Array(cnt).fill(false);
  const visitOrder = [];

  distance[source] = 0;
  const pq = new MinPriorityQueue();
  pq.push({ node: source, distance: 0 });

  while (!pq.isEmpty()) {
    const current = pq.pop();
    if (!current) break;
    const { node, distance: bestKnownDistance } = current;
    if (visited[node]) continue;
    if (bestKnownDistance > distance[node]) continue;

    visited[node] = true;
    visitOrder.push(node);

    for (let next = 0; next < cnt; next += 1) {
      if (dist[node][next] === Infinity || visited[next]) continue;
      const candidate = distance[node] + dist[node][next];
      if (candidate < distance[next]) {
        distance[next] = candidate;
        parent[next] = node;
        pq.push({ node: next, distance: candidate });
      }
    }
  }

  return { distance, parent, visitOrder };
};

const clearPathVisualization = () => {
  document.querySelectorAll(".line").forEach((line) => {
    line.classList.remove("dimmed-edge", "shortest-path-edge");
  });
  document.querySelectorAll(".block").forEach((block) => {
    block.classList.remove(
      "source-node",
      "destination-node",
      "path-node",
      "dimmed-node"
    );
    const badge = block.querySelector(".path-step-badge");
    if (badge) badge.remove();
  });
  pathBanner.classList.add("hidden");
  pathBannerText.textContent = "";
  pathTraveler.classList.add("hidden");
  if (window.gsap) gsap.killTweensOf(pathTraveler);
};

const animateTraveler = async (path) => {
  if (path.length < 2 || !window.gsap) return;

  pathTraveler.classList.remove("hidden");
  const coords = path.map((nodeId) => getNodeCoords(nodeId));
  gsap.set(pathTraveler, { left: coords[0].x, top: coords[0].y });

  await new Promise((resolve) => {
    const timeline = gsap.timeline({ onComplete: resolve });
    for (let i = 1; i < coords.length; i += 1) {
      timeline.to(pathTraveler, {
        left: coords[i].x,
        top: coords[i].y,
        duration: 0.55,
        ease: "power2.inOut",
      });
    }
  });
};

const animateShortestPath = async (source, target, path, cost) => {
  clearPathVisualization();
  lastAnimatedPath = { source, target, path, cost };
  replayBtn.disabled = false;

  const pathSet = new Set(path);
  document.querySelectorAll(".line").forEach((line) => {
    line.classList.add("dimmed-edge");
  });
  document.querySelectorAll(".block").forEach((block) => {
    if (!pathSet.has(Number(block.id))) {
      block.classList.add("dimmed-node");
    }
  });

  pathBannerText.textContent = `From ${source} to ${target}: ${path.join(
    " → "
  )}  |  Total cost: ${cost}`;
  pathBanner.classList.remove("hidden");
  setSelectedPathText(
    `Shortest path from ${source} to ${target}: ${path.join(" → ")} (cost ${cost})`
  );

  for (let i = 0; i < path.length; i += 1) {
    const nodeId = path[i];
    const nodeEl = document.getElementById(String(nodeId));
    if (!nodeEl) continue;

    nodeEl.classList.remove("dimmed-node");
    nodeEl.classList.add("path-node");

    if (nodeId === source) nodeEl.classList.add("source-node");
    if (nodeId === target) nodeEl.classList.add("destination-node");

    const badge = document.createElement("span");
    badge.className = "path-step-badge";
    if (i === 0) badge.textContent = "S";
    else if (i === path.length - 1) badge.textContent = "E";
    else badge.textContent = String(i);
    nodeEl.appendChild(badge);

    if (i > 0) {
      const edge = document.getElementById(getEdgeId(path[i - 1], path[i]));
      if (edge) {
        edge.classList.remove("dimmed-edge");
        edge.classList.add("shortest-path-edge");
      }
    }

    await wait(450);
  }

  await animateTraveler(path);
};

const replayPathAnimation = async () => {
  if (!lastAnimatedPath) return;
  const { source, target, path, cost } = lastAnimatedPath;
  await animateShortestPath(source, target, path, cost);
};

const showShortestPathToNode = async (targetNode) => {
  if (!latestRun) return;
  const { source, distance, parent } = latestRun;

  document.querySelectorAll(".path-row").forEach((row) => {
    row.classList.remove("active-path-row");
  });

  const activeRow = document.querySelector(`[data-node="${targetNode}"]`);
  if (activeRow) activeRow.classList.add("active-path-row");

  if (distance[targetNode] === Infinity) {
    clearPathVisualization();
    setSelectedPathText(`Node ${targetNode} is not reachable from source ${source}.`);
    replayBtn.disabled = true;
    return;
  }

  const path = reconstructPath(parent, targetNode);
  await animateShortestPath(source, targetNode, path, distance[targetNode]);
};

const renderResults = async (source, distance, parent, visitOrder, destination) => {
  pathContainer.innerHTML = "";
  pathContainer.style.padding = "1rem";

  clearSteps();
  appendStep(`Source selected: Node ${source}.`);
  if (destination !== null) {
    appendStep(`Destination selected: Node ${destination}.`);
  }
  appendStep(
    `Visited order by minimum tentative distance: ${visitOrder.join(" -> ")}.`
  );

  for (let node = 0; node < cnt; node += 1) {
    const row = document.createElement("div");
    row.className = "path-row";
    row.dataset.node = String(node);

    if (distance[node] === Infinity) {
      row.textContent = `Node ${node}: not reachable from node ${source}.`;
      pathContainer.appendChild(row);
      row.addEventListener("click", () => {
        showShortestPathToNode(node);
      });
      continue;
    }

    const path = reconstructPath(parent, node);
    row.textContent = `Node ${node}: distance ${distance[node]}, path ${path.join(
      " -> "
    )}`;
    pathContainer.appendChild(row);
    row.addEventListener("click", () => {
      showShortestPathToNode(node);
    });
  }

  setSummary(
    `Computed shortest paths from node ${source}. Reachable nodes: ${
      distance.filter((d) => d !== Infinity).length
    } / ${cnt}.`
  );

  if (destination !== null) {
    setSelectedPathText(`Animating shortest path from ${source} to ${destination}...`);
    await showShortestPathToNode(destination);
    return;
  }

  setSelectedPathText(
    "Enter Destination Node and click Run, or click any row to animate one path."
  );
};

const clearScreen = () => {
  pathContainer.innerHTML = "";
  pathContainer.style.padding = "0";
  clearPathVisualization();
  document.querySelectorAll(".block").forEach((block) => {
    block.classList.remove("selected-node");
  });
};

const findShortestPath = async () => {
  if (!addEdge) {
    alert('Click "Add edges" first, then create weighted edges.');
    return;
  }

  clearScreen();
  const source = parseNodeInput(sourceInput);
  const destination = parseNodeInput(destInput);

  if (!isValidNode(source)) {
    alert("Please enter a valid source node (example: 0).");
    return;
  }

  if (!isValidNode(destination)) {
    alert("Please enter a valid destination node (example: 3).");
    return;
  }

  if (source === destination) {
    alert("Source and destination must be different nodes.");
    return;
  }

  const { distance, parent, visitOrder } = dijkstra(source);
  latestRun = { source, distance, parent, visitOrder };
  await renderResults(source, distance, parent, visitOrder, destination);
};

const resetDrawingArea = () => {
  document
    .querySelectorAll("#graph-plane .block, #graph-plane .line")
    .forEach((el) => el.remove());

  const instruction = document.querySelector(".click-instruction");
  if (instruction) instruction.style.display = "block";

  addEdgeBtn.disabled = false;
  runBtn.disabled = true;
  resetBtn.disabled = true;
  replayBtn.disabled = true;
  sourceInput.value = "";
  destInput.value = "";
  clearSteps();
  pathContainer.innerHTML = "";
  pathContainer.style.padding = "0";
  clearPathVisualization();
  setSelectedPathText("Enter source and destination, then run the algorithm.");

  cnt = 0;
  dist = [];
  arr = [];
  addEdge = false;
  latestRun = null;
  lastAnimatedPath = null;
  setSummary("Create nodes and edges, then click Run.");
};

const wait = (t) =>
  new Promise((resolve) => {
    setTimeout(resolve, t);
  });
