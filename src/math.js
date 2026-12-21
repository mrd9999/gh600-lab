// src/math.js
function resolveFloatingPoint(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return value;
  }
  return Number(value.toPrecision(15));
}
function add(a, b) { return resolveFloatingPoint(a + b); }
function subtract(a, b) { return a - b; }
const multiply = (a, b) => a * b;
const divide = (a, b) => {
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a / b;
};
module.exports = { add, subtract, multiply, divide, resolveFloatingPoint };
