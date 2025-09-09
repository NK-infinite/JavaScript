//Synchronous (blocking code) => Line by line , Jab tak pehli line complete nahi hoti, dusri line start hi nahi hogi.
//Asynchronous (non-blocking code)=> Jab tak pehli line complete nahi hoti, dusri line start ho sakti hai.


// const Function2 =() =>{

//     console.log("Function 2 is starting");  
// }
// const Function1 =() =>{

//     console.log("Function 1 is starting");
//     Function2();
//     console.log("Function 1 is ending");
// }

// Function1();



const Function2 =() =>{
setTimeout(() => {
    console.log("Function 2 is starting");  
}, 2000);
    
}
const Function1 =() =>{

    console.log("Function 1 is starting");
    Function2();
    console.log("Function 1 is ending");
}

Function1();

