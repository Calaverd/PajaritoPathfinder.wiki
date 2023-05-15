# NodePath

 A class that contains the necessary nodes to follow to traverse from one node to another.

## Fields

- *node_list* `Node[]` A list of the nodes in the path.
- *weight* `number` The cost of traversing this path in the range.
- *contains* `{ NodeID: number }` A map to check if the path has a node and its steep number.
- *width* `number` Width from the graph map.
- *height* `number` Height from the graph map.
- *depth* `number` Depth from the graph map.


## Methods

### new

```lua
(method) NodePath:new(weight: number, map_size: number[])
  -> NodePath
```

Defines a new node range.

- Arguments:
  - *weight* `number`
  - *map_size* `number[]`

- Returns:
  - `NodePath`

### addNode

```lua
(method) NodePath:addNode(node: Node)
```

Adds a node

- Argument:
  - *node* `Node`

### getLen

```lua
(method) NodePath:getLen()
  -> length: integer
```

Give the number of nodes on the path.

- Returns:
  - *length* `integer`

### isEmpty

```lua
(method) NodePath:isEmpty()
  -> boolean
```

A function that checks if the path contains nodes

- Returns:
  - `boolean`

### getStart

```lua
(method) NodePath:getStart()
  -> Node|nil
```

Gets the starting node of the path.
  If the path is empty returns nil

- Returns:
  - `Node|nil`

### getLast

```lua
(method) NodePath:getLast()
  -> Node|nil
```

Gets the last node of the path.
  If the path is empty returns nil

- Returns:
  - `Node|nil`

### getNodeAtSteep

```lua
(method) NodePath:getNodeAtSteep(steep: number)
  -> Node|nil
```

Gets the node at a given steep. If there is no node in that steep, returns nil.

- Argument:
  - *steep* `number`

- Returns:
  - `Node|nil`

### getStepAtNode

```lua
(method) NodePath:getStepAtNode(node: Node)
  -> number|nil
```

Returns in what steep this node is. If there is no node in the path, return nil.

- Argument:
  - *node* `Node`

- Returns:
  - `number|nil`

### getIfMergedBranchLen

```lua
(method) NodePath:getIfMergedBranchLen(branch: NodePath, bifurcation_point: Node)
  -> len: number|nil
```

Returns the length of the path if it follows the given branch.

- Arguments:
  - *branch* `NodePath`
  - *bifurcation_point* `Node`

- Returns:
  - *len* `number|nil`

### Merge

```lua
(method) NodePath:Merge(branch: NodePath)
  -> NodePath
```

Adds the nodes of the branch to itself. Is based on the presumption that the branch starts where this path ends.

- Argument:
  - *branch* `NodePath`

- Returns:
  - `NodePath`

### iterNodes

```lua
(method) NodePath:iterNodes()
  -> iterator: fun():number|nil, Node|nil
```

Custom iterator for the NodePath

- Returns:
  - *iterator* `fun():number|nil, Node|nil`

### hasPoint

```lua
(method) NodePath:hasPoint(point: number[])
  -> boolean
```

Checks if a given point is contained within the NodeRange.

- Argument:
  - *point* `number[]`

- Returns:
  - `boolean`
