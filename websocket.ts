import http from 'http'
import { WebSocketServer,WebSocket } from 'ws'
const server= http.createServer((req,res)=>{
let body=''
if(req.method==='POST'&& req.url==='/broadcast'){
req.on('data',(chunk)=>body+=chunk)
req.on('end',()=>{
const parsedBody=JSON.parse(body)
const {reciverId,msg}=parsedBody
console.log(`1.reciver id:${reciverId},msg :${msg}`)
const targetSocket= allOnlineUsers[reciverId]
if(targetSocket.readyState===WebSocket.OPEN){
targetSocket.send(JSON.stringify({ans:msg.toUpperCase()}))
console.log(`2.send siceesfully `)
}
})
res.writeHead(200);
          res.end('Message sent via WebSocket');
}



})
const allOnlineUsers :Record<string,WebSocket>={}
const  wss= new WebSocketServer({server})
wss.on('connection',(socket:WebSocket)=>{

    socket.on('message',(data:string)=>{
    const parsedData=JSON.parse(data) 
const{action,senderId}=parsedData as{action:string,senderId:string}
console.log(`action:${action},senderId:${senderId}`)
if(action==='join'){
allOnlineUsers[senderId]=socket
}
    })
    socket.on('close',()=>{
    for (const id in allOnlineUsers ){
    if(allOnlineUsers[id]===socket){
    delete allOnlineUsers[id]
    break 
    }
    }
    })


})
server.listen(8080,()=>console.log('websocketserver started at port 8080'))