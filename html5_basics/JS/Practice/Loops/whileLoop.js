// while loop executes the block of code as long as specified condition is true.

/**
 * Syntax:
 * while(condition) {
 *      block of code to be executed
 *      iteration
 * }
 */

let i = 0;
while (i < 10) {
    console.log("The number is", i);
    i++;
}

// the do while loop is a variant of the while loop. this loop will execute the code block once, before checking if the condition is true, then it will repeat the loop as long as the condition is true.

/**
 * Syntax:
 * do {
 *      block of code to be executed
 *      iteration
 * } while (condition);
 */

i = 0;
do {
    console.log("Num", i);
    i++;
} while (i < 6);