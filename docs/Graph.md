# Graph

 A class for the representation of maps as a Graph. Is composed of nodes and allows for operations on them.

## Fields

- *node_map* `{ number: Node }` A list of all the nodes on this graph.
- *weight_map* `table<number, number>` A map for the weight of tiles.
- *walls* `table<number, number>` A map for node id and wall.
- *portals* `table<number, integer[]>` A list of the active portals with the nodes it connects.
- *objects* `{ ObjectID: integer }` A map to keep track of the position of objects useful to handle entities that move around the map.
- *objects_ref* `{ ObjectID: table }` A map to get the object referenced by the object_id.
- *object_groups* `{ string: { ObjectID: boolean } }` To store the groups of the objects.
- *settings* `table` A map that contains contextual info to build the graph.


## Methods

### new

```lua
(method) Graph:new(settings: table)
  -> Graph
```

Graph object constructor

- Argument:
  - *settings* `table` Instructions about how to create this graph.

- Returns:
  - `Graph`

### getNode

```lua
(method) Graph:getNode(id_node: integer)
  -> Node|nil
```

Returns the node with that id if exists in the graph, otherwise nil.

- Argument:
  - *id_node* `integer`

- Returns:
  - `Node|nil`

### getNodeAt

```lua
(method) Graph:getNodeAt(position: number[])
  -> Node|nil
```

Returns the node at the given position if it exists in the graph, otherwise nil.

- Argument:
  - *position* `number[]`

- Returns:
  - `Node|nil`

### addNode

```lua
(method) Graph:addNode(node: Node)
```

Adds a node to this graph.

- Argument:
  - *node* `Node`

### updateNodeTile

```lua
(method) Graph:updateNodeTile(position: number[], tile: string|number)
```

Takes the position of a node in the graph and updates the contained tile value.

- Arguments:
  - *position* `number[]`
  - *tile* `string|number`

### connectNodeToNeighbors

```lua
(method) Graph:connectNodeToNeighbors(new_node: Node, x: number, y: number, z: number, width: number, height: number, deep: number)
```

Adds a node to the graph to connect it to its neighbors if they exist or there is no wall between them.
  Needs some contextual info about node position and the graph dimensions.

- Arguments:
  - *new_node* `Node`
  - *x* `number`
  - *y* `number`
  - *z* `number`
  - *width* `number`
  - *height* `number`
  - *deep* `number`

### createPortalBetween

```lua
(method) Graph:createPortalBetween(point_a: number[], point_b: number[])
  -> success: boolean
```

This function connects to points if they exist inside the map to each other, so the pathfinder can work between them. If one point is outside the map or has already a portal, the operation is aborted

- Arguments:
  - *point_a* `number[]`
  - *point_b* `number[]`

- Returns:
  - *success* `boolean`

### removePortalBetween

```lua
(method) Graph:removePortalBetween(point_a: number[], point_b: number[])
  -> success: boolean
```

This function removes a connection between nodes if one point is outside the map or the points are not connected, then the operation is aborted.

- Arguments:
  - *point_a* `number[]`
  - *point_b* `number[]`

- Returns:
  - *success* `boolean`

### setWeightMap

```lua
(method) Graph:setWeightMap(new_weight_map: table<number, number>)
```

Sets the given table as the weight_map

- Argument:
  - *new_weight_map* `table<number, number>`

### hasPoint

```lua
(method) Graph:hasPoint(point: number[])
  -> boolean
```

- Argument:
  - *point* `number[]`

- Returns:
  - `boolean`

### setWall

```lua
(method) Graph:setWall(position: number[], ...string|number)
```

Adds a new wall in the given position with the given facing orientations. If no directions are provided, removes all walls at that position.

- Arguments:
  - *position* `number[]`
  - *...* `string|number`

### getWallAt

```lua
(method) Graph:getWallAt(position: number[])
  -> number|nil
```

Returns the wall value at the given position.
  If there is no wall, returns a nil value

- Argument:
  - *position* `number[]`

- Returns:
  - `number|nil`

### buildWalls

```lua
(method) Graph:buildWalls(list_of_walls: any[])
```

A helper function that sets the walls from a given list in the format { {position}, direction_a, direction_b, ... }

- Argument:
  - *list_of_walls* `any[]`

### clearWalls

