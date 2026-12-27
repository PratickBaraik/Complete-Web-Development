// string method to compute length - length
let longText = "abcdefghijklmnopqrstuvwxyz";
let longLength = longText.length;
console.log("Long Text Length:", longLength);

// string method to return character at a specified index - charAt()
let indexedChar = longText.charAt(14);
console.log("Character at index 17 is", indexedChar);

// string method to return the code of the character at a specified index in a string - charCodeAt()
let indexedCharCode = longText.charCodeAt(17);
console.log("Code of character at index 17 is", indexedCharCode);

// string method to return the code point of the character at a specified index in a string - codePointAt()
let indexedCharCodePoint = longText.codePointAt(17);
console.log("Code point at character of index 17 is", indexedCharCodePoint);

// string method to return character at specified index - at()
indexedChar = longText.at(17);
console.log("Character at index 17 is", indexedChar);

// string method to concat strings - concat()
let firstText = "Pratick";
let secondText = "Baraik";
let combinedText = firstText.concat(" ", secondText);
console.log("Resultant combined text:", combinedText);

// string method to extract a part of a string and return the extracted part in a new string - slice()
let textArray = "Apple, Banana, Kiwi";
let part1 = textArray.slice(7, 13);
console.log("First sliced text:", part1);

let part2 = textArray.slice(5, 10);
console.log("Second sliced text:", part2);

let part3 = textArray.slice(2, 9);
console.log("Third sliced text:", part3);

// negative parameter, counted from end of string
let part4 = textArray.slice(-5);
console.log("Fourth sliced text:", part4);

let part5 = textArray.slice(-10);
console.log("Fifth sliced text:", part5);

let part6 = textArray.slice(-10, -5);
console.log("Sixth sliced text:", part6);

// string method similar to slice() but treats values less than 0 as 0 - substring()
part1 = textArray.substring(7, -2);
console.log("Substring part1:", part1);

part2 = textArray.substring(1, 5);
console.log("Substring part2:", part2);

// string method similar to slice() but the second parameter specifies the length of the extracted part - substr()
part1 = textArray.substr(5, 10);
console.log("Substr part1:", part1);

part2 = textArray.substr(6);
console.log("Substr part2:", part2);

let helloText = "HELLO WORLD";
let helloTextChar = helloText[0];
console.log("First character of hello text:", helloTextChar);

// property access in the code is read only.
try {
    helloText[0] = "A";
} catch (err) {
    console.log("Error message:", err.message);
}

// string method to concat two strings - concat()
firstText = "Chota";
secondText = "Chuha";
console.log("Concatenated String:", firstText.concat(" ", secondText));

// string method to convert to upper-case
console.log("Upper Case String:", firstText.toUpperCase());
console.log("Lower Case String:", secondText.toLowerCase());