# Range-based Path Marking

Sometimes you do not need to know just how to go from point A to point B, but to know the extent of the range of movement within a specific cost.

## Map with equal weights

### Setup

First, we need to use a base map, and then create a new graph for it. (Note: By default, if no weight is defined **instead is used the value of the tile**)

![A clean map](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_01.png)

```lua
-- Import the lib
local Pajarito = require 'pajarito'

local tile_map = {
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 }
  }

-- Create the graph representation of the map.
local map_graph = Pajarito.Graph:new{ type= '2D', map= tile_map}

-- initialize the graph.
map_graph:build()
```

### Creating a NodeRange

With our map initialized, we then came to create a special kind of object, a `NodeRange`. In their most basic form, the node range just takes the initial starting point from where it will emanate, and the max range, which will be the max reach.

```lua
-- A new node range that starts from x:4 y:4, and has a movement reach of 1
local my_range = map_graph:constructNodeRange({4,4}, 1 )
```

### Knowing the nodes inside the range

![The nodes inside the range](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_02.png)

The `NodeRange` contains useful info to know the nodes that are contained in it using the custom iterator provided and know how many steps take to reach a point in a `NodeRange` even before constructing the path.

```lua
-- We can iterate on the nodes that are inside it.
for k,node in my_range:iterNodes() do
    local x,y = node.position[1], node.position[2]
    local reach_cost = my_range:getReachCostAt(node.id)
    print('Point ( x:'..x..', y: '..y..') reach cost: '..reach_cost)
end

--- Output:
-- Point ( x:3, y: 4) reach cost: 1
-- Point ( x:4, y: 3) reach cost: 1
-- Point ( x:5, y: 4) reach cost: 1
-- Point ( x:4, y: 5) reach cost: 1
-- Point ( x:4, y: 4) reach cost: 0
```

Or asking if a position corresponds with a node inside.

```lua
for y=1, #tile_map do -- height
  for x=1, #tile_map[1] do -- width
    -- Check if this point is in the range.
    local node_id = my_range:hasPoint({x,y})
    if node_id ~= nil then
      local reach_cost = my_range:getReachCostAt(node_id)
      print('Point ( x:'..x..', y: '..y..') reach cost: '..reach_cost)
    end
  end
end

--- Output:
-- Point ( x:4, y: 3) reach cost: 1
-- Point ( x:3, y: 4) reach cost: 1
-- Point ( x:4, y: 4) reach cost: 0
-- Point ( x:5, y: 4) reach cost: 1
-- Point ( x:4, y: 5) reach cost: 1
```

### Knowing the border nodes in the range

![The nodes in the border of the range](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_03.png)

Is also possible to know the nodes that are adjacent to the `NodeRange`, those nodes are called **border nodes**

```lua
for k,node in my_range:iterBorderNodes() do
  local x,y = table.unpack(node.position)
  local reach_cost = my_range:getReachCostAt(node.id)
  print('Point ( x:'..x..', y: '..y..') reach cost: '..reach_cost)
end

---Output:
-- Point ( x:4, y: 6) reach cost: 2
-- Point ( x:5, y: 5) reach cost: 2
-- Point ( x:2, y: 4) reach cost: 2
-- Point ( x:3, y: 5) reach cost: 2
-- Point ( x:4, y: 2) reach cost: 2
-- Point ( x:5, y: 3) reach cost: 2
-- Point ( x:6, y: 4) reach cost: 2
-- Point ( x:3, y: 3) reach cost: 2
```

Or just asking if the position is part of the border.

```lua
for y=1, #tile_map do -- height
  for x=1, #tile_map[1] do -- width
    -- Check if this point is in the border of the range.
    local node_id = my_range:borderHasPoint({x,y})
    if node_id then
      local reach_cost = my_range:getReachCostAt(node_id)
      print('Point ( x:'..x..', y: '..y..') reach cost: '..reach_cost)
    end
  end
end

--- Output:
-- Point ( x:4, y: 2) reach cost: 2
-- Point ( x:3, y: 3) reach cost: 2
-- Point ( x:5, y: 3) reach cost: 2
-- Point ( x:2, y: 4) reach cost: 2
-- Point ( x:6, y: 4) reach cost: 2
-- Point ( x:3, y: 5) reach cost: 2
-- Point ( x:5, y: 5) reach cost: 2
-- Point ( x:4, y: 6) reach cost: 2
```

![A map showing the node range data](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_plain_map_data.png)

### Building a path inside the range

![A short path of nodes](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_04.png)

Once we have our `NodeRange`, we can just ask it to generate a `NodePath` from the start point to another position within it.

```lua
--- Create a path from start position (x:4,y:4) to (x:4,y:5)
local my_path = my_range:getPathTo({4,5})

-- Ask the path their steeps
for steep,node in my_path:iterNodes() do
  local x,y = node.position[1], node.position[2]
  print('Point ( x:'..x..', y: '..y..')')
end

--- Output:
-- Point ( x:4, y: 4)
-- Point ( x:4, y: 5)
```

## Map with different weights

Start by creating a new map with different types of terrain.

![A view of a map with a few different tiles](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_05.png)

```lua
-- Import the lib
local Pajarito = require 'pajarito'

local tile_map = {
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 3, 1, 2, 1, 1 },
    { 1, 1, 3, 1, 2, 1, 1 },
    { 1, 1, 3, 1, 2, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1, 1, 1 }
  }

-- Create the graph representation of the map.
local map_graph = Pajarito.Graph:new{ type= '2D', map= tile_map}

-- initialize the graph.
map_graph:build()
```

Then create a table to define the cost of movement for each of the tiles. Notice how a weight of 0 makes those tiles 'impassable'. Weights can't be negative, every step has to cost something, and Pajarito will stop with an error if it finds a negative one.

```lua
-- Now, we define the weights to be used for 
-- each of our tiles
local table_of_weights = {}
-- the key of the table is the tile we are referencing
-- and the value means their weight.
table_of_weights[1] = 1 --grass    tile 1 -> weigths 1
table_of_weights[2] = 3 --sand     tile 2 -> weigths 2
table_of_weights[3] = 0 --mountain tile 3 -> weigths 0 (impassable)

-- Inform to the graph to use this table to lookup for weight info.
map_graph:setWeightMap(self.table_of_weights)
```

With this new map, we can create a new `NodeRange` and see how it is now affected by the weights.

```lua
-- A new node range that starts from x:4 y:4, and has a movement reach of 5
local my_range = map_graph:constructNodeRange({4,4}, 5)

-- We can iterate on the nodes that are inside it.
for k,node in my_range:iterNodes() do
    local x,y = node.position[1], node.position[2]
    print('Point ( x:'..x..', y: '..y..')')
end
```

The following map illustrates the change.

![Showing the node range](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_weight_reach.png)

## Diagonal Directions

To allow movement along the corners, at the moment to construct the `NodeRange`, we can specify the direction.

```lua
-- A new node range that starts from x:4 y:4, and has a 
-- movement reach of 5 in a diagonal direction.
local my_range = map_graph:constructNodeRange({4,4}, 4, 'diagonal')

-- We can iterate on the nodes that are inside it.
for k,node in my_range:iterNodes() do
    local x,y = node.position[1], node.position[2]
    print('Point ( x:'..x..', y: '..y..')')
end
```

Is important to take into account that in `diagonal`, the range gets a boost because each previous node gets its reach increased between 2 to 4 extra nodes to expand compared to `manhattan`.

![Showing the node range in diagonal](https://raw.githubusercontent.com/wiki/Calaverd/PajaritoPathfinder/rcs/example_01_diagonal.png)
