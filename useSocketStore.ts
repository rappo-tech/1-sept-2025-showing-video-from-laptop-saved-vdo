import {create} from 'zustand'
type userStore={
allUser:string[], 
setAllUser:(allUser:string[])=>void
ws:null|WebSocket, 
setWs:(ws:WebSocket|null)=>void, 
userName:string, 
setUserName:(userName:string)=>void, 
isConnected:boolean, 
setIsConnected:(isConnected:boolean)=>void
sender:string, 
setSender:(sender:string)=>void, 
reciver:string, 
setReciver:(reciver:string)=>void, 
}

export const userStateStore=create<userStore>((set)=>({
allUser:[], 
setAllUser:(allUser:string[])=>set({allUser}),
ws:null, 
setWs:(ws:WebSocket|null)=>set({ws}), 
userName:'', 
setUserName:(userName:string)=>set({userName}), 
isConnected:false, 
setIsConnected:(isConnected:boolean)=>set({isConnected}), 
sender:'', 
setSender:(sender:string)=>set({sender}), 
reciver:'', 
setReciver:(reciver:string)=>set({reciver})
}))