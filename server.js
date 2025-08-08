import http from "http"
import os from "os"

const server = http.createServer((req,res)=>{
    res.writeHead(200)
    res.end(`Hello from host: ${os.hostname()}`)
})
const PORT = process.env.PORT || 3000
server.listen( PORT,()=>{
    console.log(`Server is running on port: ${PORT}`)
})