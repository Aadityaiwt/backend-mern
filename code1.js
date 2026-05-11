// console.log("Task1");

// setTimeout(()=> {
//     console.log("New Task"); // stack me save
// }, 2000)

// console.log("Task2");

const add=(a,b)=> {
    return a+b
}
// add(2,4) 
// console.log(add(2,4));

const subtract=(a,b)=>{
    return a-b
}

const multiply=(a,b)=>{
    return a*b
}


module.exports = { add, subtract, multiply }

