// file system
// create data fillup
// update
// delete
// read

const fs = require('fs')
// console.log(fileSystem);

// fs.writeFile('demo.text','This is node js fileSystem',(err)=>{
//     if(err) {
//        return console.log("Error");
        
//     }
//     console.log("File Created");
    
// })

fs.writeFileSync("demo1.txt", "This is node js")
console.log("File created");

