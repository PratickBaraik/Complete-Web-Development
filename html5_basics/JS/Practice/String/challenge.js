let text = "  JavaScript is fun  ";
console.log("Original text:", text);
// step 1: remove the spaces at both ends
let clean = text.trim();
console.log("Trimmed text:", clean);
// step 2: convert to upper case
let upperCase = clean.toUpperCase();
console.log("In upper-case:", upperCase);
// step 3: find the position of the word
let pos = clean.indexOf("fun");
console.log("Index of 'fun':", pos);

// final result
console.log("Final Output:", upperCase, "- position", pos);