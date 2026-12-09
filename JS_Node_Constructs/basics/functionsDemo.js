// JavaScript Functions: Default Parameters, Rest Parameters & Expressions

// Default parameter
function askDefault(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log("Default param (no arg):", askDefault());
console.log("Default param (with arg):", askDefault("Asher"));

// Rest parameters
function sumAll(first, second, ...others) {
  const restSum = others.reduce((acc, n) => acc + n, 0);
  return { first, second, others, total: first + second + restSum };
}
console.log("Rest params:", sumAll(10, 20, 30, 40, 50));

// Function expression & arrow function
const multiply = function (x, y) {
  return x * y;
};
const square = (x) => x * x;

console.log("Function expression multiply(6, 7):", multiply(6, 7));
console.log("Arrow function square(9):", square(9));
