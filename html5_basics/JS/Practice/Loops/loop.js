/**
 * the for statement creates a loop with 3 optional expression
 * for (exp1; exp2; exp3) {
 *  block to be executed
 * }
 */
for (let i = 1; i <= 5; i++) {
    console.log("The number is", i);
}

// the while loop loops through a block of code as long as a specified condition is true

let j = 1;
while (j <= 10) {
    console.log("The number:", j);
    j++;
}

// do while loop is a varian of the while loop
// the do while loop will execute the code block once, before checking if the condition if the condition is true, then it will repeat the loop as long as the condition is true.

let k = 0;
do {
    console.log("Number:", k);
    k++;
} while (k <= 5)