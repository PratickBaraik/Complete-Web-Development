/**
 * Logical: Used to modify the results of comparisons.
 * && -> AND -> (x < 10 && y > 1) is true
 * || -> OR -> (x === 5 || y === 5) is false
 * ! -> NOT -> !(x === y) is true
 */

// example for && logical operator
let x = 6;
let y = 3;
let z = (x < 10 && y > 1);

console.log("Result for && (AND) operator:", z);

// example for || logical operator
z = (x < 10 || y > 1);
console.log("Result for || (OR) operator:", z);

// example for ! logical operator
x = (5 == 8);
y = !(5 == 8);
console.log("Without NOT:", x);
console.log("With NOT:", y);

// example for null coalescing operator (??)
let name = null;
let text = "missing";
let result = name ?? text;

console.log("With Null Coalescing (??):", result); 