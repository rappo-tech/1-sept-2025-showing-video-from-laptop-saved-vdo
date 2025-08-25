import {create} from 'zustand'

type storeType={
ws:null|WebSocket, 
setWs:(ws:WebSocket|null)=>void, 
isConnected:boolean,
setIsConnected:(isConnected:boolean)=>void, 
response:string, 
setResponse:(response:string)=>void,
userName:string,
setUserName:(userName:string)=>void, 
officeName:string, 
setOfficeName:(officeId:string)=>void, 
all:string[], 
setAll:(all:string[])=>void
}

export const userStateStore=create<storeType>((set)=>({
ws:null, 
setWs:(ws:WebSocket|null)=>set({ws}), 
isConnected:false,
setIsConnected:(isConnected:boolean)=>set({isConnected}), 
response:'', 
setResponse:(response:string)=>set({response}), 
userName:"",
setUserName:(userName:string)=>set({userName}), 
officeName:'', 
setOfficeName:(officeName:string)=>set({officeName}), 
all:[], 
setAll:(all:string[])=>set({all})
}))