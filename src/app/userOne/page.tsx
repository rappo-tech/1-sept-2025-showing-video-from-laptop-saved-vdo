'use client'
import { useState } from "react"
import { userStateStore } from "../../../useSocketStore"
export default function UserOne() {

const {setWs,arr,setArr,isConnected,setIsConnected,
setTrainName,trainName
}=userStateStore()
const[seat,setSeat]=useState<string>('')


//joinws
const joinwss=()=>{
const socket= new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:"join",trainName,seat}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedEvent=JSON.parse(event.data)
setArr(parsedEvent.newArr)
}
socket.onclose=()=>{
setWs(null)
setIsConnected(false)
}


}
return (<div>

<input
type="text"
placeholder="enter train name "
value={trainName}
onChange={(e)=>setTrainName(e.target.value)}
/>

<input
type="text"
placeholder="enter seat... "
value={seat}
onChange={(e)=>setSeat(e.target.value)}
/>
<button onClick={joinwss}>join ws </button>
<p>{isConnected?'connected':'disconnected'}</p>


<div>{
arr.map((element,index)=>{
return <div key={index}>
<p className="bg-green-500">{element}</p>
</div>
})
    }</div>

</div>)
}