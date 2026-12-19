/**
 * 1. write a for loop that counts i from 1 to 10
 * 2. inside the loop, use continue to skip the number 4
 * 3. add each number and a space to text
 * 4. the page should show: 1 2 3 4 5 6 7 8 9 10
 */

let text = " "
// let i = 1;
for (let i = 1; i <= 10; i++) {
    if (i === 4) {
        continue;
    }
    text += i + " ";
}

console.log(text);