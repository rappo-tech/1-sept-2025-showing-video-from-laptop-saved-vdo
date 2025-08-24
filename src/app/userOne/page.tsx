'use client'
import { useState } from "react";
import { userStateStore } from "../../../useSocketStore";
import axios from "axios";
export default function User() {
const{setWs,isConnected,setIsConnected,response, 
setResponse,setUserName,userName
}=userStateStore()
const[status,setStatus]=useState<string>('')


const join=()=>{
const socket= new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:"JOIN",userName,token:status}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedMsg=JSON.parse(event.data) 
if(parsedMsg.type==='JOIN'){
setResponse(parsedMsg.msg)
}
}
socket.onclose=()=>{
setWs(null)
setIsConnected(false)
}


}

const getToken=async()=>{
try{
const response=await axios.post('/api/protected/getToken',{userName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data)
}
}catch{
setStatus('try catch  while getiing  token ')
}
}



return (<div>

<input
type="text"
placeholder="enter userName"
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<button onClick={getToken}>get Token </button>

<button  onClick={join}>join ws </button>


<p>{isConnected?"connected":"disconnectd"}</p>
<p>wsResposne:{response}</p>
<p>warning/token:{status}</p>



</div>)
}