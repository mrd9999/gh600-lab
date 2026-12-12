const test = require('node:test');
const assert = require('node:assert');
const { subtract } = require('../src/math');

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
