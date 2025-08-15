
import {create} from 'zustand'
type insideStoreType={
groupId:string, 
setGroupId:(groupId:string)=>void, 
ws:null|WebSocket, 
setWs:(ws:WebSocket|null)=>void, 
wsResponse:string, 
setWsResponse:(wsResponse:string)=>void, 
msg:string,
setMsg:(msg:string)=>void, 
isConnected:boolean,
setIsconnected:(isConnected:boolean)=>void, 
status:string, 
setStatus:(status:string)=>void, 
userName:string, 
setUserName:(userName:string)=>void
}


export const stateStore=create<insideStoreType>((set)=>({
groupId:'', 
setGroupId:(groupId:string)=>set({groupId}), 
ws:null, 
setWs:(ws:WebSocket|null)=>set({ws}), 
wsResponse:'', 
setWsResponse:(wsResponse:string)=>set({wsResponse}), 
msg:"",
setMsg:(msg:string)=>set({msg}), 
isConnected:false,
setIsconnected:(isConnected:boolean)=>set({isConnected}), 
status:'', 
setStatus:(status:string)=>set({status}), 
userName:"", 
setUserName:(userName:string)=>set({userName})
}))