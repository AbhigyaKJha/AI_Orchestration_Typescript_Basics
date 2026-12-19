/*
 In Typescript, variables can be declared using three keywords:
  1. var :- Function-scoped, can be redeclared and updated
  2. let :- Block-scoped, can be updated but not redeclared
  3. const :- Block-scoped, cannot be updated or redeclared


*/

function printName1(name:string):void{
    var Department = "IT";// Declared a variable using var keyword and assigned a value to it
    if(Department === "IT"){
        console.log("Department -> "+Department);
        var designation = "Software Engineer";
    }
    console.log("Designation -> "+designation);// Accessing the variable declared inside the if block using var keyword
       

    
}   

printName("IT");
var name1= "Abhigya";// Delcared a new variable using var keyword and asisgned a value to it

console.log("Name -> "+name1);

var name1="Aman";// Redeclared the variable name1 using var keyword and assigned a new value to it

console.log("Name -> "+name1);

const name2="ABC";

