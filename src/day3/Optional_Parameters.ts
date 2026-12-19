

function addMultipleNumbers(a: number, b: number, c ?: number,d?:number): void {
   
    if(c !=undefined)
    {
         console.log("Sum of three numbers: " + (a + b + c));
    }
    else{
    console.log("Sum of three numbers: " + (a + b ));
    }
}

addMultipleNumbers(10, 20,30);