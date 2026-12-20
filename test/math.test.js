const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide, resolveFloatingPoint } = require('../src/math');
test('add', () => {
  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(0.1, 0.2), 0.3);
});

test('resolve floating point', () => {
  assert.strictEqual(resolveFloatingPoint(0.1 + 0.2), 0.3);
  assert.strictEqual(resolveFloatingPoint(0.1e-20 + 0.2e-20), 0.3e-20);
  assert.strictEqual(resolveFloatingPoint(Infinity), Infinity);
  assert.ok(Number.isNaN(resolveFloatingPoint(NaN)));
});

test('multiply', () => {
  assert.strictEqual(multiply(2, 3), 6);
  assert.strictEqual(multiply(-2, 3), -6);
  assert.strictEqual(multiply(-2, -3), 6);
  assert.strictEqual(multiply(5, 0), 0);
  assert.strictEqual(multiply(0.5, 3), 1.5);
});

test('multiply is not a constructor', () => {
  assert.throws(() => new multiply(2, 3), TypeError);
});

test('subtract', () => {
  assert.strictEqual(subtract(5, 3), 2);
  assert.strictEqual(subtract(3, 5), -2);
  assert.strictEqual(subtract(-3, -5), 2);
  assert.strictEqual(subtract(5, 5), 0);
});

test('subtract with negative operands', () => {
  assert.strictEqual(subtract(-5, 3), -8);
  assert.strictEqual(subtract(5, -3), 8);
  assert.strictEqual(subtract(-5, -3), -2);
});

test('divide', () => {
  assert.strictEqual(divide(6, 3), 2);
  assert.strictEqual(divide(-6, 3), -2);
  assert.strictEqual(divide(1, 2), 0.5);
  assert.strictEqual(divide(0, 3), 0);
});

test('divide by zero', () => {
  assert.throws(() => divide(1, 0), RangeError);
  assert.throws(() => divide(1, -0), RangeError);
});
