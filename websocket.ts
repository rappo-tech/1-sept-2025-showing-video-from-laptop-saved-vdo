import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
import prisma from "./lib/prisma";


const server=http.createServer((req,res)=>{
let body=""
if(req.method==='POST' && req.url==='/broadcast'){
req.on('data',(chunk)=>body+=chunk)
req.on('end',async()=>{
const parsedBody=JSON.parse(body) as {postName:string,userName:string,comment:string}
const {postName,userName,comment}=parsedBody
if(!allPosts[postName]){
allPosts[postName]=new Set<WebSocket>()
}
const allPostsx=await prisma.allPosts.findMany()
const allComments=await prisma.allComments.findMany()
const postsWCommnets=allPostsx.map((singlePost)=>{
return {
...singlePost,allComments:allComments.filter((x)=>x.postId===singlePost.id)
}
})
allPosts?.[postName].forEach((client)=>{
if(client.readyState && WebSocket.OPEN){
client.send(JSON.stringify({arr:postsWCommnets,userName,comms:comment.toUpperCase()}))
console.log('send sucessfully ')
}

})

 

})
res.writeHead(201,{'content-type':"application/json"})
res.end()
}
})


const wss=new WebSocketServer({server})
const allPosts :Record<string,Set<WebSocket>>={}
wss.on('connection',(socket:WebSocket)=>{
socket.on('message',(data:string)=>{
const  parsedData=JSON.parse(data) as { action:string,postName:string}
const {action,postName}=parsedData 
if(action==='join'){
if(!allPosts[postName]){
allPosts[postName]=new Set<WebSocket>()
}
allPosts[postName].add(socket)
}
})

socket.on('close',()=>{
for(const postName in allPosts){
allPosts[postName].delete(socket)
console.log('socket is closed ')
}
})


})





server.listen(8080,()=>console.log('websocket server started at port:8080')) 













