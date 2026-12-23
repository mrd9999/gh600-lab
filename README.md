# Math functions

A small CommonJS library of arithmetic functions.

## Usage

```js
const { add, subtract, multiply, divide, power, modulo } = require('./src/math');
```

## API

### `add(a, b)`

Returns the sum of `a` and `b`.

```js
add(2, 3); // 5
```

### `subtract(a, b)`

Returns `a` minus `b`.

```js
subtract(5, 3); // 2
```

### `multiply(a, b)`

Returns the product of `a` and `b`.

```js
multiply(2, 3); // 6
```

### `divide(a, b)`

Returns `a` divided by `b`. Throws a `RangeError` when `b` is zero.

```js
divide(6, 3); // 2
// divide(1, 0); // throws RangeError
```

### `power(a, b)`

Returns `a` raised to the power of `b`.

```js
power(2, 3); // 8
```

### `modulo(a, b)`

Returns the remainder after dividing `a` by `b`. Throws a `RangeError` when `b` is zero.

```js
modulo(7, 3); // 1
// modulo(1, 0); // throws RangeError
```
