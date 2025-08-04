'use client'

import { FormEvent, useCallback, useState } from "react"
import axios from "axios"
import { NextResponse } from "next/server"
import Link from "next/link"

export default function CreateImg() {
const[dogName,setDogName]=useState<string>('')
const[file,setFile]=useState<File|null>(null)
const[status,setStatus]=useState<string>('')

//createImgaddog 
const createImg=useCallback(async(e:FormEvent<HTMLFormElement>)=>{
e.preventDefault()
if(!dogName || !file){
return NextResponse.json('empty dogname and file ')
}

const form= new FormData()
form.append('dogName',dogName)
form.append('file',file)
try{
const  response=await axios.post('/api/createDog',form,{headers:{'Content-Type':"multipart/form-data"},withCredentials:true})
if(response.status===201){
setStatus(response.data)
setDogName('')
}
}catch{
setStatus('err   while  creating img ')
}
},[dogName,file])

return (<div>


<form onSubmit={createImg}>



<input
type="text"
placeholder="enter  your dogname "
value={dogName}
onChange={(e)=>setDogName(e.target.value)}
className="bg-amber-500"
/>



<input
type="file"
placeholder="enter your file "
accept="image/*,video/*"
onChange={(e)=>setFile(e.target.files?.[0]||null)}
className="bg-blue-900"
/>
<button className="bg-red-600" type="submit" > create img </button>
</form>


<p className="bg-pink-400">status:{status}</p>

<Link href={'/getDogs'}>
<button className="bg-green-600">see imgs </button>
</Link>


</div>)
}