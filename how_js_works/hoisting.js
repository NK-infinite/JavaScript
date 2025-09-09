//? Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their scope before code execution. This means that no matter where functions and variables are declared, they are moved to the top of their scope regardless of whether their scope is global or local.

//todo When a function declaration is hoisted, its entire definition (including the body) is moved to the top of its containing scope during the creation phase. This means that you can call the function before it's actually declared in the code, and it will still work as expected.


let myVar = 10;
console.log(myVar);


const greet = () => {
  console.log("Welcome, If you are reading this, Don't forget you are awesome\n");
};
greet();


//Functions ka poora code memory me chala jata hai.
  Function1();
function Function1(params) {
  console.log("Function1 is called");
}

//var ka declaration hoist hota hai, but value assign nahi hoti (undefined hota hai).
console.log(var2);//undefined
var var2= 20;