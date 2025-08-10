'use client'
import { useSocketStore } from "../../../useSocketStore"
export default function Join() {
const {wsResponse,setWsResponse,setStreamId,streamId,setWs, 
ws,isConnected,setIsConnected
}=useSocketStore()    

//join ws
const joinws=()=>{
const socket=new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:"join",streamId}))
setWs(socket)
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedData=JSON.parse(event.data)
setWsResponse(parsedData.totalUsers) 
}
socket.close=()=>{
setIsConnected(false)
setWs(null)
}
}
//send msg 
const disconnect=()=>{
if(!ws) return 
if(ws.readyState===WebSocket.OPEN){
ws.send(JSON.stringify({action:'delete',streamId}))
setIsConnected(false)
setWs(null)
}
}
return (<div>

<input
type="text"
placeholder="enter streaId... "
value={streamId}
onChange={(e)=>setStreamId(e.target.value)}
/>
<button onClick={joinws}> join ws </button>

<p>{isConnected?"connected":'disconnected'}</p>
<p>response:{wsResponse}</p>



<button onClick={disconnect}  className="bg-red-700">disconnect ws </button>



</div>)
}
