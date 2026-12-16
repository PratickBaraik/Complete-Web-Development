/**     Description             Example             Returns
 * 
 *      Equal to                (x == 8)            false
 *      Not equal to            (x != 8)            true
 *      Greater than            (x > 8)             false
 *      Less than               (x < 8)             true
 */

// example 1
let value = 5;
console.log("The value:", value, "True/False:", (value == 5));

// example 2
let hour = 13;
let greeting = '';

if (hour < 18) {
    greeting = "Good Day";
} else {
    greeting = "Good Evening";
}
console.log("Greeting:", greeting);

// example to test every type of value for true
console.log("For true values");
console.log("100 is", Boolean(100));
console.log("3.14 is", Boolean(3.14));
console.log("-15 is", Boolean(-15));
console.log("'Hello' is", Boolean('Hello'));
console.log("'false' is", Boolean('false'));
console.log("(1 + 7 + 3.14) is", Boolean(1 + 7 + 3.14));
console.log("[] is", Boolean([]));
console.log("{} is", Boolean({}));

// example to test every type of value for false
console.log("For false values");
console.log("0 is", Boolean(0));
console.log("'' is", Boolean(''));
console.log("undefined is", Boolean(undefined));
console.log("null is", Boolean(null));
console.log("NaN is", Boolean(NaN));
console.log("false is", Boolean(false));

// example for boolean as object
let x = Boolean(false);

let y = new Boolean(false);

console.log("x === y:", (x === y));