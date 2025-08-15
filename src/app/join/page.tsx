'use client'
import { stateStore } from "../../../useSocketStore"
import axios from "axios"

export default function Join() {
const {ws,setWsResponse,setWs,setStatus,status
,setIsconnected,isConnected,groupId,setGroupId,wsResponse,
msg,setMsg,userName,setUserName}=stateStore()


//createUser
const createUser=async()=>{
try{
const response=await axios.post('/api/createUser',{userName},{headers:{"Content-Type":'application/json'}})
if(response.status===201){
setStatus(response.data)
}
}catch{
setStatus('try catch error ')
}
}




//join
const joinWS=()=>{
const socket=new WebSocket('ws://localhost:8080/')
socket.onopen=()=>{
socket.send(JSON.stringify({action:'join',groupId,msg,userName}))
setWs(socket)
setIsconnected(true)
}
socket.onmessage=(event)=>{
const  parsedMsg= JSON.parse(event.data)
setWsResponse(parsedMsg.capital)
}
socket.onclose=()=>{
setWs(null)
setIsconnected(false)
}
}
//sendMsg
const sendMsg=()=>{
if(!ws) return 

if(ws?.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"msg",groupId,msg,userName}))
}
}

const backendSendMsg=async()=>{
try{
const response=await axios.post('/api/sendComment',{groupId,msg},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setMsg('')
}
}catch{
setStatus('error while sednning via backend ')
}
}

return (<div>

<input
type="text"
placeholder="enter userName"
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<button onClick={createUser}>send msg </button>






<input
type="text"
placeholder="entre  groupId ... "
value={groupId} 
onChange={(e)=>setGroupId(e.target.value)}
/>
<button onClick={joinWS}>join ws </button>
<p>{isConnected?"conncted":"disconnected "}</p>


<input
type="text"
placeholder="entre  msg ... "
value={msg} 
onChange={(e)=>setMsg(e.target.value)}
/>
<button onClick={sendMsg}>send msg </button>
<button  className="bg-red-600" onClick={backendSendMsg}>send msg </button>
<p>wsResponse:{wsResponse}</p>
<p>status:{status}</p>


</div>)
 }