# Node

 A Node is an object that can be connected to other Nodes (neighbors).

## Fields

- *id* `integer` To identify the node in the grid.
- *tile* `string|number` The tile value on the equivalent map.
- *position* `number[]` A list for the position on [x,y,z].
- *conections* `table` The nodes that are neighbors to this one.
- *objects* `{ ObjectID: boolean }` A list of the objects in this node.
- *is_tile_number* `boolean` A value that stores the type of the tile.
- *num_objects* `number` The number of objects in this node.

## Functions

### getPointId

```lua
function Node.getPointId(x_pos: number, y_pos: number, z_pos: number, width: number, height: number, depth: number)
  -> integer
```

Static helper function that takes the value of a position on the map and its dimensions to create an id for that point

- Arguments:
  - *x_pos* `number`
  - *y_pos* `number`
  - *z_pos* `number`
  - *width* `number`
  - *height* `number`
  - *depth* `number`

- Returns:
  - `integer`

## Methods

### directionToConnected

```lua
(method) Node:directionToConnected(node: any)
  -> direction: number|nil
```

Returns the direction a node is connected to another nil if the node is not connected

- Argument:
  - *node* `any`

- Returns:
  - *direction* `number|nil`

### new

```lua
(method) Node:new(id: number, position: number[])
  -> Node
```

Node constructor

- Arguments:
  - *id* `number` Unique to this node on the graph.
  - *position* `number[]`

- Returns:
  - `Node`

### makeOneWayLinkWith

```lua
(method) Node:makeOneWayLinkWith(node: Node, direction: integer)
```

Connect this node to another.

- Arguments:
  - *node* `Node`
  - *direction* `integer`

### setTile

```lua
(method) Node:setTile(tile: string|number)
```

Sets the value of the node tile and also checks the type of it.

- Argument:
  - *tile* `string|number`

### isTileNumber

```lua
(method) Node:isTileNumber()
  -> boolean
```

Returns if the tile is of type number

- Returns:
  - `boolean`

### hasPortal

```lua
(method) Node:hasPortal()
  -> boolean
```

This function checks if the node has an active portal.

- Returns:
  - `boolean`

### makeTwoWayLinkWith

```lua
(method) Node:makeTwoWayLinkWith(node: Node, direction: integer)
```

Connect this node to another and that another node to this one.

- Arguments:
  - *node* `Node`
  - *direction* `integer`

### clearOneWayLinkWith

```lua
(method) Node:clearOneWayLinkWith(node_to_clear: Node)
```

Delete the link if the connection exist

- Argument:
  - *node_to_clear* `Node`

### clearTwoWayLinkWith

```lua
(method) Node:clearTwoWayLinkWith(node: Node)
```

Deletes the link connecting this and the other node if exists

- Argument:
  - *node* `Node`

### addObject

```lua
(method) Node:addObject(object_id: integer)
```

Adds an object as belonging to this node

- Argument:
  - *object_id* `integer`

### removeObject

```lua
(method) Node:removeObject(object_id: integer)
```

Removes an object from this node

- Argument:
  - *object_id* `integer`

### objectsSize

```lua
(method) Node:objectsSize()
  -> number
```

Returns the number of objects in this node

- Returns:
  - `number`

### hasObjects

```lua
(method) Node:hasObjects()
  -> true: boolean
```

Returns if the objects list of this node is empty.

- Returns:
  - *true* `boolean` True if empty.
