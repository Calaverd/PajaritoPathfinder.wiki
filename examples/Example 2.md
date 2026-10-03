# Simple Pathfinder

Sometimes you need to find the best path between two specific points. Pajarito gives you two ways to do it, **A*** and **Dijkstra**. Here is the good news first: both of them find the cheapest path. What changes is how much of the map they look at before they find it, and we will see why in a moment.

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

Imagine you are looking for a friend's house in a city you don't know. You could walk every street around you, one block further each time, until you bump into it. Or you could look at where the house is and walk the streets that point that way first. A* does the second thing. For every tile it could explore next, it adds up what it took to get there plus a guess of what is left to the target, and it explores the tile with the smallest total first.

The trick that makes A* trustworthy is that its guess is never bigger than the real cost. It may think the target is a bit further than it is, but never closer. Thanks to that, it can't skip a cheaper path by accident, and the path it finds is the cheapest one.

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
-- Path found! Length: 13
-- Step 1: (1, 1)
-- Step 2: (2, 1)
-- Step 3: (3, 1)
-- Step 4: (4, 1)
-- Step 5: (4, 2)
-- Step 6: (4, 3)
-- Step 7: (4, 4)
-- Step 8: (4, 5)
-- Step 9: (4, 6)
-- Step 10: (5, 6)
-- Step 11: (6, 6)
-- Step 12: (7, 6)
-- Step 13: (7, 7)
```

Notice that the length counts the nodes, and the start is one of them. So 13 nodes means 12 steps, and since every tile here weighs 1, the path costs 12.

### Finding a Path with Dijkstra

Dijkstra is the walker from our city example. It doesn't know where the target is, so it spreads out from the start like a ripple in a pond, always exploring the cheapest tile it hasn't seen yet. By the time the ripple reaches the target, it has already looked at every tile that is cheaper to reach.

```lua
local dijkstra_path, dijkstra_range = map_graph:findPathDijkstra(start_pos, target_pos)

if dijkstra_path and not dijkstra_path:isEmpty() then
    print("Dijkstra path found! Length: " .. dijkstra_path:getLen())
    print("Total cost: " .. dijkstra_path.weight)
    print("Tiles explored: " .. #dijkstra_range:getAllNodes())
end

--- Output:
-- Dijkstra path found! Length: 13
-- Total cost: 12
-- Tiles explored: 41
```

Look at the numbers side by side. Both paths cost 12, but A* only needed to explore 24 tiles, while Dijkstra explored 41. That is the whole difference between them, and it grows with the size of the map.

One small detail. When several paths cost exactly the same, the two algorithms may pick different ones, so don't be surprised if they take different turns. The cost will always match.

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
print("Diagonal path cost: " .. diagonal_path.weight)

--- Output:
-- Diagonal path length: 6
-- Diagonal path cost: 5.0009999999999994
```

That cost looks strange at first, so let's take it apart. The path has 5 steps. Four of them cross a tile by one of its sides and cost 1 each. The other one crosses a tile by a corner, and a corner step costs the weight of the tile times `1.001`. So the total is 4 + 1.001 = 5.001. The long tail of nines is just how computers store decimal numbers, if you are curious you can read about [floating-point arithmetic](https://en.wikipedia.org/wiki/Floating-point_arithmetic).

Why charge a corner a tiny bit more? Picture two paths that reach the same tile, one going straight and the other zigzagging through corners. If both cost the same, the pathfinder has no reason to prefer one, and your character may wobble around for no reason. The extra `0.001` breaks the tie in favour of the straight path. It is so small that it never adds up to a whole step, so it can't send the path the long way around.

If you want corners to cost something different, set `diagonal_cost` in the graph settings:

```lua
-- A corner costs what it really measures, about 1.41 times a side
local map_graph = Pajarito.Graph:new{ type= '2D', map= tile_map, diagonal_cost= math.sqrt(2) }

-- A corner costs the same as a side
local map_graph = Pajarito.Graph:new{ type= '2D', map= tile_map, diagonal_cost= 1 }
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

Since both give you the cheapest path, the question is not which one is better. The question is what you need besides the path.

### Use A* (`findPath`) when:
- You need the path to **one target**, which is the most common case.
- **Speed matters**, like in a real-time game or on a large map.

### Use Dijkstra (`findPathDijkstra`) when:
- You want to **reuse the range** for other targets from the same start. Remember the ripple? Dijkstra explores evenly around the start, so its range knows the cheapest cost to every tile it touched. The range of A* leans towards the target, so it only knows about that side of the map.
- The map has **portals or wrapping**. A portal can take you across the map in one step, so there is no honest way to guess the distance left. In that case A* stops guessing and does exactly the same work as Dijkstra.