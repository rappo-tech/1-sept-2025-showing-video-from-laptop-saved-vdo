import {create} from 'zustand'
type userStateType={
arr:string[], 
setArr:(arr:string[])=>void, 
trainName:string,
setTrainName:(trainName:string)=>void, 
ws:null|WebSocket, 
setWs:(ws:WebSocket|null)=>void, 
isConnected:boolean, 
setIsConnected:(isConnected:boolean)=>void
}
export const userStateStore=create<userStateType>((set)=>({
arr:[], 
setArr:(arr:string[])=>set({arr}), 
trainName:'',
setTrainName:(trainName:string)=>set({trainName}), 
ws:null, 
setWs:(ws:WebSocket|null)=>set({ws}), 
isConnected:false, 
setIsConnected:(isConnected:boolean)=>set({isConnected})
}))