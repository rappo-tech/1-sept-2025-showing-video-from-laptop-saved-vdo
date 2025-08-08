import { WebSocketServer,WebSocket } from "ws"
import http  from 'http'
const server= http.createServer()
const wss=new WebSocketServer({server})
const all :Record<string,Set<WebSocket> >={}

wss.on('connection',(socket:WebSocket)=>{

//msg input ,  msg.touppercase()output    
socket.on('message',(data:string)=>{
const parsedData=JSON.parse(data)
const {action,id,msg}=parsedData as {action:string,id:string,msg?:string}
if(action==='join'){
if(!all[id]){
all[id]=new Set()
}
all[id].add(socket)
}
if(action==='msg'){
all[id].forEach((clients)=>{
if(clients.readyState===WebSocket.OPEN){
clients.send(JSON.stringify({capital:msg?.toUpperCase()}))
}
})
}


})
socket.on('close',()=>{
for(const id in all ){
all[id].delete(socket)
console.log('websocket closed ')
}
})


})
server.listen(8080,()=>console.log('websocket server started at port:8080'))
