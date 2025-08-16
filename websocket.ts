import { WebSocketServer,WebSocket } from "ws";
import  http  from 'http'
import prisma from "./lib/prisma";
const server=http.createServer((req,res)=>{
let body=''
if(req.method==='POST'&&req.url==='/broadcast'){
req.on('data',(chunk)=>body+=chunk)
req.on('end',async()=>{
const totalHotels=await prisma.allHotels.findMany({
include:{bookedUser:true}
})
const parsedBody=JSON.parse(body) as {userName:string,hotelName:string,quantity:number,hotelId:string}
const  {hotelId,userName,quantity,hotelName}=parsedBody
allHotels[hotelId]?.forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({msg:`user:${userName},quanity:${quantity},hotel:${hotelName}`,all:totalHotels}))
}
})

})
}



res.end()
})

const allHotels :Record<string,Set<WebSocket>>  ={}
const wss=new WebSocketServer({server})
wss.on('connection',(socket:WebSocket)=>{

socket.on('message',async(data:string)=>{
const totalHotels=await prisma.allHotels.findMany({
include:{bookedUser:true}
})
const parsedData=JSON.parse(data)
const {hotelId}=parsedData as{hotelId:string,userName:string,quantity:number,userType:string}
if(!allHotels[hotelId]){
allHotels[hotelId]=new Set()
}
allHotels[hotelId].add(socket)
allHotels[hotelId].forEach((client)=>{
if(client.readyState===WebSocket.OPEN){
client.send(JSON.stringify({msg: `you are connected  `,all:totalHotels}))
}
})
})

socket.on('close',()=>{
for(const hotelId in allHotels){
allHotels[hotelId].delete(socket)
console.log(` soket is  dead !!! `)
}
})



})



server.listen(8080,()=>console.log('websocket server strted at port:8080'))