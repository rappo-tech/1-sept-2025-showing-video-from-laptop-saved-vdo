'use client'
import {  useState } from "react";
import { userStateStore } from "../../../useSocketStore";
import axios from "axios";
type all={
adminName:string, 
productName:string
}

export default function UserOne() {
const { setWs,isConnected,setIsConnected,
response,setResponse }=userStateStore() 
const[left,setLeft]=useState<string>('') 
const [all,setAll]=useState<all[]>([])
const[status,setStatus]=useState<string>('')
const[adminName,setAdminName]=useState<string>('')
const[userName,setUserName]=useState<string>('')


//join
const join=()=>{
const socket= new WebSocket('ws://localhost:8080/')
socket.onopen=()=>{
socket.send(JSON.stringify({action:"JOIN",adminName,userName}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedData=JSON.parse(event.data) as {msg:string,type:string}
if(parsedData.type==='JOIN'){
setLeft(parsedData.msg)
}else if(parsedData.type==='STATUS'){
setResponse(parsedData.msg)
}
}

}

//getAllproviders
const getall=async()=>{
try{
const  response=await axios.get('/api/getProviders')
if(response.status===201){
setAll(response.data)
}
}catch{
setStatus('err  while fetching data  ')
}
}




return (<div>

<input
type="text"
placeholder='enter userName... '
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<p>adminName:{adminName}</p>
<button  onClick={join}>join ws </button>
<p>{isConnected?"connected":"disconnected"}</p>

<p> how many items left???  :{left}</p>

<p>response:{response}</p>
<button  onClick={getall}> get all data </button>
<div>{
all.map((elemnt,index)=>{
return <div key={index}>
<button onClick={()=>setAdminName(elemnt.adminName)}>{elemnt.adminName}</button>
<p>{elemnt.productName}</p>
</div>
})  
    }</div>


<p>warning:{status}</p>


</div>)
}