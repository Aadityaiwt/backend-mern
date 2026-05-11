const fs = require('fs')

// fs.writeFile('demo.text','This is node js fileSystem',(err)=>{
//     if(err) {
//        return console.log("Error");
        
//     }
//     console.log("File Created");
    
// })

// read

// fs.readFile("demo.txt", 'utf-8',(err,data)=> {
//     if(err) {
//         throw err
//     }
//     console.log(data);
    
// })

// update File

fs.appendFile("demo.txt","\nThis is new line", (err)=> {
    if(err) {
        throw err
    }
    console.log("File updated");
    
})


