'use client'
import { useState } from "react";
import axios from "axios";
type rees={
serviceAdmin:string, 
serviceName:string
}

export default function UserTwo() {
const[serviceAdmin,setServiceAdmin]=useState<string>('') 
const[serviceName,setServiceName]=useState<string>('')
const[status,setStatus]=useState<string>('') 
const[all,setAll]=useState<rees[]>([]) 


const  sendBackend=async()=>{
try{
const response=await axios.post('/api/sendMsgs',{serviceAdmin,serviceName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setServiceAdmin('')
setServiceName('')
}
}catch{
setStatus('err while backend ')
}
}
const getSer=async()=>{
try{
const res=await axios.get('/api/getProviders')
if(res.status===201){
setAll(res.data)
}
}catch{
setStatus('get ser has issue')
}
}




return (<div>

<input
type="text"
placeholder='enter serviceAdmin '
value={serviceAdmin}
onChange={(e)=>setServiceAdmin(e.target.value)}
/>


<input
type="text"
placeholder='enter serviceName '
value={serviceName}
onChange={(e)=>setServiceName(e.target.value)}
/>


<button onClick={sendBackend}>sendBackend</button>
<button onClick={getSer}>||get data||</button>

<div>{
all.map((element,index)=>{
return <div key={index}>
<p>{element.serviceAdmin}</p>
<p>{element.serviceName}</p>
</div>
})    
}</div>



<p>warning:{status}</p>

</div>)
}