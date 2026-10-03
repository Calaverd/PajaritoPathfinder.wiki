# Using Directions and Walls

Walls allow you to create barriers between adjacent tiles without making the tiles themselves impassable. This is perfect for creating doors, fences, or directional obstacles.

## Understanding Directions

Pajarito uses numeric directions that are **powers of 2**, allowing them to be combined using bitwise operations:

```lua
-- Import the lib
local Pajarito = require 'pajarito'

-- The directions module has the functions to work with directions
local Directions = Pajarito.directions
-- and keeps the numbers of each direction in its `values` table.
-- We will use them a lot, so let's give them a short name.
local dir = Directions.values

-- Basic 4-directional movement (powers of 2)
print("West/Left:", dir.LEFT)   -- 1  
print("North/Up:", dir.UP)      -- 4 
print("East/Right:", dir.RIGHT) -- 16 
print("South/Down:", dir.DOWN)  -- 64 

-- Diagonal directions
print("Northwest:", dir.UP_LEFT)     -- 2  
print("Northeast:", dir.UP_RIGHT)    -- 8  
print("Southeast:", dir.DOWN_RIGHT)  -- 32
print("Southwest:", dir.DOWN_LEFT)   -- 128
```

### Why These Specific Numbers?

The direction values are **powers of 2** because they can be combined using **bitwise OR** operations. This allows a single number to represent multiple directions:

```lua
-- Individual directions
local north = 4    -- binary: 000100
local east = 16    -- binary: 010000
local south = 64   -- binary: 1000000

-- Combined directions using bitwise OR
local north_and_east = 4 + 16    -- 20 (binary: 010100)
local all_three = 4 + 16 + 64    -- 84 (binary: 1010100)

-- This is what mergeDirections() does internally
local combined = Directions.mergeDirections(dir.UP, dir.RIGHT)
print("Combined wall value:", combined)  -- 20


```

## Setting Up Walls

### Basic Wall Creation

```lua
local tile_map = {
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 }
}

-- Create the graph
local map_graph = Pajarito.Graph:new{ type= '2D', map= tile_map}
map_graph:build()

-- Set a wall that blocks movement between (3,3) and (3,2)
map_graph:setWall({3, 3}, dir.UP)

-- This blocks movement in BOTH directions:
-- - From (3,3) to (3,2) 
-- - From (3,2) to (3,3)
-- You only need to set the wall once!
```

### Multiple Direction Walls

You can create walls that block multiple directions from the same position:

```lua
-- Block both North and East movement from (2,2)
map_graph:setWall({2, 2}, dir.UP, dir.RIGHT)

-- This creates a combined wall value: 4 + 16 = 20
-- Each wall blocks bidirectionally
```

### Removing Walls at a Specific Position

To remove walls at a specific position, call `setWall()` with **only the position** (no direction arguments):

```lua
-- Set some walls first
map_graph:setWall({3, 3}, dir.UP, dir.RIGHT)

-- Remove ALL walls at position (3,3) only
map_graph:setWall({3, 3})  -- No directions = removes walls at this position

-- This only affects position (3,3) - walls at other positions remain unchanged
-- The wall entry at (3,3) is completely removed from the walls map
```

### Building Walls from Lists

For complex wall layouts, use the bulk wall creation method:

```lua
local wall_list = {
    { {2, 2}, dir.UP, dir.RIGHT },     -- Block North and East from (2,2)
    { {3, 3}, dir.DOWN },                     -- Block South from (3,3)  
    { {4, 3}, dir.LEFT, dir.DOWN }    -- Block West and South from (4,3)
}

map_graph:buildWalls(wall_list)
```

## Checking and Managing Walls

### Inspecting Wall Configuration

```lua
-- Check if there's a wall at a specific position
local wall_value = map_graph:getWallAt({2, 2})
if wall_value then
    print("Wall found at (2,2) with value:", wall_value)
    
    -- Check specific directions using bitwise operations
    if Directions.isWallFacingDirection(wall_value, dir.UP) then
        print("Wall blocks North movement")
    end
    if Directions.isWallFacingDirection(wall_value, dir.RIGHT) then
        print("Wall blocks East movement")  
    end
    
    -- Split the combined wall back into individual directions
    local individual_walls = Directions.splitDirections(wall_value)
    print("Individual wall directions:")
    for _, direction in ipairs(individual_walls) do
        print("  Direction:", direction, "Name:", Directions.names[direction])
    end
end
```

### Understanding Wall Values

```lua
-- Demonstrate how wall values combine
map_graph:setWall({3, 3}, dir.UP, dir.RIGHT, dir.DOWN)

local wall_value = map_graph:getWallAt({3, 3})
print("Combined wall value:", wall_value)  -- Should be 4 + 16 + 64 = 84

-- You can manually calculate combined values
local manual_combination = Directions.mergeDirections(dir.UP, dir.RIGHT, dir.DOWN)
print("Manual combination:", manual_combination)  -- Same result: 84
```

## Wall Behavior in Pathfinding

### Testing Wall Effects

