'use client'
import { useState } from "react"
import { userStateStore } from "../../../useSocketStore"
import axios from "axios"

export default  function LoginUser(){
const {ws,
setWs,setIsConnected,isConnected,
msgs,setOnelineProviders,onlineProviders, 
providerAdmin,setProviderAdmin
}=userStateStore()
const[msg,setMsg]=useState<string>('')
const[status,setStatus]=useState<string>('')


//joinws
const joinws=()=>{
const  socket=new WebSocket('ws://localhost:8080/')
socket.onopen=()=>{

socket.send(JSON.stringify({action:'JOIN',providerAdmin,msg}))
setWs(socket)
setIsConnected(true)
}

socket.onmessage=(event)=>{
const parrsedMsg=JSON.parse(event.data)
  if (parrsedMsg.msg) {
    userStateStore.setState((state) => ({
      msgs: [...state.msgs, parrsedMsg.msg],   // append to array
    }));
  }
if (Array.isArray(parrsedMsg.onlineProviders)) {
  setOnelineProviders(parrsedMsg.onlineProviders);
}


}

socket.onclose=()=>{
setWs(null)
setIsConnected(false)
}
}
//send msg
const sendMsg=()=>{
if(!ws) return 
ws.send(JSON.stringify({action:'JOIN',providerAdmin,msg}))
}

const  backenSendMsg=async()=>{
try{
const response=await axios.post('/api/sendMsgs',{providerAdmin,msg})
if(response.status===201){
setStatus(response.data)
}
}catch{
setStatus('error whille sending backend msg ')
}
}


return (<div>


<input
type="text"
placeholder="enetr provider admin"
value={providerAdmin}
onChange={(e)=>setProviderAdmin(e.target.value)}
/>
<button onClick={joinws}>join wss</button>
<p>{isConnected?'connected':'disconnceted'}</p>


<div>{
msgs.map((elemnt,index)=>{
return <div key={index}>
<p>{elemnt}</p>
</div>
})
    }</div>


<div>{
onlineProviders.map((elemnt,index)=>{
return <div key={index}>
<p className="bg-violet-300">{elemnt}</p>
</div>
})
    }</div>




<input
type="text"
placeholder="enetr your msg you want to send "
value={msg}
onChange={(e)=>setMsg(e.target.value)}
/>
<button onClick={sendMsg}>join wss</button>
<button className="bg-amber-600"  onClick={backenSendMsg}>send msg to baceknd </button>

<p>warning:{status}</p>


</div>)
}