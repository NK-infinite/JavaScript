// function greet(name) {
//     console.log("Hello " + name + " Welcome to JavaScript Full Course");
// }
// greet("Nikhil")


// function sum(a, b) {
//     return a + b;
// }
// function multi(a, b) {
//     console.log(a + b);

// }

// console.log(sum(10, 20));
// console.log(multi(10, 20));


// (function multi(a, b) {
//     console.log(a + b);
// }(5,14) )




function Calculoter(A, B, Oper) {
  
    switch (Oper) {
        case "+":
          console.log( `A And B Sum IS: ${A+B}` );
          break;
          
          case "-":
            console.log( `A And B Sub IS: ${A-B}` );
            break;
            
            case "*":
                console.log( `A And B mulit IS: ${A*B}` );
                break;
                
                case "/":
            console.log( `A And B Division IS: ${A/B}` );
            break;

       

        default:
            console.log("Opretor is bot found");
            break;
    }
}

Calculoter(10 , 20  , "+")
Calculoter(10 , 20  , "*")
Calculoter(10 , 20  , "-")
Calculoter(10 , 20  , "/")