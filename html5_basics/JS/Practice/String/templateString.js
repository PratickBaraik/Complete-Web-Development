let one = `The first string.`;

let two = `The second string.`;

let multiLine =
    `The quick
brown fox
jumps over
the lazy dog.`;

console.log("One:", one, "Two:", two, "MultiLine:", multiLine);

let combineOneTwo = `One: ${one} and Two ${two}`;

console.log("Combined String:", combineOneTwo);

// commercial mathematics example
let price = 10;
let VAT = 0.25;

let total = `Total: ${(price * (1 + VAT)).toFixed(2)}`;

console.log("Total Price:", total);