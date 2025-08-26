//1. recive first join  msg from userOne.tsx via websocket 
//2.receive msg from worker.ts via http and send msg to UserOne.tsx 
//via websocket
import http from 'http'
import { WebSocketServer,WebSocket } from 'ws';
const allUsers :Record<string,Set<WebSocket>>={}


const server=http.createServer((req,res)=>{
if(req.method==='POST' &&  req.url==='/websocket'){
console.log('2.req.mtheo')
let body=''
req.on('data',(chunk)=>body+=chunk)
req.on('end',async()=>{
const {msg,userName,money}=JSON.parse(body)
console.log(`3. ${msg}`)

if(userName && allUsers[userName] && allUsers[userName].size>0){
allUsers[userName]?.forEach((clinet)=>{
if(clinet.readyState===WebSocket.OPEN){
clinet.send(JSON.stringify({type:'MSG',msg:`${userName} money sucesfully  gone  ${money} `}))
console.log('sucessfully msg goes ')
}
})
}else{
console.log('no user found ')
}


res.writeHead(201,{'Content-type':'application/json'})//respon status 
res.end(JSON.stringify({//resposne msg 
success:true,
msg:` FROM WEBSOCKET = mr. your has transffaerd,`
}))
})
}else{
res.writeHead(404)
} 
})


const wss= new WebSocketServer({server})

wss.on('connection',(socket: WebSocket)=>{

socket.on('message',(data:string)=>{
const parsedData=JSON.parse(data) as {action:string,userName:string,money:number}
const{action,userName,money}=parsedData
if(action==='JOIN'){
if(!allUsers[userName]){
allUsers[userName]= new Set()
}
allUsers[userName].add(socket)
}
allUsers[userName].forEach((clinet)=>{
if(clinet.readyState===WebSocket.OPEN){
clinet.send(JSON.stringify({type:'JOIN',msg:`${userName} money is processing ${money} `}))
console.log('join msg goes ')
}
})
})

socket.on('close',()=>{
for(const userName in allUsers){
allUsers[userName].delete(socket)
}
})



})




server.listen(8080,()=>console.log('server + websocket started at port 8080'))