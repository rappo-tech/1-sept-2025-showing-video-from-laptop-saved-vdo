import http from 'http'
import { WebSocketServer,WebSocket } from 'ws'
const server=http.createServer((req,res)=>{
let body=""
if(req.method==="POST" && req.url==='/broadcast'){
req.on('data',(chunk)=>body+=chunk)
req.on('end', async()=>{
const parsedBody=JSON.parse(body) 
const{breedId,dogName}=parsedBody
allBreads?.[breedId].forEach((client)=>{
client.send(JSON.stringify({capital:dogName.toUpperCase()}))
})
})
res.writeHead(200,{'Content-type':"application/json"})
res.end(JSON.stringify({sucess:true}))    
}
})

const allBreads: Record<string, Set<WebSocket>> = {};
const wss=new WebSocketServer({server})
wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const parseMsg=JSON.parse(data) as {action:string,breedId:string}
const {action,breedId}=parseMsg
if(action==='join'){
if(!allBreads[breedId]){
allBreads[breedId]=new Set()
}
allBreads[breedId].add(socket)
}
})
socket.on('close',()=>{
for(const breedId in allBreads ){
allBreads[breedId].delete(socket)
}
})
})
server.listen(8080,()=>console.log("websocket server runing port:8080"))