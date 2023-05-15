# mathops

 A simple wrapper for the math operations that are used so can they work in different lua environments.


## Functions

### band

```lua
function mathops.band(a: integer, b: integer)
  -> integer
```

Bit operation AND

- Arguments:
  - *a* `integer`
  - *b* `integer`

- Returns:
  - `integer`

### bor

```lua
function mathops.bor(a: integer, b: integer)
  -> integer
```

Bit operation OR

- Arguments:
  - *a* `integer`
  - *b* `integer`

- Returns:
  - `integer`

### bxor

```lua
function mathops.bxor(a: integer, b: integer)
  -> integer
```

Bit operation XOR

- Arguments:
  - *a* `integer`
  - *b* `integer`

- Returns:
  - `integer`

### pow

```lua
function mathops.pow(a: number, b: number)
  -> number
```

Return the exponentiation operation

- Arguments:
  - *a* `number` Base.
  - *b* `number` Exponent.

- Returns:
  - `number`

### isSamePosition

```lua
function mathops.isSamePosition(pos_a: number[], pos_b: number[])
  -> boolean
```

Check two position arrays against each other.

- Arguments:
  - *pos_a* `number[]`
  - *pos_b* `number[]`

- Returns:
  - `boolean`


