
/*
    Syntax:

    function function_name(parameters): return_type {
        // function body
    }

function keyword, function name, parameters(optional), return type(optional), function body

*/

function addNumbers():void{
 
    let a=10;
    let b=20;
    let sum=a+b;
    console.log("Sum: "+sum);
   
}

function addNumbersWithParameters(a:number,b:number):number{
    let sum=a+b;
    console.log("Sum: "+sum);
    return sum;
}


addNumbers();
addNumbersWithParameters(100, 200);