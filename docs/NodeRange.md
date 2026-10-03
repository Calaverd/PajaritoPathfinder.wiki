# NodeRange

 Contains a set of nodes that represent the maximum extent of movement within a given range from a start node.

## Fields

- *start_id* `number` Id of the node from where the range starts.
- *range* `number` Max allowed weight for traversal.
- *node_traversal_weights* `table<integer, number>` Map of Node id to their corresponding weight in the range.
- *type_movement* `string` The kind of movement is used to build the range.
- *border* `table<integer, number>` Map of Node id that contains the border nodes to this range.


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
  If is a negative number, the node can not be reached by its neighbours. If nil, the node does not exist on the border.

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
(method) NodeRange:isWallInTheWay(origin: Node, destiny: Node, direction: integer)
  -> way_is_posible: boolean
```

Check if there is possible to go from one connected node to another.
  It returns false if the destiny node is impassable terrain, or exists a wall in between nodes.

- Arguments:
  - *origin* `Node`
  - *destiny* `Node`
  - *direction* `integer`

- Returns:
  - *way_is_posible* `boolean`

### getCheapestNeighbors

```lua
(method) NodeRange:getCheapestNeighbors(node: Node, closestToStart: fun(a: Node, b: Node):boolean)
  -> cheapest_neighbors: Heap|nil
  2. their_weight: number|nil
```

Finds the neighbours this node can step back to: the ones that are cheapest to reach from the start of the range.
  Several neighbours can tie, so they come in a heap that pops first the one closest to the start.
  Returns nil if there is no neighbour to step back to.

- Arguments:
  - *node* `Node`
  - *closestToStart* `fun(a: Node, b: Node):boolean`

- Returns:
  - *cheapest_neighbors* `Heap|nil`
  - *their_weight* `number|nil`

### getBranchTo

```lua
(method) NodeRange:getBranchTo(node: Node, solved_branches: table<integer, table|NodePath>)
  -> branch: NodePath|nil
```

Gives the path from the start of the range to this node.
  This is the memoization that keeps the warranty of `getPathTo` fast. Every tie on the way back opens a new branch, and every branch meets more ties, so solving each branch from scratch doubles the work at every tie. But the path to a node is the same no matter which branch asks for it, so each node is solved once and remembered in `solved_branches`.
  Returns nil if the node is still being solved further up the recursion: going back through it would walk in a circle.

- Arguments:
  - *node* `Node`
  - *solved_branches* `table<integer, table|NodePath>` The branches solved so far.

- Returns:
  - *branch* `NodePath|nil`

### getShortestBranch

```lua
(method) NodeRange:getShortestBranch(candidates: Heap, solved_branches: table<integer, table|NodePath>)
  -> shortest: NodePath|nil
```

Solves the branch behind each of the candidates and returns the one with fewest steps. On a tie, the candidate closest to the start wins, as it is the first to come out of the heap.
  Returns nil if every candidate is still being solved.

- Arguments:
  - *candidates* `Heap` The tied neighbours, see getCheapestNeighbors.
  - *solved_branches* `table<integer, table|NodePath>`

- Returns:
  - *shortest* `NodePath|nil`

### getPathTo

```lua
(method) NodeRange:getPathTo(destination: number[], warranty_shortest_path?: boolean, solved_branches?: table<integer, table|NodePath>)
  -> path: NodePath
```

Search if there is a path from the start node of the range to the destination.
  Returns a NodePath that contains the nodes.
  Unless the warranty_shortest option is active, will return the first path that finds the point.
  The NodePath is empty if the path does not exist.

- Arguments:
  - *destination* `number[]` Position of the destination.
  - *warranty_shortest_path* `boolean?` Use only if you *absolutely* need the shortest, Can be slower on large maps.
  - *solved_branches* `table<integer, table|NodePath>?` Internal, shared by the recursive calls, see getBranchTo.

- Returns:
  - *path* `NodePath`
