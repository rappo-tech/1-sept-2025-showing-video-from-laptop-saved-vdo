'use client'
import { ChangeEvent, useEffect, useRef, useState } from "react";

export  default  function Vdo2 () {
const vdo=useRef<HTMLVideoElement|null>(null)
const inputFile=useRef<HTMLInputElement|null>(null)
const[vdoUrl,setVdoUrl]=useState<string|null>(null)
const[progress,setProgress]=useState(0)
const[totalDuration,setTotalDuration]=useState(0)
const[isPlaying,setIsPlaying]=useState<boolean>(false)


//empty any vdoUrl if old one are still present
useEffect(()=>{
return  ()=>{
if(vdoUrl){
URL.revokeObjectURL(vdoUrl)
}
 }
},[vdoUrl])
//input the file and bring the url from that fileName
//put that url into  vdoUrl and  vdo.curent.src=vdourl
const handleInputChange=(e:ChangeEvent<HTMLInputElement>)=>{
const fileName=e.target.files?.[0];
if(fileName && vdo.current){
const  url= URL.createObjectURL(fileName)
setVdoUrl(url)
vdo.current.src=url
vdo.current.play()
setIsPlaying(true)
}



}
const pickFile=()=>{
inputFile.current?.click()
}
//assign vdo.current.currentTime=progress,vdo.durtion=totaldurtaion 
const handleTime=()=> {
if(vdo.current){
setProgress(vdo.current.currentTime)
setTotalDuration(vdo.current.duration)
}
}
//drag the basiaclly put the vdo.current.currentTime=userInput
const drag=(e:ChangeEvent<HTMLInputElement>)=>{
if(vdo.current){
vdo.current.currentTime=Number(e.target.value)
setProgress(Number(e.target.value))
}
}

//vdo.currnet.play()   and vdo.currnet.pause()
const play=()=>{
if(!vdo.current) return 
if(isPlaying){
vdo.current.pause()
}else{
vdo.current.play()
}
setIsPlaying(!isPlaying)
}

return (<div>

<input
ref={inputFile}
type="file"
accept="video/*"
onChange={handleInputChange}
/>
<button onClick={pickFile} className="bg-teal-500">choose file </button>


<div>
<video
ref={vdo}
className="w-48 h-36 rounded-2xl border-4 "
onTimeUpdate={handleTime}
onLoadedMetadata={()=> {
if(vdo.current){
setTotalDuration(vdo.current.duration)
}
}}
/>

<input  
type="range"
min={0}
max={totalDuration||100}
value={progress}
onChange={drag}
></input>
<div>
{Math.floor(progress)}/{Math.floor(totalDuration)} seconds 
</div>
</div>

<button className="bg-yellow-400" onClick={play} >play</button>

</div>)
}