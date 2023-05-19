# NodeRange

 Contains a set of nodes that represent the maximum extent of movement within a given range from a start node.

## Fields

- *start_id* `number` Id of the node from where the range starts.
- *range* `number` Max allowed weight for traversal.
- *node_traversal_weights* `{ NodeID: number }` Map of Node id to their corresponding weight in the range.
- *type_movement* `string` The kind of movement is used to build the range.
- *border* `{ NodeID: number }` Map of Node id that contains the border nodes to this range.
- *graphGetNode* `fun(id: integer):Node|nil`
- *graphIsWallInTheWay* `fun(origin: Node, destiny: Node, direction: number):boolean`
- *map_type* `string`
- *width* `number` Width from the graph map.
- *height* `number` Height from the graph map.
- *depth* `number` Depth from the graph map.


## Methods

### new

```lua
(method) NodeRange:new(settings: table)
  -> NodeRange
```

Defines a new node range.

- Argument:
  - *settings* `table`

- Returns:
  - `NodeRange`

### getIdFromPoint

```lua
(method) NodeRange:getIdFromPoint(point: number[])
  -> integer
```

- Argument:
  - *point* `number[]`

- Returns:
  - `integer`

### hasPoint

```lua
(method) NodeRange:hasPoint(point: number[])
  -> boolean|integer
```

Checks if a given point is contained within the NodeRange, if is contained returns the id of the point, otherwise returns false

- Argument:
  - *point* `number[]`

- Returns:
  - `boolean|integer`

### getReachCostAt

```lua
(method) NodeRange:getReachCostAt(id: integer)
  -> number
```

Returns the sum of all the weights from the tiles traveled to reach this point in the range.
  If the node is not contained in the range or their border, returns -1

- Argument:
  - *id* `integer`

- Returns:
  - `number`

### iterNodes

```lua
(method) NodeRange:iterNodes()
  -> iterator: fun():number|nil, Node|nil
```

Custom iterator that contains the nodes that form the `NodeRange`

- Returns:
  - *iterator* `fun():number|nil, Node|nil`

### iterBorderNodes

```lua
(method) NodeRange:iterBorderNodes()
  -> iterator: fun():number|nil, Node|nil
```

Custom iterator that contains the nodes that form the border of the `NodeRange`

- Returns:
  - *iterator* `fun():number|nil, Node|nil`

### borderHasPoint

```lua
(method) NodeRange:borderHasPoint(point: number[])
  -> boolean|integer
```

Checks if a given point is contained within the border of this NodeRange.
  If it is contained returns the id of the point, otherwise returns false

- Argument:
  - *point* `number[]`

- Returns:
  - `boolean|integer`

### getBorderWeight

```lua
(method) NodeRange:getBorderWeight(id: integer)
  -> number|nil
```

Returns the weight of the border node.
  If is a negative number, the node can not be reached by its neighbors. If nil, the node does not exist on the border.

- Argument:
  - *id* `integer`

- Returns:
  - `number|nil`

### getNode

```lua
(method) NodeRange:getNode(node_id: integer)
  -> Node|nil
```

Makes use of the method getNode from the graph that creates the node range so it can return the node

- Argument:
  - *node_id* `integer`

- Returns:
  - `Node|nil`

### getStartNode

```lua
(method) NodeRange:getStartNode()
  -> Node|nil
```

Gets the initial node from where this range started

- Returns:
  - `Node|nil`

### getStartNodePosition

```lua
(method) NodeRange:getStartNodePosition()
  -> position: number[]|nil
```

If this Range is not empty, return the staring node position.

- Returns:
  - *position* `number[]|nil`

### isStartNodePosition

```lua
(method) NodeRange:isStartNodePosition(position: number[])
  -> boolean
```

Check if a given array for the position is equal to the position of the start node.

- Argument:
  - *position* `number[]`

- Returns:
  - `boolean`

### getAllNodes

```lua
(method) NodeRange:getAllNodes()
  -> table<number, Node>
```

Returns a list of all the nodes in the range

- Returns:
  - `table<number, Node>`

### getAllBoderNodes

```lua
(method) NodeRange:getAllBoderNodes()
  -> table<number, Node>
```

Returns a list with the nodes on the border.

- Returns:
  - `table<number, Node>`

### isWallInTheWay

```lua
(method) NodeRange:isWallInTheWay(origin: Node, destiny: Node, direction: number)
  -> way_is_posible: boolean
```

Check if there is possible to go from one connected node to another.
  It returns false if the destiny node is impassable terrain, or exists a wall in between nodes.

- Arguments:
  - *origin* `Node`
  - *destiny* `Node`
  - *direction* `number`

- Returns:
  - *way_is_posible* `boolean`

### getPathTo

```lua
(method) NodeRange:getPathTo(destination: number[], warranty_shortest_path?: boolean)
  -> path: NodePath
```

Search if there is a path from the start node of the range to the destination.
  Returns a NodePath that contains the nodes.
  Unless the warranty_shortest option is active, will return the first path that finds the point.
  The NodePath is empty if the path does not exist.

- Arguments:
  - *destination* `number[]` Position of the destination.
  - *warranty_shortest_path* `boolean?` Use only if you *absolutely* need the shortest, Can be slower on large maps.

- Returns:
  - *path* `NodePath`
