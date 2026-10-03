# Directions

 The direction module contains functions for the operation and handling of directions.

## Fields

- *movements* `enum VON_NEUMANN_NEIGHBORHOOD` A table that contains the possible movements to translate in space in a grid.
- *names* `enum direction_names` A list of correspondences between number values to their string names.
- *is_diagonal* `table<integer, boolean>` Says if a direction crosses a tile corner instead of a side. A portal is not a diagonal.
- *values* `enum values` The list of the possible directions.

## Functions

### setDirectionAlias

```lua
function Directions.setDirectionAlias(alias: string, value: string|number|nil)
```

A helper function to create custom nomenclature (alias) for the directions.

- Arguments:
  - *alias* `string`
  - *value* `string|number|nil`

### clearAllAlias

```lua
function Directions.clearAllAlias()
```

This function clears the defined alias by the user for directions

### mergeDirections

```lua
function Directions.mergeDirections(...string|integer)
  -> integer
```

Takes any number of arguments that describes the direction and creates a number representation for that specific combination.

- Argument:
  - *...* `string|integer`

- Returns:
  - `integer`

### isWallFacingDirection

```lua
function Directions.isWallFacingDirection(wall: integer, direction: string|integer)
  -> boolean
```

Checks if the wall can block the movement in the given direction.
  The direction can be its number, its name or a user alias, the same as when the wall was set.

- Arguments:
  - *wall* `integer`
  - *direction* `string|integer`

- Returns:
  - `boolean`

### splitDirections

```lua
function Directions.splitDirections(merged_value: any)
  -> table
```

Takes the merged directions value and returns their former directions

- Argument:
  - *merged_value* `any`

- Returns:
  - `table`

### flip

```lua
function Directions.flip(direction: string|integer)
  -> integer
```

Takes the name, the numeric id or a user alias of a direction and returns the flipped direction number id

- Argument:
  - *direction* `string|integer`

- Returns:
  - `integer`


