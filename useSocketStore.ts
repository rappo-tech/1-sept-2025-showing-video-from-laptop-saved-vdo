import {create} from 'zustand'

type storeType={
ws:null|WebSocket, 
setWs:(ws:WebSocket|null)=>void, 
isConnected:boolean,
setIsConnected:(isConnected:boolean)=>void, 
response:string, 
setResponse:(response:string)=>void,
money:number, 
setMoney:(money:number)=>void
userName:string, 
setUserName:(userName:string)=>void, 
status:string,
setStatus:(status:string)=>void, 
driverName:string, 
setDriverName:(driverName:string)=>void,
address:string,
setAddress:(address:string)=>void
}

export const userStateStore=create<storeType>((set)=>({
ws:null, 
setWs:(ws:WebSocket|null)=>set({ws}), 
isConnected:false,
setIsConnected:(isConnected:boolean)=>set({isConnected}), 
response:'', 
setResponse:(response:string)=>set({response}), 
money:0,
setMoney:(money:number|0)=>set({money}),
userName:'', 
setUserName:(userName:string)=>set({userName}), 
status:'',
setStatus:(status:string)=>set({status}), 
driverName:"", 
setDriverName:(driverName:string)=>set({driverName}), 
address:'', 
setAddress:(address:string)=>set({address})
}))