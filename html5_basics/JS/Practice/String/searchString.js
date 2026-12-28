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