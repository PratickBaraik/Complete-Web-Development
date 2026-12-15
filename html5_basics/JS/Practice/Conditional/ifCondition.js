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
let text = "You cannot drive";

if (age >= 18) {
    text = "You can drive";
}
console.log("The message:", text, age);

// same example with different data
age = 16;
text = "You cannot drive";

if (age >= 18) {
    text = "You can drive";
}
console.log("The message:", text, age);

// for nested if
let country = "India";
if (country == "India") {
    if (age >= 18) {
        text = "You can drive!";
    }
}
console.log("The message:", text, age, country, "With nesting");

// same nested if can be replace with below code
if (country == "India" && age >= 18) {
    text = "You can drive!";
}
console.log("The message:", text, age, country, "Without nesting");
