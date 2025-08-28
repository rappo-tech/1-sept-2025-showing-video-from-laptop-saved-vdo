import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
import { Queue} from "bullmq";
import Redis from "ioredis";
import * as dotenv from 'dotenv'
dotenv.config()


const server=http.createServer()
const allAddress:Record <string,Set<WebSocket>> ={}
const allRiders:{userName:string,socket:WebSocket}[]=[]
const allDrivers:{userName:string,socket:WebSocket}[]=[]
const wss= new WebSocketServer({server})
const redis= new Redis(process.env.REDIS_URL!,{
 maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging
  enableOfflineQueue: true, 

})
const queue= new Queue('uber',{connection:redis,
    defaultJobOptions:{
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true, // Remove job after success
    removeOnFail: true, // Remove job after failing
}})


wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const parsedData=JSON.parse(data) as {action:string,userName:string,driverName?:string,isDriver?:boolean,isRider?:boolean,address:string}
const {action,address,userName,isDriver,isRider,driverName}=parsedData

const joinws=()=>{
if(!allAddress[address]){
allAddress[address]=new Set()
}
allAddress[address].add(socket)
if(isDriver){
allDrivers.push({userName,socket})
//queue.add('driverSave',{userName})
queue.add('driverSave',{userName})
}else if(isRider){
allRiders.push({userName,socket})
//queue.add('riderSave',{userName})
queue.add('riderSave',{userName})
}

allAddress[address].forEach((clinet)=>{
if(clinet.readyState===WebSocket.OPEN){
clinet.send(JSON.stringify({type:"JOIN",msg:` WELCOME !! ${userName} joined adress `}))
}
})
}
const  userBookRide=()=>{
allDrivers.forEach((clinet)=>{
if(clinet.socket.readyState===WebSocket.OPEN){
clinet.socket.send(JSON.stringify({type:'RIDERBOOK',userName,msg:`${userName} is looking  for a driver are you intrested `}))
}
})
}
const cofirmBooking=()=>{
const isPresent= allRiders.find((x)=>x.userName===userName)
if(isPresent){
if(isPresent.socket.readyState===WebSocket.OPEN){
isPresent.socket.send(JSON.stringify({type:"DRIVERCONFIRM",msg:` driver:${driverName}, rider:  ${userName} your booking confirm `}))
}
}
}
const away200=()=>{
const isPresent=allRiders.find((x)=>x.userName===userName)
if(isPresent){
if(isPresent.socket.readyState===WebSocket.OPEN){
isPresent.socket.send(JSON.stringify({type:'AWAY200',msg:` away upto 200km from ${userName},address :${address}`}))
}
}
}
const away100=()=>{
const isPresent=allRiders.find((x)=>x.userName===userName)
if(isPresent){
if(isPresent.socket.readyState===WebSocket.OPEN){
isPresent.socket.send(JSON.stringify({type:'AWAY100',msg:` away upto 100km from ${userName},address :${address}`}))
}
}
}

const arrived =()=>{
const isPresent=allRiders.find((x)=>x.userName===userName)
if(isPresent){
if(isPresent.socket.readyState===WebSocket.OPEN){
isPresent.socket.send(JSON.stringify({type:'ARRIVED',msg:` arrived  ${userName},address :${address}`}))
//queue.add('driverArrival',{address,driverName,userName})
queue.add('driverArrival',{userName,driverName,address})
}
}
}







if(action==='JOIN'){//userName 
joinws()
} else if(action==='RIDERBOOK'){//rider send userName 
userBookRide()
}else if(action==='DRIVERCONFIRM'){//driver send userName,driver:userName,
cofirmBooking()
}else if(action==='AWAY200'){//driver send userName,driver,location
away200()
}else if(action==='AWAY100'){//driver send userName,driver,location
away100()
}else if(action==='ARRIVED'){//driver send userName,,driver,msg  
arrived()
}






})

socket.on('close',()=>{
for(const userName in allAddress){
allAddress[userName].delete(socket)
console.log('closed the fccking socket')
}
})



})







server.listen(8080,()=>console.log('websocket server started at port:8080'))