import http from 'http'
import { WebSocketServer,WebSocket } from 'ws'
const server= http.createServer((req,res)=>{
let body=''
if(req.method==='POST'&& req.url==='/broadcast'){
req.on('data',(chunk)=>body+=chunk)
req.on('end',()=>{
const parsedBody=JSON.parse(body)
const {reciverName,msg}=parsedBody
console.log(`1.reciver id:${reciverName},msg :${msg}`)
const targetSocket= allOnlineUsers[reciverName]
if(targetSocket.readyState===WebSocket.OPEN){
targetSocket.send(JSON.stringify({ans:msg.toUpperCase()}))
console.log(`2.send sucessfully `)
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
const{action,senderName,reciverName}=parsedData as{action:string,senderName:string,reciverName:string}
console.log(`action:${action},senderName:${senderName},reciverName:${reciverName}`)
if(action==='join'){
allOnlineUsers[senderName]=socket
}
if(action==='type'){
const typerUser=allOnlineUsers[reciverName]
if(typerUser.readyState===WebSocket.OPEN){
typerUser.send(JSON.stringify({typing:'typing..... '}))
console.log('still typing ... ')
}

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