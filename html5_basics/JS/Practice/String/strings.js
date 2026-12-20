// strings are for storing text
// they are written with quotes

// declaring a string
let text1 = "Pratick Baraik";

console.log("First String:", text1);

// declaring string with both single (') quote and double (") quote
let name1 = "Pratick";
let name2 = "Pritam";

console.log("Name1:", name1, "\nName2:", name2);

// quotes inside quotes
let ans1 = "It's alright";
let ans2 = "He is fine";

console.log("Answer 1:", ans1, "\nAnswer 2:", ans2);

// templates string
/**
 * Templates were introduced with ES6 (JS 2015).
 * Templates are strings enclosed in backticks (`This is a template string`).
 * Templates allow single and double quotes inside a string.
 */

let template1 = `He's often called "Mr."`;

console.log("The first template string:", template1);

// string length with .length property
let longString = "honorificabilitudinitatibus";
let lengthOfString = longString.length;

console.log("The long string:", longString, "with", lengthOfString, "character length");

// template string in multiple line
let template2 =
    `We are fine, thank you!
Nice to meet you.
Have a good day.
How old are you?
Do you wake up early in the morning?`

console.log("The second template string:", template2);

// string as an object
let first = new String("Name of person");
let second = new String("Address of person");

console.log("First Object:", first);
console.log("Second Object:", second);

// comparing both strings
let result = (first == second);
console.log("First Comparison Result:", result);

let num1 = "1";
let num2 = 1;
result = (num1 == num2);
console.log("Second Comparison Result:", result);

result = (num1 === num2);
console.log("Third Comparison Result:", result);