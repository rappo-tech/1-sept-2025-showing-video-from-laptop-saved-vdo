'use client'
import {  useState } from "react";
import { userStateStore } from "../../../useSocketStore";
export default function  User() {
const {ws,setWs,isConnected,setIsConnected,
userName,setSender,sender,reciver,setReciver, 
setUserName,setAllUser,allUser
}=userStateStore()
const[msg,setMsg]=useState<string>('')
const[response,setResponse]=useState<string>('')
const[lastSender,setLastSender]=useState<string>('')

//join and send confirmMsg
const join=()=>{
const socket=new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:"JOIN",userName}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedData=JSON.parse(event.data)
if(parsedData.type==='JOIN'){
setAllUser(parsedData.all)
}else if(parsedData.type==='SENDMSG'){
setResponse(parsedData?.msg)
setLastSender(parsedData?.sender)
socket.send(JSON.stringify({action:"CONFIRMMSG",sender:parsedData?.sender,msg:"got the msg"}))
}else if(parsedData.type==='CONFIRMMSG'){
setResponse(parsedData.msg)
}
}
}
//sendMsg
const sendMsg=()=>{
if(!ws) return
if(ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"SENDMSG",sender,reciver,msg}))
}
}
return (<div>

<input
type="text"
placeholder="enter for join "
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<button className="bg-green-400" onClick={join}>join ws </button>
<p>{isConnected?"connected":"disconnected"}</p>

<div>{
allUser.map((elemnt,index)=>{
return <div key={index}>
<p className="bg-amber-600">{elemnt}</p>
</div>
})
    }</div>

<input
type="text"
placeholder="enter sender === userName"
value={sender}
onChange={(e)=>setSender(e.target.value)}
/>

<input
type="text"
placeholder="enter reciver "
value={reciver}
onChange={(e)=>setReciver(e.target.value)}
/>

<input
type="text"
placeholder="enter msg "
value={msg}
onChange={(e)=>setMsg(e.target.value)}
/>
<button onClick={sendMsg}>send msg </button>

<p>response:{response}</p>
<p>who has send you the msg ??:{lastSender}</p>



</div>)
}