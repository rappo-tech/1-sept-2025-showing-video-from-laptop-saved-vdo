'use client'
import { useRef, useState } from "react";

export default function Cams2() {
const vdoHolder=useRef<HTMLVideoElement|null>(null)
const vdoStreaming=useRef<MediaStream|null>(null)    
const[isStarted,setIsStarted]=useState<boolean>(false)

//start
const start=async()=>{
if(isStarted) return 
const getCamera=await navigator.mediaDevices.getUserMedia({video:true,audio:true})
vdoStreaming.current=getCamera

if(vdoHolder.current){
vdoHolder.current.srcObject=getCamera
}
setIsStarted(true)
}

//stop
const   stop=()=>{
if(vdoStreaming.current){
vdoStreaming.current.getTracks().forEach((track)=>track.stop())
}
vdoStreaming.current=null
setIsStarted(false)
}

return (<div>

<video
ref={vdoHolder}
autoPlay
muted
playsInline
className="w-48 h-36 rounded-3xl border-2"
>
</video>

<button onClick={start} className="bg-green-500"  >start </button>

<button onClick={stop} className="bg-red-600"> stop </button>



</div>)
}