'use client'

import { useState } from "react"

export default function Stream() {
const[breedId,setBreedId]=useState<string>('')
const[dogName,setDogName]=useState<string>('')
const[ws,setWs]=useState<WebSocket|null>(null)
const[isConnected,setIsConnected]=useState<boolean>(false)
const[wsResponse,setWsResponse]=useState<string>('')

const join=()=>{
const socket=new WebSocket('ws://localhost:8080/')
socket.onopen=()=>{
setWs(socket)
setIsConnected(true)
socket.send(JSON.stringify({action:'join',breedId}))
}
socket.onmessage=(event)=>{
const msg=JSON.parse(event.data)
setWsResponse(msg.capital)
}
socket.onclose=()=>{
setWs(null)
setIsConnected(false)
}
}


const sendMsg=()=>{
if(ws?.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({breedId,dogName}))
}
}

const disconnect=()=>{
setWs(null)
setIsConnected(false)
setBreedId('')
}

return(<div>

<input
type="text"
placeholder="enter breedId "
value={breedId}
onChange={(e)=>setBreedId(e.target.value)}
className="bg-yellow-600"
/>
<button   onClick={join}>join socket </button>
<p className="bg-green-800 hover:bg-amber-50">{isConnected?'connected':"disconnected "}</p>

<input
type="text"
placeholder="enter dogname "
value={dogName}
onChange={(e)=>setDogName(e.target.value)}
className="bg-teal-300"
/>
<button   onClick={sendMsg}>send  dogName </button>


<p>wsResponse:{wsResponse}</p>

<button  className="bg-red-900"  onClick={disconnect}>disconnect ws  </button>


</div>)
}