'use client'

import { useRef, useState } from "react"

export default function Cams2() {
const vdo=useRef<HTMLVideoElement|null>(null)
const vdoStream=useRef<MediaStream|null>(null)
const[isOn,setIsOn]=useState<boolean>(false)

//start vdo stream 
const startVdo=async()=>{
if(isOn) return
const getCamera=await navigator.mediaDevices.getUserMedia({video:true,audio:true})
vdoStream.current=getCamera

if(vdo.current){
vdo.current.srcObject=getCamera
await vdo.current.play()
}
setIsOn(true)
}

//stop vdo 
const stopVdo=async()=>{
if(vdoStream.current){
vdoStream.current.getTracks().forEach((track)=>track.stop())
}
vdoStream.current=null
setIsOn(false)
}


return (<div>

<video
ref={vdo}
className='border rounded-3xl w-48 h-36'
autoPlay
muted
playsInline
/>

<button className="bg-green-600" onClick={startVdo}>strat </button>


<button className="bg-red-600" onClick={stopVdo}>stop  </button>
<p>{isOn?'ON':"OFF"}</p>


</div>)
}
