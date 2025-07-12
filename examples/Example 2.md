# Simple Pathfinder

Sometimes you need to find the optimal path between two specific points. Pajarito provides two pathfinding algorithms: **A*** (fast, heuristic-based) and **Dijkstra** (exhaustive, guaranteed optimal).

## Basic A* Pathfinding

### Setup

We'll use a simple map with some obstacles to demonstrate pathfinding.

```lua
-- Import the lib
local Pajarito = require 'pajarito'

local tile_map = {
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 0, 0, 1, 1, 1, 1 },
    { 1, 0, 0, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 0, 0, 1 },
    { 1, 1, 1, 1, 0, 0, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 }
  }

-- Create the graph representation of the map.
local map_graph = Pajarito.Graph:new{ type= '2D', map= tile_map}

-- Initialize the graph.
map_graph:build()

-- Define weights: 1 = passable, 0 = impassable
local weights = {
    [1] = 1,  -- grass
    [0] = 0   -- obstacle (impassable)
}
map_graph:setWeightMap(weights)
```

### Finding a Path with A*

A* uses heuristics to find paths quickly, making it ideal for real-time pathfinding.

```lua
-- Find path from top-left to bottom-right
local start_pos = {1, 1}
local target_pos = {7, 7}

-- Use A* algorithm (default)
local path, range = map_graph:findPath(start_pos, target_pos)

if path and not path:isEmpty() then
    print("Path found! Length: " .. path:getLen())
    
    -- Print each step in the path
    for step, node in path:iterNodes() do
        local x, y = node.position[1], node.position[2]
        print("Step " .. step .. ": (" .. x .. ", " .. y .. ")")
    end
else
    print("No path found!")
end

--- Output:
-- Path found! Length: 7
-- Step 1: (1, 1)
-- Step 2: (1, 2)
-- Step 3: (1, 3)
-- Step 4: (2, 3)
-- Step 5: (3, 3)
-- Step 6: (4, 3)
-- Step 7: (7, 7)
```

### Finding a Path with Dijkstra

Dijkstra explores all possible paths, guaranteeing the optimal solution but taking more time.

```lua
-- Use Dijkstra algorithm for guaranteed optimal path
local dijkstra_path, dijkstra_range = map_graph:findPathDijkstra(start_pos, target_pos)

if dijkstra_path and not dijkstra_path:isEmpty() then
    print("Dijkstra path found! Length: " .. dijkstra_path:getLen())
    print("Total cost: " .. dijkstra_path.weight)
end
```

## Movement Types

### Manhattan Movement (4-directional)

By default, pathfinding uses Manhattan movement (up, down, left, right only).

```lua
-- Manhattan movement (default)
local manhattan_path = map_graph:findPath({1, 1}, {4, 4})

print("Manhattan path length: " .. manhattan_path:getLen())
```

### Diagonal Movement (8-directional)

Allow diagonal movement for more natural paths.

```lua
-- Diagonal movement allows corner movement
local diagonal_path = map_graph:findPath({1, 1}, {4, 4}, 'diagonal')

print("Diagonal path length: " .. diagonal_path:getLen())
```

## Analyzing the Results

### Path Information

```lua
local path, range = map_graph:findPath({1, 1}, {7, 7})

-- Get path details
local start_node = path:getStart()
local end_node = path:getLast()
print("Start position: ", start_node.position[1], start_node.position[2])
print("End position: ", end_node.position[1], end_node.position[2])
print("Path weight (total cost): ", path.weight)

-- Check if a specific point is in the path
if path:hasPoint({3, 3}) then
    print("Path goes through point (3, 3)")
end
```

### Range Information

The range object contains all explored nodes during pathfinding.

```lua
-- Analyze explored area
local explored_nodes = range:getAllNodes()
print("Total nodes explored: " .. #explored_nodes)

-- Check movement cost to any explored position
local node_id = range:hasPoint({4, 4})
if node_id then
    local cost = range:getReachCostAt(node_id)
    print("Cost to reach (4, 4): " .. cost)
end
```

## When to Use Each Algorithm

### Use A* when:
- **Real-time pathfinding** (games, interactive applications)
- **Large maps** where performance matters
- **Single target** pathfinding
- **Good enough** paths are acceptable

### Use Dijkstra when:
- **Guaranteed optimal** paths are required
- **Small to medium** maps
- **Turn-based games** where computation time is less critical
- **Multiple targets** from the same source (the range contains optimal paths to all explored nodes)