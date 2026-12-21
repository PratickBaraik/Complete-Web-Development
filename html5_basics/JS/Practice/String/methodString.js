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