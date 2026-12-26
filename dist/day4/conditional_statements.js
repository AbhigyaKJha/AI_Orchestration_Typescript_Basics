"use strict";
const size = 21;
//size<10, small
//size 10-20(both included) , medium
//size>20 large
if (size < 10) {
    console.log("small");
}
else if (size >= 10 && size <= 20) {
    console.log("medium");
}
else {
    console.log("Large");
}
const day = 8;
// 1-> Monday, 2-> Tuesday...7-> Sunday
switch (day) {
    case 1:
        console.log("Moday");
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
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("invalid day");
}
