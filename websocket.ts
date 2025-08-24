import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
import jwt from 'jsonwebtoken'
import * as dotenv from 'dotenv'
dotenv.config()

const server = http.createServer()
const wss=new WebSocketServer({server})
const allUsers :Record<string,WebSocket>   ={}

wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=> {
const parsedData=JSON.parse(data)
const{action,token,userName}=parsedData
console.log(`action:${action},token:${token}, userName:${userName}`)
allUsers[userName]=socket
const target=allUsers[userName]
if(action==='JOIN'){
const isOk=jwt.verify(token,process.env.JWT_SECRET!)
if(isOk){
if(target.readyState===WebSocket.OPEN){
target.send(JSON.stringify({type:"JOIN",msg:'verified user '}))
}
}else{
if(target.readyState===WebSocket.OPEN){
target.send(JSON.stringify({type:"JOIN",msg:"you are not verified"}))
}
delete allUsers[userName]
}
}
})
socket.on('close',()=>{
for(const userName in allUsers){
if(allUsers[userName]===socket)
delete allUsers[userName]
console.log('deleted user bcoz socket is dead ')
}
})
})

server.listen(8080,()=>console.log('websoxket server started at port 8080'))