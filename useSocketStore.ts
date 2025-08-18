import {create} from 'zustand'
export type stateStore={
providerAdmin:string, 
setProviderAdmin:(providerAdmin:string)=>void, 
ws:WebSocket|null, 
setWs:(ws:WebSocket|null)=>void, 
isConnected:boolean, 
setIsConnected:(isConnected:boolean)=>void, 
onlineProviders:string[], 
setOnelineProviders:(onlineProviders:string[])=>void, 
msgs:string[], 
setMsgs:(msgs:string[])=>void
}

export const userStateStore=create<stateStore>((set)=>({
providerAdmin:"", 
setProviderAdmin:(providerAdmin:string)=>set({providerAdmin}), 
ws:null, 
setWs:(ws:null|WebSocket)=>set({ws}), 
isConnected:false,
setIsConnected:(isConnected:boolean)=>set({isConnected}), 
onlineProviders:[], 
setOnelineProviders:(onlineProviders:string[])=>set({onlineProviders}), 
msgs:[], 
setMsgs:(msgs:string[])=>set({msgs})
}))