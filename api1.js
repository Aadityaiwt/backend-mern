const http = require('http')

const server = http.createServer((req,res)=>{
    res.end("Server is running by NODE JS")
})

server.listen(3000,()=>{
    console.log("Server Start");
    
})