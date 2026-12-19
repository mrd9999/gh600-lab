// src/math.js
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function narrow(a, b) {
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a / b;
}
module.exports = { add, subtract, multiply, narrow };
