//sendMsg to nextApi(userName and money)
//join websocket 
'use client'
import { FormEvent } from "react"
import { userStateStore } from "../../../useSocketStore"
import axios from "axios"
export default function UserOne() {
const {userName,setUserName,money,setMoney,
setStatus,status, setWs,isConnected,setIsConnected,
response,setResponse
}=userStateStore()

// send backend req to fetch "/websocket"
const sendData=async()=>{
const res=await axios.post('/api/protected/sendMsgs',{userName,money},{
headers:{'Content-type':"application/json"},
})
if(res.status===201){ 
setMoney(0)
setStatus(res.data)
}else{
setStatus('error ')
}
}
const join=()=>{
const socket=new WebSocket('ws://localhost:8080/')

socket.onopen=()=>{
socket.send(JSON.stringify({action:'JOIN',userName,money}))
setWs(socket)
setIsConnected(true)
}

socket.onmessage=(event)=>{
const parsedData=JSON.parse(event.data)
if(parsedData.type==='JOIN'){
setResponse(parsedData.msg)
}else if(parsedData.type==='MSG'){
setResponse(parsedData.msg)
}
}


}

const handleSubmit=(e:FormEvent<HTMLFormElement>)=>{
e.preventDefault()
join()
sendData()
}


return (<div>

<form onSubmit={handleSubmit}>


<input
type="text"
placeholder="enter your userName"
value={userName}
onChange={(e)=>setUserName(e.target.value)} 
/>

<input
type='number'
placeholder="enter money "
value={money}
onChange={(e)=>setMoney(Number(e.target.value))} 
/>

<button type="submit">send data</button>
</form>
<p>{isConnected?'connecetd':"disconnected"}</p>

<p>status: {status}</p>
<p>warning :{response}</p>

</div>)
}