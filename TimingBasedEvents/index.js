

function Timeoutfunction() {
    console.log("3 Second After This Message Show");
}

const timeid1 =  setTimeout(Timeoutfunction, 3000);
clearTimeout(timeid1);

function Intervalfuntion() {
    console.log(new Date().toLocaleTimeString());    
}
const timeid2 = setInterval(Intervalfuntion, 1000);

setTimeout(() => {
clearInterval(timeid2);
},5000);