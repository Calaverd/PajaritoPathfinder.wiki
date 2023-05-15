# Heap

 A simple data-agnostic Heap implementation. This heap is built to be data agnostic, so it can work comparing arbitrary data types. Is used for the priority queue

## Fields

- *compareFun* `fun(object_a: any, object_b: any):boolean`
- *container* `table`
- *last* `integer`


## Methods

### new

```lua
(method) Heap:new()
  -> Heap
```

Constructs a new Heap instance

- Returns:
  - `Heap`

### compare

```lua
(method) Heap:compare(object_a: any, object_b: any)
  -> boolean
```

An internal function that compares two things.
  This function is used to handle the internal comparisons between items. You can override it with your function as long it returns a boolean true if object_a has more priority than object_b, False otherwise. See: ~setCompare~

- Arguments:
  - *object_a* `any`
  - *object_b* `any`

- Returns:
  - `boolean`

### setCompare

```lua
(method) Heap:setCompare(newCompare: fun(object_a: any, object_b: any):boolean)
```

Takes a new function to use to compare.

- Argument:
  - *newCompare* `fun(object_a: any, object_b: any):boolean`

### clear

```lua
(method) Heap:clear()
```

Clears the contents of the heap. Clears from any content, so it can be reused.

### push

```lua
(method) Heap:push(data: any)
```

Adds a new item into the Heap. Use this function to insert new items into the heap and sort it according to their priority. As long as the item can get compared with the ones already on the heap, anything goes.

- Argument:
  - *data* `any`

### pop

```lua
(method) Heap:pop()
  -> item: any
```

Remove and retrieve the higher-priority item. This function takes the item with higher priority on the heap, removes it, and then returns it. returns nil if the heap is empty

- Returns:
  - *item* `any`

### peek

```lua
(method) Heap:peek()
  -> any
```

Returns the higher priority item and keeps it on the heap.

- Returns:
  - `any`

### getSize

```lua
(method) Heap:getSize()
  -> integer
```

Gets the number of items in the heap.

- Returns:
  - `integer`
