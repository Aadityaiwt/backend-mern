const fs = require('fs')

fs.mkdir("MyFolder",(err)=> {
    if(err) {
        throw err
    }
    console.log("Demo Folder created");
    
})

// fs.mkdirSync("created")