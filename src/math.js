// src/math.js
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
const multiply = (a, b) => a * b;
const power = (a, b) => a ** b;
const divide = (a, b) => {
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a / b;
};
const modulo = (a, b) => {
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a % b;
};
module.exports = { add, subtract, multiply, divide, power, modulo };
