'use client'
import {  useState } from "react"
import { userStateStore } from "../../../useSocketStore"
export default  function UserOne() {
const {address,setAddress,ws,setWs,isConnected,setIsConnected, 
userName,setUserName,setStatus,status
}=userStateStore()
const[isDriver,setIsDriver]=useState<boolean>(false)
const[isRider,setIsRider]=useState<boolean>(false)
const[rider,setRider]=useState<string>('')

//join ws
const joinws=()=>{
const socket=new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:"JOIN",address,userName,isDriver,isRider}))
setWs(socket)
setIsConnected(true)
}

socket.onmessage=(event)=>{
const parseddata=JSON.parse(event.data)
if(parseddata.type==="JOIN"){
setStatus(parseddata.msg)
}else if(parseddata.type==='RIDERBOOK'){
setStatus(parseddata.msg)
setRider(parseddata.userName)
}else if(parseddata.type==='DRIVERCONFIRM'){
setStatus(parseddata.msg)
}else if(parseddata.type==='AWAY200'){
setStatus(parseddata.msg)
}else if(parseddata.type==='AWAY100'){
setStatus(parseddata.msg)
}else if(parseddata.type==='ARRIVED'){
setStatus(parseddata.msg)
}



}

socket.onclose=()=>{
setIsConnected(false)
setWs(null)
}

}

//rider-Ask-for-Driver-booking
const  riderAsk=()=>{
if(!ws)return 
if(ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:"RIDERBOOK",userName,isRider:true,address}))
}
}


//driver-confirm-for-rider-booking
const driverConfirm=()=>{
if(!ws)return 
if(ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:'DRIVERCONFIRM',userName:rider, driverName:userName,isDriver:true,address}))
}
}


//away 200
const away200=()=>{
if(!ws)return 
if(ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:'AWAY200',userName:rider, driverName:userName,isDriver:true,address}))
}
}




//away 100
const away100=()=>{
if(!ws)return 
if(ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:'AWAY100',userName:rider, driverName:userName,isDriver:true,address}))
}
}


//arrived
const arrived=()=>{
if(!ws)return 
if(ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:'ARRIVED',userName:rider, driverName:userName,isDriver:true,address}))
}
}






return (<div>


<input
type="text"
placeholder="eneter address "
value={address}
onChange={(e)=>setAddress(e.target.value)} 
/>

<input
type="text"
placeholder="eneter userName "
value={userName}
onChange={(e)=>setUserName(e.target.value)} 
/>

<button  className="bg-green-400"    onClick={joinws}>join ws </button>

<p className="bg-violet-600">{isConnected?'connected':"disconnnected"}</p>

<button className="bg-pink-700" onClick={()=>setIsRider(true)}>{isRider?'rider-true':'rider-false'}</button>
<button className="bg-amber-700" onClick={()=>setIsDriver(true)}>{isDriver?"driver-true":"driver-false"}</button>

<div className="bg-amber-500">{isRider &&
<button onClick={riderAsk}>book ride </button>    
    }</div>

<div className="bg-green-300">{isDriver &&
<div>
<button className="bg-red-500" onClick={driverConfirm}>confirm driver </button>   
<button  className="bg-yellow-600"   onClick={away200}>||away 200 </button>   
<button  className="bg-green-600" onClick={away100}>away 100</button>   
<button className="bg-teal-400" onClick={arrived}>arrived </button>   
</div>



    }</div>



<p>warning:{status}</p>
<p>rider:{rider}</p>


</div>)
}