// break is for loop

for (let i = 0; i < 6; i++) {
    if (i === 3) {
        break;
    }
    console.log("The number is", i);
}

// break in switch
let choice = new Date().getDay();

switch (choice) {
    case 0:
        console.log("Sunday");
        break;

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    default:
        console.log("Looking forward to weekend");
}

// labeled statement in javascript
let text = "";

loop1: for (let j = 1; j < 5; j++) {
    loop2: for (let i = 1; i < 5; i++) {
        if (i === 4) {
            break loop2;
        }
        text += i;
        console.log(text);
    }
    if (j === 4) {
        break loop1;
    }
}
