import  http from 'http'
import { WebSocketServer,WebSocket} from 'ws'
const server= http.createServer((req,res)=>{
let body=""
if(req.method==="POST" && req.url==='/broadcast'){
req.on('data',(chunk)=>body+=chunk)
req.on('end',()=>{
const parsedData=JSON.parse(body) as {action:string,providerAdmin:string,msg:string}
const {action,providerAdmin,msg}=parsedData
if(action==='JOIN'){
allOnlineServiceProvider[providerAdmin].forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({msg:msg.toUpperCase()}))
}
})
}
})
}
res.end()
})


const allOnlineServiceProvider:Record<string, Set<WebSocket>>={}
const  wss= new WebSocketServer({server})

const brodcastAllOnline=()=>{
const objectAll= Object.keys(allOnlineServiceProvider)
wss.clients.forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({onlineProviders:objectAll}))
}
})
}

wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const msgData=JSON.parse(data) as {action:string,providerAdmin:string,msg:string}
const {action,providerAdmin,msg}=msgData
if(action==='JOIN'){
if(!allOnlineServiceProvider[providerAdmin]){
allOnlineServiceProvider[providerAdmin]=new Set()
}
allOnlineServiceProvider[providerAdmin].add(socket)
allOnlineServiceProvider[providerAdmin].forEach((client)=>{
if(client.readyState==WebSocket.OPEN){
allOnlineServiceProvider[providerAdmin].forEach((client)=>{
client.send(JSON.stringify({msg:msg.toUpperCase()}))
})
}
})
brodcastAllOnline()
}


})
socket.on('close',()=>{
for(const providerAdmin in allOnlineServiceProvider){
allOnlineServiceProvider[providerAdmin].delete(socket)
brodcastAllOnline()
}
})
})
server.listen(8080,()=>console.log('websocket server strated at port 8080'))
//18August25-RealTimeListOfActiveUser-F-wss(join)-b-wss(sendMsg)-F