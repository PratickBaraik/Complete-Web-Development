/**
 * 
 * Syntax of if in JS
 * if (condition) {
 * 
 * }
 */
// example 1
let hour = 10;
let greeting;
if (hour < 18) {
    greeting = "Good day";
}
console.log("The greeting:", greeting);

// example 2
let age = 18;
let text = "You can not drive";

if (age >= 18) {
    text = "You can drive";
}
console.log("The message:", text);