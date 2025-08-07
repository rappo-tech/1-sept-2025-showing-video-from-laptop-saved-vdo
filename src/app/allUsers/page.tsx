'use client'
import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import Image from "next/image"

interface allType{
dogName:string, 
imgUrl:string, 
publicId:string
}


export default function GetDogs() {
const[all,setAll]=useState<allType[]>([])
const[status,setStatus]=useState<string>('')

const getImg=useCallback(async()=>{
try{
const  response=await axios.get('/api/getDogs',{withCredentials:true})
if(response.status===201){
setAll(response.data)
}
}catch{
setStatus('cant get img')
}
},[])

useEffect(()=>{
getImg()
},[getImg])

return (<div>

<div>{
all.map((element,index)=>{
return <div key={index}>
<Image
src={element.imgUrl}
alt="hii there"
height={300}
width={300}
className='border rounded'
></Image>
<p>publicId:{element.publicId}</p>
<p>dogName:{element.dogName}</p>
</div>
})
    }</div>

<p>warning :{status}</p>


</div>)
}