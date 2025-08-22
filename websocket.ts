import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
const server=http.createServer()
import Redis from "ioredis";
import * as dotenv from 'dotenv'
dotenv.config()
import { Queue, QueueEvents } from "bullmq";


const  allSeats=['1','2','3','4','5','6','7','8','9','10']
const allOnlineUsers : Record<string,WebSocket>={}
const wss= new WebSocketServer({server})
const redis= new Redis(process.env.REDIS_URL!,{
 maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging
  enableOfflineQueue: false, // Avoid buffering

})
const queue=new Queue('bms',{connection:redis,
    defaultJobOptions:{
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true, // Remove job after success
    removeOnFail: true, // Remove job after failing
}})

const queueevent= new QueueEvents('bms',{connection:redis})


wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const add=async(userName:string,ticketSize:number)=>{
const target=allOnlineUsers[userName]
if(target && target.readyState===WebSocket.OPEN){
const job=await queue.add('bms',{userName,ticketSize})
target.send(JSON.stringify({type:"JOIN",msg:` ${userName} your request for ${ticketSize}'s  ticket is in waiting  `,seats:allSeats}))
const result=await job.waitUntilFinished(queueevent)
target.send(JSON.stringify({type:"JOIN",msg:` CONGRATS ${userName} your request for ${ticketSize}'s  ticket is done. ticket:${result.ticketId} `,seats:allSeats}))
}
}

const parsedData=JSON.parse(data) as {action:string,userName:string,ticketSize:number}
const{action,userName,ticketSize}=parsedData
if(action==='JOIN'){
if (!allOnlineUsers[userName]){
allOnlineUsers[userName]=socket
}
add(userName,ticketSize)
}
})

socket.on('close',()=>{
for( const userName in allOnlineUsers){
if(allOnlineUsers[userName]===socket){
delete allOnlineUsers[userName]
console.log('close  the websocket ')
}
}
})

})


server.listen(8080,()=>console.log('websocket server started at port:8080'))