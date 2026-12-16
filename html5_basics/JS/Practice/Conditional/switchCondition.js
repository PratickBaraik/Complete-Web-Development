/**
 * base on the number of condition, switch selects one or more code blocks to be executed
 * switch(expression) {
 *  case x:
 *      code block
 *      break;
 *  case y:
 *      code block
 *      break;
 *  case z:
 *      code block
 *      break;
 * }
 */

// example: Printing weekdays name using weekdays number
let day;
let date = new Date().getDay();
// let date = -1;

switch (date) {
    case 0:
        day = "Sunday";
        break;

    case 1:
        day = "Monday";
        break;

    case 2:
        day = "Tuesday";
        break;

    case 3:
        day = "Wednesday";
        break;

    case 4:
        day = "Thursday";
        break;

    case 5:
        day = "Friday";
        break;

    case 6:
        day = "Saturday";
        break;

    default:
        console.log("Looking forward to the weekend");
}

console.log("Today is", day);