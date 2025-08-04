'use client'
import { useState } from "react"
import axios from "axios"

export default function Stream() {
const[breedId,setBreedId]=useState<string>('')
const[dogName,setDogName]=useState<string>('')
const[isConnected,setIsConnected]=useState<boolean>(false)
const[ws,setWs]=useState<WebSocket|null>(null)
const[wsResponse,setWsResponse]=useState<string>('')
const[status,setStatus]=useState<string>('')

//join ws 
const joinWebSocket=()=> {
const  socket= new WebSocket('ws://localhost:8080/')
socket.onopen=()=>{
setWs(socket)
setIsConnected(true)
socket.send(JSON.stringify({action:"join",breedId}))
}
socket.onmessage=(event)=>{
const parsedRes=JSON.parse(event.data)
setWsResponse(parsedRes.capital)
}
socket.close=()=>{
setIsConnected(false)
setWs(null)
}


}
//send data to backend 
const  sendData=async()=>{
try{
if(!ws)return 
const response=await axios.post('/api/createDog',{breedId,dogName},{headers:{'Content-Length':"application/json"},withCredentials:true})
if(response.status===201){
setDogName('')
}
}catch{
setStatus('try catch error ')
}
}
//4August2025-frnt-backend-webscoketServerRooms-frnt

return (<div>

<input
type="text"
placeholder="enter breed id... "
value={breedId}
onChange={(e)=>setBreedId(e.target.value)}
/>
<button className="bg-green-700" onClick={joinWebSocket}>join </button>
<p className="bg-yellow-700">{isConnected?'connnected':"disconnected "}</p>

<input
type="text"
placeholder="enter dogName"
value={dogName}
onChange={(e)=>setDogName(e.target.value)}
/>
<button className="bg-green-700" onClick={sendData}>send backend  </button>
<p className="bg-orange-500">response:{wsResponse}</p>

<p>status:{status}</p>

</div>)
}