'use client'
import { FormEvent } from "react";
import { useWSocket } from "../../../useSocketStore";
import Link from "next/link";
export default function  Join() {
const{setWs,isConnected,setIsConnected,id,setId,setWsResponse}=useWSocket()


//join 
const  join=(e:FormEvent<HTMLFormElement>)=>{
e.preventDefault()
const  socket= new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
setWs(socket)
socket.send(JSON.stringify({action:"join",id}))
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedMsg=JSON.parse(event.data)
setWsResponse(parsedMsg.capital)
}
socket.onclose=()=>{
setIsConnected(false)
setWs(null)
}
}

return (<div>

<form onSubmit={join}>
<input
type="text"
placeholder="enetr id"
value={id}
onChange={(e)=>setId(e.target.value)}
/>
<button type="submit">join </button>
</form>

<p>{isConnected?"connected":"disconnected"}</p>

<Link href={'/sendMsg'}>
<button className="bg-green-500">send msg </button>
</Link>



</div>)
}