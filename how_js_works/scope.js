const globalvar = "I am a global variable";
console.log(globalvar);//accessing in global
function function1(params) {
    const localvar = "I am a Function variable";
    console.log(localvar);   //accessing in function
    console.log(globalvar);//accessing global variable inside function



    
if (true) {
    const blockvar = "I am a Block variable";
    console.log(blockvar);//accessing in only  block
    console.log(globalvar);//accessing global variable inside block
}
}

function1();
