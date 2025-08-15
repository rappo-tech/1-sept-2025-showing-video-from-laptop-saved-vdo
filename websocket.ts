import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
import prisma from "./lib/prisma";
import { NextResponse } from "next/server";

const  server=http.createServer()

const allGroups :Record<string,Set<{socket:WebSocket,userName:string}>>={}
const wss = new WebSocketServer({server})



wss.on('connection',(socket:WebSocket)=>{
socket.on('message',async(data:string)=> {
const parsedMsg=JSON.parse(data)
const {action,groupId,msg,userName}=parsedMsg as { action:string,groupId:string,msg?:string,userName:string}
if(action==='join'){
if(!allGroups[groupId]){
allGroups[groupId]= new Set()
}
allGroups[groupId].add({socket,userName:userName})
}
if(action==='msg' ){
// save msg to prisma db 
const findUser=await prisma.allUsers.findFirst({
where:{userName}
})
if(!findUser){
return NextResponse.json('cant find user ',{status:404})
}
await prisma.allMsgs.create({
data:{userId:findUser.id,msgs:msg}
})
if (userName === 'tvs9') {
  socket.send(JSON.stringify({ capital: 'you are banned' }));
  return; // Stop further processing 
}

allGroups[groupId].forEach((client) => {
  if (client.socket.readyState === WebSocket.OPEN && client.userName !== "tvs9") {
    client.socket.send(JSON.stringify({ capital: msg?.toUpperCase() }));
  }
});//==>this thing  is like send msg to 

}

}) 
 
socket.on('close', () => {
  for (const groupId in allGroups) {
    const clientToRemove = Array.from(allGroups[groupId])
      .find(client => client.socket === socket);
    if (clientToRemove) {
      allGroups[groupId].delete(clientToRemove);
    }
    console.log(`websocket is dead`);
  }
});

})
server.listen(8080,()=>console.log('websocket server at port 8080'))
