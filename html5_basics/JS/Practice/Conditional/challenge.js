/**
 * Use if, else if and else to set greeting: "Good morning" if hour < 12, "Good day" if hour < 18, else "Good evening"
 * Use the ternary operator to set dayType: "weekend" if isWeekend is true, otherwise "workday"
 * Display the result in the element with id="demo"
 * Result should be Good day - workday
 */

let hour = 14;
let isWeekend = false;
let greeting = "";

// step 1: choose the greeting
if (hour < 12) {
    greeting = "Good morning";
} else if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

// step 2: choose the day type
let dayType = (isWeekend) ? "weekend" : "workday";

// step 3: show the result
console.log(greeting, "-", dayType);