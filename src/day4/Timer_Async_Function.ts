

const wait =(milliSeconds:number):Promise<void> =>
    new Promise(resolve => setTimeout(resolve,milliSeconds));


async function getAddition(a:number, b:number):Promise<number>{
   await  wait(5000);
    return a+b;
}

async function main():Promise<void>
{
    const result=  await  getAddition(100,200);
    console.log( result);

}

main();








/*function waitForTimeOut(ms:number): Promise<void>
{
   return  new Promise(resolve => setTimeout(resolve,ms));
}*/