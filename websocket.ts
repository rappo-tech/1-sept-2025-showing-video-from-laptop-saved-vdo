import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
import Redis from 'ioredis'
import { Queue } from "bullmq";
import * as dotenv  from  'dotenv'
dotenv.config()
const server=http.createServer()
const allOffices :Record<string,{userName:string,socket:WebSocket}[]>={}
const redis=new Redis(process.env.REDIS_URL!, {
 maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging
  enableOfflineQueue: false, // Avoid buffering

})
const queue= new Queue('odoo',{connection:redis,
    defaultJobOptions:{
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true, // Remove job after success
    removeOnFail: true, // Remove job after failing
}})

//allOffice={ 
// office1:[{userOne:chrome},{usertwo:edge}], 
//   office2:[{userOne:brave}],
//}

const wss=new WebSocketServer({server})

wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const parsedData=JSON.parse(data) as {action:string,officeName:string,userName:string}
const {action,officeName,userName}=parsedData

const sendAll=()=>{
const all=allOffices[officeName].map((x)=>x.userName)
allOffices[officeName].forEach((x)=>{
if(x.socket.readyState===WebSocket.OPEN){
x.socket.send(JSON.stringify({type:"JOIN", msg:`THIS MSG IS FOR ALL ${officeName}`,all}))
console.log(`all:${all}`)
}
})
}
const disjoin=()=>{
const all=allOffices[officeName].map((x)=>x.userName)
const update= all.filter((x)=>x!==userName)
allOffices[officeName].forEach((x)=>{
if(x.socket.readyState===WebSocket.OPEN){
x.socket.send(JSON.stringify({type:'DISJOIN',msg:`user :${userName} just leave the office ${officeName}`,all:update}))
console.log (`all:${update},msg:${userName} leav the office `)
}
})
}

if(action==='JOIN'){
if(!allOffices[officeName]){
allOffices[officeName]=[]
//office created push it to prisma  sql db===queue
queue.add('OFFICE',{officeName})
}
allOffices[officeName].push({userName,socket})
//sedn msg to all socket in allOfices[officeName]===queue
queue.add('USER',{officeName,userName})
sendAll()
//which  userName join which
}else if(action==='DISJOIN'){
disjoin()
}




//send msg to only that user
if(socket.readyState===WebSocket.OPEN){
socket.send(JSON.stringify({type:"JOIN2",msg:` this msg is only for ${userName} msg`}))
}



})

socket.on("close", () => {
  for (const officeName in allOffices) {
    // Remove only the closed socket from that office
    allOffices[officeName] = allOffices[officeName].filter(
      (u) => u.socket !== socket
    );

    // If no users are left in that office, delete the office completely
    if (allOffices[officeName].length === 0) {
      delete allOffices[officeName];
    }
  }

  console.log("Socket deleted ✅");
  console.log("Current allOffices:", allOffices);
});


})






server.listen(8080,()=>console.log('webscket server started at port:8080'))