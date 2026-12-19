const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, narrow } = require('../src/math');
test('add', () => assert.strictEqual(add(2, 3), 5));

test('multiply', () => {
  assert.strictEqual(multiply(2, 3), 6);
  assert.strictEqual(multiply(-2, 3), -6);
  assert.strictEqual(multiply(-2, -3), 6);
  assert.strictEqual(multiply(5, 0), 0);
  assert.strictEqual(multiply(0.5, 3), 1.5);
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

test('narrow', () => {
  assert.strictEqual(narrow(6, 3), 2);
  assert.strictEqual(narrow(-6, 3), -2);
  assert.strictEqual(narrow(1, 2), 0.5);
});

test('narrow by zero', () => {
  assert.throws(() => narrow(1, 0), RangeError);
});
