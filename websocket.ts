import { WebSocketServer,WebSocket } from "ws";
import http  from 'http'
const  server=http.createServer()

const  wss= new WebSocketServer({server})
const  allStreamsId  :Record<string,Set<WebSocket>> ={}
wss.on('connection',(socket:WebSocket)=>{
socket.on('message',(data:string)=>{
const  parsedData=JSON.parse(data)  as{action:string,streamId:string}
const  {action,streamId}=parsedData
if (action==='join'){
if(!allStreamsId[streamId]){
allStreamsId[streamId]=new Set()
}
allStreamsId[streamId].add(socket)
const totalUsers=allStreamsId[streamId].size
allStreamsId[streamId].forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({totalUsers}))
console.log(totalUsers)
}
})
}
if(action==='delete'){
allStreamsId[streamId].delete(socket)
const totalUsers=allStreamsId[streamId].size
allStreamsId[streamId].forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({totalUsers}))
console.log(totalUsers)
}
})
}

})
socket.on('close',()=>{
for(const streamId  in  allStreamsId){
allStreamsId[streamId].delete(socket)
allStreamsId[streamId].forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({totalUsers:allStreamsId[streamId].size}))
}
})
}
})
})


server.listen(8080,()=>console.log('websocket  strated at port 8080'))

//



