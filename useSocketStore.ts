import {create} from 'zustand'
//type 
type typeInsideTheStore={
ws:WebSocket|null,
setWs:(value:WebSocket|null)=>void, 
isConnected:boolean, 
setIsConnected:(value:boolean)=>void, 
wsResponse:string, 
setWsResponse:(value:string)=>void,
loginUser:string, 
setLoginUser:(value:string)=>void, 
id:string,
setId:(value:string)=>void, 
msg:string, 
setMsg:(value:string)=>void
}

//and what they  do 
export const useWSocket=create<typeInsideTheStore>((set)=>({
ws:null,
setWs:(value:WebSocket|null)=>set({ws:value}), 
isConnected:false, 
setIsConnected:(value:boolean)=>set({isConnected:value}), 
wsResponse:'', 
setWsResponse:(value:string)=>set({wsResponse:value}),
loginUser:"", 
setLoginUser:(value:string)=>set({loginUser:value}),
id:"", 
setId:(value:string)=>set({id:value}), 
msg:"", 
setMsg:(value:string)=>set({msg:value})
}))