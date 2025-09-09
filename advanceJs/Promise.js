


// const pr = new Promise((resolve, reject) => {
//     reject('Promise rejected');
//     resolve('Promise resolved successfully');
// });


// pr.then((message) => {
//     console.log(message);
// })
//     .catch((error) => {
//         console.log(error);
//     })
//     .finally(() => {
//         console.log('Promise is settled')
//     })




const Enrollment =  new Promise((resolve , reject)=>{
  const Marks = Math.random()*100;

    setTimeout(()=>{
       if (Marks > 40) {
           resolve(`Student is Passed With ${Marks}Marks`)
       } else {
          reject(`Student is Failed With ${Marks}Marks`)
       }
    },2000)
})

Enrollment
.then((response)=>{
    console.log(response);
})
.catch((error)=>{
    console.log(error);
    
})
.finally(()=>{
    console.log('Enrollment process is Completed');
    
})


const Promise1 = new Promise((resolve , reject)=>{
    setTimeout(()=>{
        resolve('Promise 1 Resolved')
    },100)
})




const Promise2 = new Promise((resolve , reject)=>{
    setTimeout(()=>{
        resolve('Promise 2 Resolved')
    },1000)
})

const Promise3 = new Promise((resolve , reject)=>{
    setTimeout(()=>{
        resolve('Promise 3 Resolved')
    },100)
})


AllPromises = Promise.all([Promise1,Promise2,Promise3])
AllPromises.then((response)=>{
    console.log(response);
    
})