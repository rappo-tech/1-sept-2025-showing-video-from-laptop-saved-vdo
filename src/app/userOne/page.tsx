'use client'
import { ChangeEvent,  useRef,  useState } from "react"
import { userStateStore } from "../../../useSocketStore"
export default function UserOne() {
const {ws,setWs,isConnected,setIsConnected, userName,setUserName, 
channelName,setChannelName,response,setResponse
}=userStateStore()
const[msg,setMsg]=useState<string>('')
const[isMember,setIsMember]=useState<boolean>(false)
const[isModerator,setIsModerator]=useState<boolean>(false)
const newUserName= useRef('benthem')



const join=()=>{
const socket= new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:"JOIN",channelName,userName,isMember,isModerator}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const  parsedMsg=JSON.parse(event.data)
if(parsedMsg.type==='JOIN'){
setResponse(parsedMsg.msg)
}else if(parsedMsg.type==='TYPE'){
setResponse(parsedMsg.msg)
}else if(parsedMsg.type==='MSG'){
setResponse(parsedMsg.msg)
}else if(parsedMsg.type==='MODE'){
setResponse(parsedMsg.msg)
}
}



}


const sendType=()=>{
if(!ws) return 
if(ws&& ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"TYPE",channelName,userName}))
}
}

const handleInputChange=(e:ChangeEvent<HTMLInputElement>)=>{
e.preventDefault()
setMsg(e.target.value)
sendType()
}

const sendMsg=()=>{
if(!ws) return 
if(ws&& ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"SENDMSG",channelName,userName,isMember,isModerator,msg}))
}
}

const sendMode=()=>{
if(!ws) return 
if(ws&& ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"MODE",channelName,userName,isMember,isModerator,msg,newUserName:newUserName.current}))
}
}



return (<div>

<input
type="text"
placeholder="enter channel name  "
value={channelName}
onChange={(e)=>setChannelName(e.target.value)}
/>

<input
type="text"
placeholder="enter your userName "
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<button onClick={join}>join ws </button>
<button onClick={()=>setIsMember(true)}>{isMember?'you are member':'not member'}</button>
<button onClick={()=>setIsModerator(true)} >{isModerator?'you are moderator':'not moderator'}</button>
<p>{isConnected?'connecetd':'disconnected '}</p>

<input
type="text"
placeholder="enter  your msg "
value={msg}
onChange={handleInputChange}
/>
<button onClick={sendMsg}>send msg</button>

<p>resposne:{response}</p>

<button onClick={sendMode}>change moderator</button>






</div>)
}