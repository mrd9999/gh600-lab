// test/flaky.test.js
const test = require('node:test');
const assert = require('node:assert');
test('flaky', () => assert.ok(Math.random() > 0.5));   // 50% pass, 50% fail