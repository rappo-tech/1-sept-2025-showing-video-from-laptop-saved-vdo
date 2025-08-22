'use client'
import { useState } from "react"
import { userStateStore } from "../../../useSocketStore"

export default  function UserOne() {

const {setWs,isConnected,setIsConnected,
response,setResponse
}=userStateStore()

const[userName,setUserName]=useState('')
const[ticketSize,setTicketSize]=useState<number>(0)
const[allSeats,setAllSeats]=useState<string[]>([])


//join ws
const joinws=async()=>{
const socket=new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:'JOIN',userName,ticketSize}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedData=JSON.parse(event.data)
if(parsedData.type==='JOIN'){
setResponse(parsedData.msg)
setAllSeats(parsedData.seats)
}
}
socket.onclose=()=>{
setIsConnected(false)
setWs(null)
}
}

return(<div>

<input
type="text"
placeholder="enter your userName "
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>

<input
type='number'
placeholder="enter your ticket size"
value={ticketSize}
onChange={(e)=>setTicketSize(Number(e.target.value))}
/>

<button onClick={joinws}  >join ws </button>
<p>{isConnected?'connected':"disconnected"}</p>

<p>response:{response}</p>

<div>{
allSeats.map((element,index)=>{
return <div key={index}>
<p>{element}</p>
</div>
})
    }</div>




</div>)
}