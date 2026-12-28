// string method to return the index (position) of the first occurrence of a string in a string, or it returns -1 if the string is not found - indexOf()
let textOne = "Please locate where 'locate' occurs!";
let textOneIndex = textOne.indexOf("locate");
console.log("Index of 'locate':", textOneIndex);

// string method to return the index of the last occurrence of a specified text in a string - lastIndexOf()
textOneIndex = textOne.lastIndexOf("locate");
console.log("Last index of 'locate':", textOneIndex);

// if no matching text found then the function returns -1.
console.log("Last index of 'actual':", textOne.lastIndexOf("actual"));

// both methods (indexOf(), lastIndexOf()) accept a second parameter as the starting position for the search - indexOf("__word__", <index_num>), lastIndexOf("__word__", <index_num>)
console.log("Index of 'locate' with starting position as 15:", textOne.indexOf("locate", 15));
console.log("Last index of 'locate' with starting position as 15:", textOne.lastIndexOf("locate", 15));

// string method to search a string and return the position of the match - search()
console.log("Searching 'locate':", textOne.search("locate")); // normal searching type
console.log("Searching '/locate/':", textOne.search(/locate/));

// string method to return an array containing the results of matching a string against a string - match()
let textTwo = "The rain in SPAIN stays mainly in the plain";
console.log("Search for 'ain':", textTwo.match("ain"));
console.log("Search for /ain/:", textTwo.match(/ain/));

// performing global search
console.log("Global search for /ain/:", textTwo.match(/ain/g));

// performing global case-insensitive search
console.log("Global case-insensitive search for /ain/:", textTwo.match(/ain/gi));

// string method which returns an iterator containing the results of matching a string against a string(or a regular expression) - matchAll()
console.log("Iterator for 'Cats':", textTwo.matchAll("Cats"));
console.log("Iterator for global /Cats/:", textTwo.matchAll(/Cats/g));
console.log("Iterator for case-insensitive global /Cats/:", textTwo.matchAll(/Cats/gi));

// string method to return true if a string contains a specified value, otherwise it returns false - includes()
let textThree = "Hello world, welcome to the universe.";
console.log(textThree, "contains 'world':", textThree.includes("world"));
console.log(textThree, "contains 'world' at position 12:", textThree.includes("world", 12));

// string method to return true if a string begins with specified value, otherwise it returns false - startsWith()
console.log(textThree, "starts with 'Hello':", textThree.startsWith('Hello'));
console.log(textThree, "starts with 'world':", textThree.startsWith("world"));
console.log(textThree, "starts with 'world' at position 5:", textThree.startsWith("world", 5));
console.log(textThree, "starts with 'world' at position 6:", textThree.startsWith("world", 6));

// string method to return true if a string ends with a specified value, otherwise it returns false - endsWith()
console.log(textThree, "ends with 'world':", textThree.endsWith("world"));
console.log(textThree, "ends with 'world' at position 11:", textThree.endsWith("world", 11));
