//Number

//var/let/const variableName:<dataType> = value;

let marks:number;
console.log(typeof marks);

marks = -90.85;
console.log(typeof marks);
console.log("Marks -> "+marks);


//string -> it is used to store textual data
// "", '', ``

let subject:string =`Typescript`;
console.log(typeof subject);
console.log("Subject -> "+subject);

let firstName:string = "Abhigya";
let lastName:string = "Jha";

console.log("Full Name -> "+firstName+" "+lastName);

let username:string = "abhigya";
//let xpath:string = `input[@id=\'${username}\']`;
let xpath:string = "input[@id='"+username+"']";
console.log("Xpath -> "+xpath);

let  message:string = "Hello my name is 'Abhigya' and I am learning \"Typescript\" programming language";

//boolean -> it is used to store true or false values

let isEnabaled:boolean = false;
console.log("Is Enabled -> "+isEnabaled);

//any -> it is used to store any type of data, it can be number, string, boolean, object, array etc.

let value:any = 25;
value="abc";
value=true;
value=[1,2,3];

let data: string|undefined ;
data = "abc";
data=undefined;


