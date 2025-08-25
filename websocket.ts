import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
import {Redis} from 'ioredis'
import { Queue } from "bullmq";
import * as  dotenv from 'dotenv'
dotenv.config()


const server=http.createServer()
const allchannels :Record<string,{userName:string,socket:WebSocket}[]>={}
const wss=new WebSocketServer({server})
const redis= new  Redis(process.env.REDIS_URL!, {
 maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging
  enableOfflineQueue: false, // Avoid buffering

})
const queue= new Queue('discord',{connection:redis,
    defaultJobOptions:{
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true, // Remove job after success
    removeOnFail: true, // Remove job after failing
} }) 




wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const  parsedMsg=JSON.parse(data) as {action:string,channelName:string,userName:string,isMember?:boolean,isModerator?:boolean,msg:string,newUserName?:string}
const {action,channelName,userName,msg,isMember,isModerator,newUserName}=parsedMsg

const sendJoin=()=>{
if (!allchannels[channelName]){
allchannels[channelName]=[]
}
//check if channel name already exists  or not 
allchannels[channelName].push({userName,socket})
allchannels[channelName].forEach((x)=>{
if(x.socket.readyState===WebSocket.OPEN){
x.socket.send(JSON.stringify({type:"JOIN",msg:`channel:${channelName}, you ${userName} !!! are joined to this cahnnel , ismember only ${isMember?'yes':'no'},isModerator also:${isModerator?"yes":'no'} `}))
}
})
}
const sendType=()=>{
if (!allchannels[channelName]){
allchannels[channelName]=[]
}
allchannels[channelName].forEach((x)=>{
if(x.socket.readyState===WebSocket.OPEN){
x.socket.send(JSON.stringify({type:"TYPE",msg:`channel:${channelName}, you ${userName} typing..... `,}))
}
})
}
const sendMsg=()=>{
if (!allchannels[channelName]){
allchannels[channelName]=[]
}
allchannels[channelName].forEach((x)=>{
if(x.socket.readyState===WebSocket.OPEN){
x.socket.send(JSON.stringify({type:"MSG",msg:msg.toUpperCase(),}))
}
})
}

const sendMode=()=>{
console.log('req came ')
if (!allchannels[channelName]){
allchannels[channelName]=[]
}
if(isModerator){
console.log('is moderator true ')
allchannels[channelName].forEach((x)=>{
if(x.socket.readyState===WebSocket.OPEN){
x.socket.send(JSON.stringify({type:"MODE",msg:`channel:${channelName}, this is channles's  ${newUserName} new moderator old guy is ${userName} is fucked`,}))
}
})
}

}


if(action==='JOIN'){
sendJoin()
//queue.add('saveChannel)
queue.add('CHANNEL',{channelName})
}else if(action==='TYPE'){
sendType()
}else if(action==='SENDMSG'){
sendMsg()
queue.add('SENDMSG',{channelName,userName,msg})
//qeueu.add('save msg')
}else if(action==='MODE'){
sendMode()
//queue.add('update/change moderator')
}





})

//close 
socket.on("close", () => {
  for (const channelName in allchannels) {
    // Remove only the closed socket from that office
    allchannels[channelName] = allchannels[channelName].filter(
      (u) => u.socket !== socket
    );

    // If no users are left in that office, delete the office completely
    if (allchannels[channelName].length === 0) {
      delete allchannels[channelName]
    }
  }

  console.log("Socket deleted ✅");
  console.log("Current allOffices:", );
});


})











server.listen(8080,()=>console.log('websocket server strated at port 8080'))