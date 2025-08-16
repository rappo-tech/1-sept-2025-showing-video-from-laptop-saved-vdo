import {create} from 'zustand'

interface hotel{
hotelName:string, 
roomsLeft:number
}
type userStateStoreType={
allHotel:hotel[], 
setAllHotel:(allHotel:hotel[])=>void,
userName:string, 
setUserName:(userName:string)=>void,
quantity:number, 
setQuantity:(quantity:number)=>void
}
export const userStateStore=create<userStateStoreType>((set)=>({
allHotel:[], 
setAllHotel:(allHotel:hotel[])=>set({allHotel}), 
userName:'',
setUserName:(userName:string)=>set({userName}), 
quantity:0, 
setQuantity:(quantity:number)=>set({quantity})
}))
///// ----------
interface adminArr{
hotelName:string, 
roomsLeft:number, 
bookedUser:BookedUserinterface[]
}
interface BookedUserinterface{
userName:string, 
roomBooked:number
}
type adminsStateStoretype={
allHotel:adminArr[]
setAllHotel:(allHotel:adminArr[])=>void, 
hotelId:string, 
setHotelId:(hotelId:string)=>void, 
ws:WebSocket|null, 
setWs:(ws:WebSocket|null)=>void, 
msg:string,
setMsg:(msg:string)=>void,
isConnected:boolean,
setIsConnected:(isConnected:boolean)=>void
}
export const adminStateStore=create<adminsStateStoretype>((set)=>({
allHotel:[],
setAllHotel:(allHotel:adminArr[])=>set({allHotel}), 
hotelId:'', 
setHotelId:(hotelId:string)=>set({hotelId}), 
ws:null, 
setWs:(ws:WebSocket|null)=>set({ws}), 
msg:'',
setMsg:(msg:string)=>set({msg}), 
isConnected:false, 
setIsConnected:(isConnected:boolean)=>set({isConnected})
}))

