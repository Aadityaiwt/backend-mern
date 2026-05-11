const fs = require('fs')

// fs.readFile("demo.txt", "This is file System",(err)=> {
//     if(err) {
//         throw err
//     }
//     console.log("File Created");
    
// })

console.log("start");

fs.writeFileSync("demo3.txt","Hello Code 5 in fs")
console.log("File created");
console.log("End");