```lua
(method) Graph:clearWalls()
```

Deletes all the walls in the graph

### iterWalls

```lua
(method) Graph:iterWalls()
  -> iterator: fun():number[]|nil, number|nil
```

Custom iterator for the graph walls, it returns the position and the value. If the wall position is outside the graph, return a list fill with -1

- Returns:
  - *iterator* `fun():number[]|nil, number|nil`

### addObject

```lua
(method) Graph:addObject(object: table, position: number[], groups?: string[])
  -> object_id: integer
```

Adds a new object.
  Objects are entities that can move around the map
  Retruns an `object_id` to handle the object.  **This function does not care to check if the new position is a valid one.**

- Arguments:
  - *object* `table` And object to add.
  - *position* `number[]` Position of the node where this object will be added.
  - *groups* `string[]?` A set of custom groups to the ones this object bellows see Graph:setObjectRules.

- Returns:
  - *object_id* `integer`

### translateObject

```lua
(method) Graph:translateObject(object_to_move: integer|table, new_position: number[])
  -> result: boolean
```

Moves an object from its current position on the graph to a new one.

- Arguments:
  - *object_to_move* `integer|table` The object to move itself or its id.
  - *new_position* `number[]`

- Returns:
  - *result* `boolean` Result if the translation could be fulfilled.

### getObjectsAt

```lua
(method) Graph:getObjectsAt(position: number[])
  -> table[]|nil
```

If exists one or more objects in a position return a list with the objects, otherwise nil.

- Argument:
  - *position* `number[]`

- Returns:
  - `table[]|nil`

### removeObject

```lua
(method) Graph:removeObject(object_to_remove: any)
```

Removes the object references in the graph

- Argument:
  - *object_to_remove* `any` The object to delete itself or its id.

### buildFrom2DMap

```lua
(method) Graph:buildFrom2DMap(map_2d: table)
```

Fills the node_map of the graph using the 2D map given by the user in the settings.

- Argument:
  - *map_2d* `table` The 2D map to start building the graph.

### build

```lua
(method) Graph:build()
```

Starts building the Graph from the instructions given in the settings

### newNodeHeap

```lua
(method) Graph:newNodeHeap()
  -> Heap
```

Creates a new priority heap that will contain Nodes and stores them based on their weight.

- Returns:
  - `Heap`

### newNodeHeapAStar

```lua
(method) Graph:newNodeHeapAStar(target: number[], type_movement?: string)
  -> Heap
```

Creates a new priority heap for A* that will contain Nodes and stores them based on their accumulated weight plus an estimate of the remaining cost to the target.
  The estimate never overestimates, so the path found is the cheapest.

- Arguments:
  - *target* `number[]` Position of the destiny node.
  - *type_movement* `string?` Manhattan or diagonal.

- Returns:
  - `Heap`

### getDimensions

```lua
(method) Graph:getDimensions()
  -> width: number
  2. height: number
  3. depth: number
```

Returns the width, height and depth of the map.

- Returns:
  - *width* `number`
  - *height* `number`
  - *depth* `number`

### positionToMapId

```lua
(method) Graph:positionToMapId(position: number[])
  -> id: integer
```

Converts a position given as a list to the corresponding node ID in the map. The ID is constructed based on the graph's settings  (dimensions of the map). Returns the node ID.

- Argument:
  - *position* `number[]` The position with the x, y, and z coordinates packed.

- Returns:
  - *id* `integer` Id corresponds to the given position in the graph's map.

### getNodeWeight

```lua
(method) Graph:getNodeWeight(node: Node)
  -> number
```

Returns the weight of this node in the current weight_map.
  If the node is not in the weight_map, return the tile of the node if is a number.
  If the tile of the node is not a number, returns the weight as impassable.
  Negative weights are an error: the searches only work when every step costs something.

- Argument:
  - *node* `Node`

- Returns:
  - `number`

### getDiagonalCost

```lua
(method) Graph:getDiagonalCost()
  -> number
```

How much more expensive is to cross a tile corner than to cross one of its sides.
  By default a corner is barely more expensive, just enough to prefer a straight step when both cost the same. Set `diagonal_cost` on the graph settings to tune it,  `math.sqrt(2)` charges a corner for what it really measures and 1 makes a corner as cheap as a side.

- Returns:
  - `number`

