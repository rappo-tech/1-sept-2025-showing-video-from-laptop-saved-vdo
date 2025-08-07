'use client'

import { ChangeEvent, useState, } from "react"
import axios from "axios"

export interface  allType{
userName:string
}

export default function LoginUsers() {
const[ws,setWs]=useState<WebSocket|null>(null)
const[isConnected,setIsConnecetd]=useState<boolean>(false)
const[wsResponse,setWsResponse]=useState<string>('')
const[userName,setUserName]=useState<string>('')
const[msg,setMsg]=useState<string>('')
const[status,setStatus]=useState<string>('')
const[all,setAll]=useState<allType[]>([])
const[active,setActive]=useState<string>('')


//loginUsers
const loginUser=async ()=>{
try{
const response=await axios.post('/api/loginUsers',{userName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data)
}
}catch{
setStatus('try cathc err frontend ')
}
}
//joinWs
const joinws=()=>{
const socket= new WebSocket('ws://localHost:8080/')

socket.onopen=()=>{
setWs(socket)
socket.send(JSON.stringify({action:"join",senderName:userName}))
setIsConnecetd(true)
}
socket.onmessage=(event)=>{
const parsedMsg=JSON.parse(event.data)
if(parsedMsg.ans){
setWsResponse(parsedMsg.ans)
}else if(parsedMsg.typing){
setWsResponse(parsedMsg.typing)
}
socket.onclose=()=>{
setWs(null)
setIsConnecetd(false)
}
}


}
//getAllUsers
const getUsers=async()=>{
try{
const response=await axios.get('/api/getAllUsers')
if(response.status===201){
setAll(response.data)
}
}catch{
setStatus('try catch err ')
}
}
//handleWritingMsg
const  handleWritingMsg=(e:ChangeEvent<HTMLInputElement>)=>{
setMsg(e.target.value)
if(ws?.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"type",senderName:userName,reciverName:active}))
}
}
//sendMsg
const  sendMsg=async()=>{
    try{
const response=await axios.post('/api/sendMsg',{senderName:userName,reciverName:active,msg},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data)
}
    }catch{
setStatus('try catch err ')
    }
}





return (<div>

<input
type="text"
placeholder="entre userName"
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<button  onClick={loginUser}>login </button>
<button onClick={joinws}> join ws </button>
<p>{isConnected?"connecetd":"disconnected"}</p>

<button  onClick={getUsers}> get all contacts </button>
<div>{
all.map((elemnt,index)=>{
return <div key={index}>
<button onClick={()=>setActive(elemnt.userName)}>{elemnt.userName}</button>
{active===elemnt.userName&&
<div>
<input
type="text"
placeholder="entre msg"
value={msg}
onChange={handleWritingMsg}
/>
<button onClick={sendMsg}> send msg </button>
</div>


}
</div>
})
    }</div>



<p>warning :{status}</p>
<p>wsResponse: {wsResponse}</p>
<p>active Reciver:{active}</p>
</div>)
}
//7August2025-whatsapp-f-bknd-userTyping...-webscoketServer-f