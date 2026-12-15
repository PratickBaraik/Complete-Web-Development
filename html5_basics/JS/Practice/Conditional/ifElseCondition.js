/**
 * the if-else statement
 * 
 * if(condition) {
 *  block of code if true condition
 * } else {
 *  block of code if false condition
 * }
 */

let hour = 18;
let greeting = '';
// first example
if (hour <= 10) {
    greeting = "Good Morning";
} else {
    greeting = "Good Night";
}

console.log("First Wish:", greeting);

/**
 * the if-else-if statement
 * if(condition1) {
 *  block of code if condition1 is true
 * } else if(condition2) {
 *  block of code if condition2 is true
 * } else {
 *  block of code if all the conditions are false 
 * }
 */

if (hour <= 10) {
    greeting = "Good Morning";
} else if (hour >= 12 && hour <= 16) {
    greeting = "Good Afternoon";
} else if (hour >= 16 && hour <= 21) {
    greeting = "Good Evening";
} else {
    greeting = "Good Night";
}

console.log("Second Wish:", greeting);