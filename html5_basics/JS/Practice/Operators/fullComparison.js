// first case
let text1 = "First Name";
let text2 = "Second Name";

let finalResult = text1 < text2;

// printing the result
console.log("First result:", finalResult);

// second case
let str1 = "100";
let str2 = "200";
finalResult = str1 < str2;

// printing result now
console.log("Second result:", finalResult);

// real life case in voting/election cases
let voteable;
let age = 18;
if (isNaN(age)) {
    voteable = "Input is not a number";
} else {
    voteable = (age < 18) ? "Too young now" : "Old enough for voting";
}

// printing the voting result
console.log("Voting result:", voteable);