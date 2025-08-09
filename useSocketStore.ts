import {create} from 'zustand'

type websocketType={
ws:WebSocket|null,
setWs:(ws:WebSocket|null)=>void, 
isConnected:boolean, 
setIsConnected:(isConnected:boolean)=>void, 
postName:string, 
setPostName:(postId:string)=>void,
userName:string, 
setUserName:(userName:string)=>void, 
comment:string, 
setComment:(comment:string)=>void
wsResponse:string
setWsResponse:(wsResponse:string)=>void, 
status:string, 
setStatus:(value:string)=>void,
}
export const useSocket=create<websocketType>((set)=>({
ws:null,
setWs:(ws:WebSocket|null)=>set({ws}), 
isConnected:false, 
setIsConnected:(isConnected:boolean)=>set({isConnected}), 
postName:'', 
setPostName:(postName:string)=>set({postName}),
userName:'', 
setUserName:(userName:string)=>set({userName}), 
comment:"", 
setComment:(comment:string)=>set({comment}),
wsResponse:"",
setWsResponse:(wsResponse:string)=>set({wsResponse}), 
status:"",
setStatus:(value:string)=>set({status:value})
}))