### getStepCost

```lua
(method) Graph:getStepCost(destiny: Node, direction: integer)
  -> number
```

Returns what it costs to step into a node coming from one of their neighbours. Going by a corner costs more than going by a side.

- Arguments:
  - *destiny* `Node` The node being stepped into.
  - *direction* `integer` The direction followed to get there.

- Returns:
  - `number`

### isBlockedByObject

```lua
(method) Graph:isBlockedByObject(node: Node, collition_groups?: string[])
  -> boolean
```

Do a check against the objects in the node. and if one is on the collision groups, then the node is considered blocked.

- Arguments:
  - *node* `Node`
  - *collition_groups* `string[]?`

- Returns:
  - `boolean`

### isWallInTheWay

```lua
(method) Graph:isWallInTheWay(start: Node, destiny: Node, direction: integer)
  -> way_is_posible: boolean
```

Check if there is possible to go from one connected node to another.
  It returns false if the destiny node is impassable terrain, or exists a wall in between nodes.

- Arguments:
  - *start* `Node`
  - *destiny* `Node`
  - *direction* `integer`

- Returns:
  - *way_is_posible* `boolean`

### isWallBetween

```lua
(method) Graph:isWallBetween(start_pos: number[], destiny_pos: number[], direction: integer)
  -> way_is_blocked: boolean
```

Check if there is a wall blocking movement between two positions. User-friendly wrapper that takes positions instead of nodes.

- Arguments:
  - *start_pos* `number[]`
  - *destiny_pos* `number[]`
  - *direction* `integer`

- Returns:
  - *way_is_blocked* `boolean`

### hasWallBetween

```lua
(method) Graph:hasWallBetween(start_pos: number[], destiny_pos: number[])
  -> way_is_blocked: boolean
```

Check if there is a wall blocking movement between two adjacent positions. Automatically detects the direction based on position difference. Only works for adjacent positions (1 tile apart in cardinal/diagonal directions).

- Arguments:
  - *start_pos* `number[]`
  - *destiny_pos* `number[]`

- Returns:
  - *way_is_blocked* `boolean`

### isImpassable

```lua
(method) Graph:isImpassable(destiny: any)
  -> boolean
```

- Argument:
  - *destiny* `any`

- Returns:
  - `boolean`

### constructNodeRange

```lua
(method) Graph:constructNodeRange(start: number[], max_cost: number, type_movement?: string, collition_groups?: string[])
  -> range: NodeRange
```

Creates a range of nodes that contains all possible paths with the specified maximum movement cost from the starting point.  

```lua
 local start = {2,2}
 local max_cost = 5
 local node_range_a = my_graph:constructNodeRange(start, max_cost, 'manhattan')
```

- Arguments:
  - *start* `number[]` Starting point.
  - *max_cost* `number` Max cost of the paths contained.
  - *type_movement* `string?` Manhattan or diagonal.
  - *collition_groups* `string[]?` A list of object groups to consider as impassable terrain.

- Returns:
  - *range* `NodeRange`

### findPath

```lua
(method) Graph:findPath(start: number[], target: number[], type_movement?: string, collition_groups?: string[])
  -> NodePath|nil
  2. NodeRange|nil
```

This function uses the A* algorithm to return the node range and the path to get to the point. if no path is found, it returns nothing.

- Arguments:
  - *start* `number[]` Position of the start point in the grid.
  - *target* `number[]` Position of the target point in the grid.
  - *type_movement* `string?` Manhattan or diagonal.
  - *collition_groups* `string[]?` A list of object groups to consider as impassable terrain.

- Returns:
  - `NodePath|nil`
  - `NodeRange|nil`

### findPathDijkstra

```lua
(method) Graph:findPathDijkstra(start: number[], target: number[], type_movement?: string, collition_groups?: string[])
  -> NodePath|nil
  2. NodeRange|nil
```

This function uses the Dijkstra algorithm to return the node range and the path to get to the point. if no path is found, it returns nothing

- Arguments:
  - *start* `number[]` Position of the start point.
  - *target* `number[]`
  - *type_movement* `string?` Manhattan or diagonal.
  - *collition_groups* `string[]?` A list of object groups to consider as impassable terrain.

- Returns:
  - `NodePath|nil`
  - `NodeRange|nil`
