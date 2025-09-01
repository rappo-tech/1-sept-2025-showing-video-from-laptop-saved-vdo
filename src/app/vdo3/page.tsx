'use client'

import {  ChangeEvent, useEffect, useRef, useState } from "react"

export default function Vdo3() {
//input for fileName
const inputVdoFile=useRef<HTMLInputElement|null>(null)
//vdo Url 
const [vdoUrl,setVdoUrl]=useState<string>('')
//actual vdo
const actualVdo=useRef<HTMLVideoElement|null>(null)
//vdo total durtion 
const[vdoDuration,setVdoDuration]=useState<number>(0)
//vdo current time:vdo
const[progress,setProgress]=useState<number>(0)
//isVdoRunning or not ? 
const[isVdoPLaying,setIsVdoPLaying]=useState<boolean>(false)



//if any vdoUrl fcking kill that url
useEffect(()=>{
return ()=>{
if(vdoUrl){
URL.revokeObjectURL(vdoUrl)
}
}
},[vdoUrl])
//input the fileName,convert filename to url,url into vdo 
const handleinputfile=(e:ChangeEvent<HTMLInputElement>)=>{
const fileName=e.target.files?.[0]
if(fileName && actualVdo.current){
const url=URL.createObjectURL(fileName)
setVdoUrl(url)
actualVdo.current.src=url
actualVdo.current.play()
setIsVdoPLaying(true)
}
}

const selcteFile=()=>{
inputVdoFile.current?.click()
}


//setactual time and durtaiion 
const handleTime=()=>{
if(actualVdo.current){
setVdoDuration(actualVdo.current.duration)
setProgress(actualVdo.current.currentTime)
}
}
//drag
const drag=(e:ChangeEvent<HTMLInputElement>)=>{
if(actualVdo.current){
actualVdo.current.currentTime=Number(e.target.value)
setProgress(Number(e.target.value))
}
}
//playNpause
const pause=()=>{
if(!actualVdo.current)return 
if(isVdoPLaying){
actualVdo.current.pause()
}else {
actualVdo.current.play()
}
setIsVdoPLaying(!isVdoPLaying)
}

return (<div>

<input
type="file"
ref={inputVdoFile}
onChange={handleinputfile}
/>
<button onClick={selcteFile}>select file </button>


<div>
<video
className="w-48 h-36 rounded-2xl border-4"
ref={actualVdo}
onTimeUpdate={handleTime}
autoPlay
muted
playsInline
></video>

<input
type="range"
min={0}
max={100|vdoDuration}
value={progress}
onChange={drag}
/>
<div>
{Math.floor(progress)}/{Math.floor(vdoDuration)} second
</div>

</div>

<button onClick={pause} className="bg-green-400">play </button>



</div>)
}
//1-sept-2025-showing-video-from-laptop-saved-vdo