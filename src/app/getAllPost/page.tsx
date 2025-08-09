'use client'

import { useState } from "react"
import { useSocket } from "../../../useSocketStore"
import axios from "axios"

export  default function GetAllPost() {
const{postName,setPostName,ws,setWs,isConnected,setIsConnected,
comment,setComment,userName,setUserName, wsResponse,setWsResponse,
setStatus,status
}=useSocket()


type allCommentType={
comment:string, 
userName:string
}
type postArrType={
postName:string, 
allComments:allCommentType[]
}
const[postsArr,setPostsArr]=useState<postArrType[]>([])

//getPOsts
const getPosts=async()=>{
try{
const response=await axios.get('/api/getAllPost')
if(response.status===201){
setPostsArr(response.data)
}
}catch{
setStatus('try catch errr ')
}
}



//join  postId
const join=()=>{
if(ws) return 
const socket=new WebSocket('ws://localhost:8080/')
socket.onopen=()=>{
setWs(socket)
socket.send(JSON.stringify({action:"join",postName}))
setIsConnected(true)
}
socket.onmessage=(event)=>{
const parsedMsg=JSON.parse(event.data)
setPostsArr(parsedMsg.arr)
setWsResponse(parsedMsg.comms)
}
socket.onclose=()=> {
setIsConnected(false)
setWs(null)
}
}

//sendMsg  postId,userName,comment
const sendMsg=async()=>{
try{
if(!ws) return 
const response=await axios.post('/api/sendComment',{postName,comment,userName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data)
}
}catch{
setStatus('try catch err')
}
}
const disconnectws=()=> {
setWs(null)
setIsConnected(false)
}

return (<div>

<button onClick={getPosts}>getAllPost</button>    

<input
type="text"
placeholder="enter postName"
value={postName}
onChange={(e)=>setPostName(e.target.value)}
/>
<button onClick={join}> join ws </button>
<p>{isConnected?"connnected":"disconncetd"}</p>
<button onClick={disconnectws} className="bg-red-500">disconnnect ws </button>    
<input
type="text"
placeholder="enter userNamme"
value={userName}
onChange={(e)=>setUserName(e.target.value)}
/>
<input
type="text"
placeholder="enter comment"
value={comment}
onChange={(e)=>setComment(e.target.value)}
/>
<button onClick={sendMsg}> send </button>
<p>response:{wsResponse}</p>
<p>warning:{status}</p>

<div>{
postsArr.map((elemnt,index)=>{
return <div key={index}>
<button className="bg-yellow-700 hover:bg-amber-300" onClick={()=>setPostName(elemnt.postName)}>postName:{elemnt.postName}</button>
<div>{
elemnt.allComments.map((element2,index2)=>{
return <div key={index2}>
<p className="bg-green-600">user:{element2.userName}</p>
<p className="bg-green-700">comment:{element2.comment}</p>
</div>
})
}</div>
</div>
})
    }</div>


</div>)

}
//10August2025-fb-postsRealTime-Comment-f-b-websocketserver[rooms]-f