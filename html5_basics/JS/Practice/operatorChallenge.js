/**
 * Inside the <script> element, complete the following steps:
 * Create a variable named total with let: price times quantity
 * Add 5 to total with the += operator
 * Store whether total is greater than 50 in isBig
 * Display the result in the element with id="demo"
 * The page should show: Total: 65, big order: true
 */

let price = 20;
let quantity = 3;

// step 1: multiply the price by the quantity
let total = price * quantity;

// step 2: add 5 for shipping
total += 5;

// step 3: comparing the total with 50
let isBig = total > 50;

// heading title
console.log("Shopping Cart");
// step 4: show the result
if (isBig) {
    console.log("Total:", total, "big order:", isBig);
} else {
    console.log("No Data Found!");
}