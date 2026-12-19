"use strict";
//Number
//var/let/const variableName:<dataType> = value;
let marks;
console.log(typeof marks);
marks = -90.85;
console.log(typeof marks);
console.log("Marks -> " + marks);
//string -> it is used to store textual data
// "", '', ``
let subject = `Typescript`;
console.log(typeof subject);
console.log("Subject -> " + subject);
let firstName = "Abhigya";
let lastName = "Jha";
console.log("Full Name -> " + firstName + " " + lastName);
let username = "abhigya";
//let xpath:string = `input[@id=\'${username}\']`;
let xpath = "input[@id='" + username + "']";
console.log("Xpath -> " + xpath);
let message = "Hello my name is 'Abhigya' and I am learning \"Typescript\" programming language";
//boolean -> it is used to store true or false values
let isEnabaled = false;
console.log("Is Enabled -> " + isEnabaled);
//any -> it is used to store any type of data, it can be number, string, boolean, object, array etc.
let value = 25;
value = "abc";
value = true;
value = [1, 2, 3];
let data;
data = "abc";
data = undefined;
