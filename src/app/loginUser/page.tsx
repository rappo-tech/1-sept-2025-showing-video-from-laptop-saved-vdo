'use client'
import { useState } from "react"
import { userStateStore } from "../../../useSocketStore"
import axios from "axios"
import Link from "next/link"

export default function LoginUser() {
const {allHotel,setAllHotel,userName,setUserName,quantity,setQuantity
}=userStateStore()
const[status,setStatus]=useState<string>('')
const[active,setActive]=useState<string>('')

//getAllHotel 
const getAllHotel=async()=>{
try{
const response=await axios.post('/api/getRooms',{userName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setAllHotel(response.data)
}
}catch{
setStatus('try catch err ')
}
}

//bookRoomInHotel
const  bookRooms=async()=>{
try{
const response=await axios.post('/api/bookRoom',{userName,hotelName:active,quantity},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data)
}
}catch{
setStatus('try catch errror ')
}
}

return (<div>

<input
type="text"
placeholder="enter just==> 'user'  "
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<button onClick={getAllHotel}>get all hotel  </button>




<div>{
allHotel.map((element,index)=>{
return <div key={index}>
<p>{element.hotelName}</p>
<button onClick={()=> setActive(element.hotelName)}>{element.roomsLeft}</button>
{active===element.hotelName &&
<div>
<input
type="number"
placeholder="enter your qunatity "
value={quantity}
onChange={(e)=>setQuantity(Number(e.target.value))}
/>
<button onClick={bookRooms}>book hotel </button>


</div>
}
</div>
})
    }</div>


<Link href={'/loginAdmin'}>
<button className="bg-green-600" >go to admin blog </button>
</Link>



<p>warning:{status}</p>



</div>)
}