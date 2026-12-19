"use strict";
/*

 1. Index based collection of data.
 2. Starting index is 0
 3. It can hold mutiple values of same data type or different data types.
 4. Arrays are mutable in nature.
 5. In Typescript, we can store similar or different data types in an array.
*/
let numbers = [1, 2, 3, 4, 5, 10.5];
let names = ["Abhigya", "Jha", "Kumar"];
let randomArray = [1, "Abhigya", true, 2.5];
console.log("Numbers: " + numbers);
/*
1. Push -> Adds one more elemnt at the end of the array.
2. Pop -> Removes the last element from the array.
3. unshift -> Adds one more element at the beginning of the array.
5. shift -> Removes the first element from the array.
6. indexOf -> Returns the index of the element in the array.
7. includes -> Returns true if the element is present in the array, else returns false.
8. length -> Returns the number of elements in the array.
9. find -> Returns the first element that satisfies the condition.
10. filter -> Returns all the elements that satisfy the condition.
*/
numbers.push(6);
console.log("Numbers after push: " + numbers);
numbers.pop();
console.log("Numbers after pop: " + numbers);
numbers.unshift(100);
console.log("Numbers after unshift: " + numbers);
numbers.shift();
console.log("Numbers after shift: " + numbers);
console.log(numbers[1]);
console.log(numbers);
numbers[0] = 1000;
console.log(numbers);
let browsers = ["Chrome", "Firefox", "Edge", "Safari"];
console.log(browsers.indexOf("ABCCC"));
console.log(browsers.includes("ABCCC"));
console.log(browsers.length);
let evenNumbers = [2, 4, 6, 8, 10, 14, 16, 18, 20];
console.log(evenNumbers.find(num => num > 10));
console.log(evenNumbers.filter(num => num < 10));
let updatedEvenNumbers = evenNumbers.map(num => num * 2);
console.log(updatedEvenNumbers);
