import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
const server=http.createServer()
const wss=new WebSocketServer({server})
import * as dotenv from 'dotenv'
dotenv.config()
import Redis from "ioredis";
import { Queue } from "bullmq";
const redis=new Redis(process.env.REDIS_URL!,{
 maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging
  enableOfflineQueue: false, // Avoid buffering
})
const queue= new Queue('blinkit',{
connection:redis,
defaultJobOptions:{
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true, // Remove job after success
    removeOnFail: true, // Remove job after failing
}
})



const allAdmins :Record<string,Set<WebSocket>>={}
let leftItems=23
const status=['preparing','packed','shipped','out of delivery','deliverd today']



wss.on('connection',(socket:WebSocket)=>{

const broadcastToAll=()=>{
wss.clients.forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({type:"JOIN",msg:`only ${leftItems} items left `}))
leftItems--
console.log( 'brodcast happend ')
}
}
)}


socket.on('message',(data:string)=>{
const parsedData=JSON.parse(data) as {action:string,adminName:string,userName?:string}
const {action,adminName,userName}=parsedData
console.log(`action:${action} and orderId:${adminName}`)



const sendStatus=(adminName:string,client:WebSocket)=>{

let count=0
const interval=setInterval(() => {
if(count>=status.length){
clearInterval(interval)
//put the data in queue ==>worker.ts 
queue.add('blinkit',{userName,adminName})

}    
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({type:"STATUS",msg:status[count]}))
console.log('status is gone ')
}
count++
}, 5*1000);



}

if(action==='JOIN'){
if(!allAdmins[adminName]){
allAdmins[adminName]=new Set()
}
allAdmins[adminName].add(socket)
broadcastToAll()
sendStatus(adminName,socket)
}
})

socket.on('close',()=>{
for(const adminId  in  allAdmins){
allAdmins[adminId].delete(socket)
console.log('websocket deleted sucessfullly ')
}
})





})



server.listen(8080,()=>console.log('wss port started at port:8080'))