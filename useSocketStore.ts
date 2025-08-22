import {create} from 'zustand'
type userStoreType={
orderId:string, 
setOrderId:(orderId:string)=>void,
ws:null|WebSocket, 
setWs:(ws:WebSocket|null)=>void, 
isConnected:boolean,
setIsConnected:(isConnected:boolean)=>void, 
response:string, 
setResponse:(response:string)=>void
}
export const  userStateStore=create<userStoreType>((set)=>({
orderId:"", 
setOrderId:(orderId:string)=>set({orderId}),
ws:null, 
setWs:(ws:WebSocket|null)=>set({ws}), 
isConnected:false,
setIsConnected:(isConnected:boolean)=>set({isConnected}), 
response:'', 
setResponse:(response:string)=>set({response})
}))