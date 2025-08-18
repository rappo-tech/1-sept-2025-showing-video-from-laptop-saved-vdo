import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
const server=http.createServer()
let arr=['seat1','seat2','seat3','seat4','seat5']
const allTrains :Record<string,Set<WebSocket>>={}
const wss= new WebSocketServer({server})

wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const parsedData=JSON.parse(data) as {action:'join',trainName:string,seat:string}
const {action,trainName,seat}=parsedData
if(action==='join'){
if(!allTrains[trainName]){
allTrains[trainName]=new Set()
}
allTrains[trainName].add(socket)
}
const newArr= arr.map((x)=>x===seat?x+'  already booked':x)
arr=newArr
allTrains[trainName].forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({newArr}))
}
})
})



socket.on('close',()=>{
for(const trainName in allTrains){
allTrains[trainName].delete(socket)
console.log('socket is closed ')
}
})





})








server.listen(8080,()=>console.log('websocket server at port 8080'))