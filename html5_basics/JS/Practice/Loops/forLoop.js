// normal looping
/**
 * Syntax:
 * for(exp 1; exp 2; exp 3) {
 *      block of code
 * }
 */
let i = 0;
for (; i < 5; i++) {
    console.log("The number is", i);
}

// for loop with array
const cars = ["Honda", "Chevrolet", "Volkswagon", "Mercedez", "Bentley"];
let len = cars.length;

let text = "";

for (i = 0; i < len; i++) {
    console.log("Car name is", cars[i]);
}

// other way of using the exp 3
for (i = 0; i < len;) {
    console.log("Cars", cars[i]);
    i++;
}