import {create} from 'zustand'
type  streType={
streamId:string, 
setStreamId:(streamId:string)=>void, 
ws:WebSocket|null,
setWs:(ws:WebSocket|null)=>void, 
wsResponse:string,
setWsResponse:(wsResponse:string)=>void,
isConnected:boolean, 
setIsConnected:(isConnected:boolean)=>void, 
chat:string, 
setChat:(chat:string)=>void
}



export const useSocketStore=create<streType>((set)=>({
streamId:"", 
setStreamId:(streamId:string)=>set({streamId}), 
ws:null,
setWs:(ws:WebSocket|null)=>set({ws}), 
wsResponse:"",
setWsResponse:(wsResponse:string)=>set({wsResponse}),
isConnected:false, 
setIsConnected:(isConnected:boolean)=>set({isConnected}), 
chat:"", 
setChat:(chat:string)=>set({chat})
}))