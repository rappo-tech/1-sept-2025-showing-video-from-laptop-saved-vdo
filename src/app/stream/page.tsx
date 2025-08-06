'use client'

import { useState } from "react"
import axios from "axios"

export default function Create() {
const[senderId,setSenderId]=useState<string>('')
const[reciverId,setReciverId]=useState<string>('')
const[msg,setMsg]=useState<string>('')
const[ws,setWs]=useState<WebSocket|null>(null)
const[isConnected,setIsConnected]=useState<boolean>(false)
const[wsResponse,setWsResponse]=useState<string>('')
const[status,setStatus]=useState<string>('')



//send type join and senderId
const joinws=()=> {
const socket= new WebSocket('ws://localHost:8080/')

socket.onopen=()=>{
setWs(socket)
socket.send(JSON.stringify({action:"join",senderId}))
setIsConnected(true)

}
socket.onmessage=(event)=>{
const parsedMsg=JSON.parse(event.data)
setWsResponse(parsedMsg.ans)
}
socket.onclose=()=>{
setIsConnected(false)
setWs(null)
}
}


//send receiverId and msg
const sendMsg=async()=>{
try{
if(!ws) return 
const response=await axios.post('/api/streamBackend',{senderId,reciverId,msg},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setMsg('')
}
}catch{
setStatus('err while  sending msg ')
}
}

return (<div>

<input
type="text"
placeholder="enter senderId"
value={senderId}
onChange={(e)=>setSenderId(e.target.value)}
/>
<button onClick={joinws}>join</button>
<p>{isConnected?'connected':"disconnected"}</p>


<input
type="text"
placeholder="enter reciverId "
value={reciverId}
onChange={(e)=>setReciverId(e.target.value)}
/>
<input
type="text"
placeholder="enter msg "
value={msg}
onChange={(e)=>setMsg(e.target.value)}
/>
<button onClick={sendMsg}>||send msg||</button>

<p>response:{wsResponse}</p>
<p> warning: {status}</p>





</div>)
}