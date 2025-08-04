import http from 'http'

import { WebSocketServer,WebSocket } from 'ws'
const server= http.createServer()
const websocket=new WebSocketServer({server})
const allBreeds : Record<string, Set<WebSocket>> = {};

websocket.on('connection',(socket:WebSocket)=>{
console.log('1.new clinet join')
socket.on('message',(data:string)=>{
const parsed= JSON.parse(data) as {action:string,breedId:string,dogName:string}
const {action,breedId,dogName}=parsed
console.log(`2.action: ${action}, bId:${breedId}`)
if(action==='join'){
if(!allBreeds[breedId]){
allBreeds[breedId]=new Set()
}
allBreeds[breedId].add(socket)
console.log(`3.onr room is created `)
}
if(breedId&&dogName){
allBreeds[breedId]?.forEach((client)=>{
client.send(JSON.stringify({capital:dogName.toUpperCase()}))
console.log(`5.sent`)
})
}
})

socket.on('close',()=>{
for(const breedId in allBreeds){
allBreeds[breedId].delete(socket)
console.log(`6.id is deleted `)
}
})

})

server.listen(8080,()=>console.log('websocketserver  started at port 8080'))