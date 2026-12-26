"use strict";
/*
1. for loop
    a. basic for loop
    b. For...of -> Used to get values from an array or string
    c. for...in -> Used to get Key from an Object
2. while
3. do while

*/
for (let i = 1; i <= 10; i++) {
    //  console.log(i);
}
const array = [10, 20, 30, 40, 50];
for (let i = 0; i < array.length; i++) {
    //console.log(array[i]);
}
for (const num of array) {
    //console.log(num);
}
const Studentsss = [
    { Name: "Abhigya", marks: 100 },
    { Name: "Amit", marks: 200 }
]; //
//print Name and marks for this student
//name Abhigya
// marks 100
for (const Student of Studentsss) {
    for (const key in Student) {
        console.log(key + "=" + Student[key]); //marks
    }
}
