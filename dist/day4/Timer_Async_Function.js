"use strict";
const wait = (milliSeconds) => new Promise(resolve => setTimeout(resolve, milliSeconds));
async function getAddition(a, b) {
    await wait(5000);
    return a + b;
}
async function main() {
    const result = await getAddition(100, 200);
    console.log(result);
}
main();
/*function waitForTimeOut(ms:number): Promise<void>
{
   return  new Promise(resolve => setTimeout(resolve,ms));
}*/ 
