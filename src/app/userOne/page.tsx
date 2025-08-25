'use client'
import { useState } from "react";
import { userStateStore } from "../../../useSocketStore";
import axios from "axios";
export default function User() {
const{ws,setWs,isConnected,setIsConnected,response, 
setResponse,setUserName,userName,officeName,setOfficeName,
all,setAll
}=userStateStore()
const[status,setStatus]=useState<string>('')
const[res,setRes]=useState<string>('')


const join=()=>{
const socket= new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:"JOIN",userName,officeName}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedMsg=JSON.parse(event.data) 
if(parsedMsg.type==='JOIN'){
setResponse(parsedMsg.msg)
setAll(parsedMsg.all)
}else if(parsedMsg.type==='JOIN2'){
setRes(parsedMsg.msg)
}else if(parsedMsg.type==='DISJOIN'){
setAll(parsedMsg.all)
setRes(parsedMsg.msg)
}

}
socket.onclose=()=>{
setWs(null)
setIsConnected(false)
}


}


const disconnect=()=>{
if(!ws) return 
if(ws&&ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"DISJOIN",officeName,userName}))
}
setIsConnected(false)
setWs(null)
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
placeholder="enter offfice "
value={officeName}
onChange={(e)=>setOfficeName(e.target.value)}
/>
<input
type="text"
placeholder="enter userName"
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<button onClick={getToken}>get Token </button>

<button  onClick={join}>join ws </button>
<button className="bg-red-800" onClick={disconnect}  >disconnect </button>


<p>{isConnected?"connected":"disconnectd"}</p>
<p>single guy msg:{response}</p>
<p>warning/token:{status}</p>
<p>allMsg:{res}</p>

<div>{
all&& all.map((element,index)=>{
return <div key={index}>
<p>{element}</p>
</div>
})
    }</div>


</div>)
}