/**
 * The continue statement skips the current iteration in a loop
 * The remaining code in the iteration is skipped and processing moves to the next iteration
 */

// skipping the value of 3
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log("The number is", i);
}