'use client'
import { adminStateStore } from "../../../useSocketStore"
import Link from "next/link"
export default function LoginAdmin() {
const {allHotel,setAllHotel,ws,setWs,isConnected,setIsConnected,
setMsg,msg,hotelId,setHotelId
}=adminStateStore()


//join ws and get the updated array of allHotel 
const joinws=()=>{
const socket= new WebSocket('ws://localHost:8080/')
socket.onopen=()=>{
socket.send(JSON.stringify({hotelId}))
setWs(socket)
setIsConnected(true)
}

socket.onmessage=(event)=>{
const parsed=JSON.parse(event.data)
setAllHotel(parsed.all)
setMsg(parsed.msg)
}
socket.onclose=()=>{
setIsConnected(false)
setWs(null)
}
}

const sendMsg=()=>{
if(!ws) return 
}


return (<div>

<input
type="text"
placeholder="enter==> 'hotelId'  "
value={hotelId}
onChange={(e)=>setHotelId(e.target.value)}
/>
<button onClick={joinws}>join wss </button>
<p>{isConnected?'connected':"disconecetd"}</p>





<p>msg:{msg}</p>

<div>{
allHotel.map((elemnt,index)=>{
return <div key={index}>
<p>{elemnt.hotelName}</p>
<p>{elemnt.roomsLeft}</p>
<div>{
elemnt.bookedUser.map((elemnt2,index2)=>{
return <div key={index2}>
<p>{elemnt2.roomBooked}</p>
<p>{elemnt2.userName}</p>
</div>
})
    }</div>
</div>
})
    }</div>

<button onClick={sendMsg}>xxx</button>

<Link href={'/loginUser'}>
<button className="bg-pink-900 hover:bg-amber-50">start stream </button>
</Link>

</div>)
}