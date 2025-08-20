import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
const server=http.createServer()
const wss=new WebSocketServer({server})
const allOnlinUsers :Record<string,WebSocket>={}

wss.on('connection',(socket:WebSocket)=>{


socket.on('message',(data:string)=>{
const parsedData=JSON.parse(data)as {action:string,userName?:string,sender?:string,reciver?:string,msg?:string}
const {action,userName,sender,reciver,msg}= parsedData

const broadcastmsg=()=>{
wss.clients.forEach((client)=>{
const allOnlinUsers2=Object.keys(allOnlinUsers)
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({type:'JOIN',all:allOnlinUsers2}))
console.log('broad casted to all the active users ')
}
})
}

const  sendMsgToOne=(sender:string,reciver:string,msg:string)=>{
const target= allOnlinUsers[reciver]
if(target.readyState===WebSocket.OPEN){
target.send(JSON.stringify({type:"SENDMSG",sender,msg:msg.toUpperCase()}))
console.log(`1.msg sent sender:${sender},msg:${msg}`)
}
}
const sendConfirmMsg=(sender:string,msg:string)=>{
const target= allOnlinUsers[sender]
if(target.readyState===WebSocket.OPEN){
target.send(JSON.stringify({type:"CONFIRMMSG",msg:msg.toUpperCase()}))
console.log(`2.confirm msg gone to sender:${sender},msg:${msg}`)
}
}
if(action==='JOIN'&&userName){
if(!allOnlinUsers[userName]){
allOnlinUsers[userName]=socket
}
broadcastmsg()
}else if(action==='SENDMSG'&& sender && reciver &&msg){
sendMsgToOne(sender,reciver,msg)
}else if(action==='CONFIRMMSG'&& sender && msg){
sendConfirmMsg(sender,msg)
}

}) 

socket.on('close',()=>{
for(const userName in allOnlinUsers){
if (allOnlinUsers[userName]===socket){
delete allOnlinUsers[userName]
console.log('websoxker closed ')
}
}
})




})

server.listen(8080,()=>console.log('wss server port:8080'))