```lua
-- Create a simple map with walls
local tile_map = {
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 },
    { 1, 1, 1, 1, 1 }
}

local map_graph = Pajarito.Graph:new{ type= '2D', map= tile_map}
map_graph:build()

-- Create a "wall corridor" - force path to go around
local walls = {
    { {2, 2}, dir.RIGHT },   -- Block between (2,2) and (3,2)
    { {2, 3}, dir.RIGHT },   -- Block between (2,3) and (3,3)  
    { {2, 4}, dir.RIGHT }    -- Block between (2,4) and (3,4)
}

map_graph:buildWalls(walls)

-- Now find a path that must go around the wall corridor
local path = map_graph:findPath({1, 3}, {4, 3})

if path and not path:isEmpty() then
    print("Path found despite walls:")
    for step, node in path:iterNodes() do
        local x, y = node.position[1], node.position[2]
        print("Step " .. step .. ": (" .. x .. ", " .. y .. ")")
    end
end

--- Output:
-- Path found despite walls:
-- Step 1: (1, 3)
-- Step 2: (1, 2)
-- Step 3: (2, 2)
-- Step 4: (2, 1)
-- Step 5: (3, 1)
-- Step 6: (3, 2)
-- Step 7: (3, 3)
-- Step 8: (4, 3)
```

### Iterating Through All Walls

```lua
-- Iterate through all walls in the graph
for position, wall_value in map_graph:iterWalls() do
    local x, y = position[1], position[2]
    if x ~= -1 and y ~= -1 then  -- Valid position
        print("Wall at (" .. x .. ", " .. y .. ") with value:", wall_value)
        
        -- Show which directions are blocked
        local directions = Directions.splitDirections(wall_value)
        for _, dir in ipairs(directions) do
            print("  Blocks:", Directions.names[dir])
        end
    end
end
```

## Advanced Wall Techniques

### Creating Doors (Dynamic Walls)

```lua
-- You can dynamically add/remove walls to simulate doors
local door_position = {3, 3}

-- Close the door (add wall)
map_graph:setWall(door_position, dir.UP)

-- Test pathfinding with door closed
local path_closed = map_graph:findPath({3, 4}, {3, 2})
print("Path length with door closed:", path_closed:getLen())

-- Open the door (remove walls at this position only)
map_graph:setWall(door_position)  -- No directions = removes walls at this position

-- Test pathfinding with door open
local path_open = map_graph:findPath({3, 4}, {3, 2})
print("Path length with door open:", path_open:getLen())
```

### Room Boundaries

Create enclosed areas using multiple walls:

```lua
-- Create a room with walls on all sides
local room_walls = {
    { {3, 2}, dir.UP, dir.RIGHT, dir.LEFT },   -- North wall
    { {3, 3}, dir.RIGHT, dir.LEFT },                  -- Side walls  
    { {3, 4}, dir.DOWN, dir.RIGHT, dir.LEFT }  -- South wall
}

map_graph:buildWalls(room_walls)

-- Leave one opening (door) by not walling one side
-- This creates a room with a single entrance
```

### Testing Wall Integrity

```lua
-- Test if two adjacent positions are separated by a wall
local pos_a = {2, 2}
local pos_b = {3, 2}  -- East of pos_a

-- Super simple API - direction is automatically detected!
if map_graph:hasWallBetween(pos_a, pos_b) then
    print("Wall blocks movement from (2,2) to (3,2)")
else
    print("No wall blocking movement from (2,2) to (3,2)")
end

-- Test all adjacent positions easily
local center = {3, 3}
local adjacent_positions = {
    {2, 3}, -- West
    {4, 3}, -- East  
    {3, 2}, -- North
    {3, 4}, -- South
    {2, 2}, -- Northwest
    {4, 2}, -- Northeast
    {2, 4}, -- Southwest
    {4, 4}  -- Southeast
}

print("Testing walls around position (3,3):")
for _, adjacent_pos in ipairs(adjacent_positions) do
    if map_graph:hasWallBetween(center, adjacent_pos) then
        local x, y = adjacent_pos[1], adjacent_pos[2]
        print("  Wall blocks movement to (" .. x .. ", " .. y .. ")")
    end
end

-- For explicit direction control, use the original method
if map_graph:isWallBetween(pos_a, pos_b, dir.RIGHT) then
    print("Explicit direction check: Wall blocks eastward movement")
end
```

Just like `setWall`, the checks also understand the names of the directions and the aliases you defined, so `map_graph:isWallBetween(pos_a, pos_b, 'RIGHT')` works too. Use whichever reads better to you. And if you misspell one, say `'RIGTH'`, Pajarito stops with an error instead of quietly telling you there is no wall.

### Clearing All Walls vs. Clearing Specific Position

```lua
-- Remove all walls from the entire graph
map_graph:clearWalls()  -- Affects ALL positions

-- Remove walls from a specific position only
map_graph:setWall({3, 3})  -- Only affects position (3,3)

-- Or rebuild with a new wall configuration
local new_walls = {
    { {1, 1}, dir.RIGHT, dir.DOWN }
}
map_graph:buildWalls(new_walls)
```

## Walls vs. Impassable Terrain

### When to Use Walls:
- **Room boundaries** and enclosed areas
- **Doors and gates** (dynamic barriers)
- **Maze construction** 
- **Tactical positioning** (cover, chokepoints)
- **Partial blocking** where tiles remain passable

### When to Use Impassable Terrain (weight 0):
- **Complete tile blocking** (rocks, water, mountains)
- **Large obstacle areas**
- **Static, permanent obstacles**
- **Simpler obstacle layouts**

**Key Points:**
- Walls are **bidirectional by default** - one wall blocks both directions
- Direction values are **powers of 2** for efficient bitwise combination
- Use `setWall(position)` with **no directions** to remove walls at that specific position only
- Wall values combine using **bitwise OR** (addition when no overlap)