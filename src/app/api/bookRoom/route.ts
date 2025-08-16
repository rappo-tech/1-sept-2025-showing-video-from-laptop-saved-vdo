import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
export async function POST(req:NextRequest) {
    try{
console.log('1.backend req came ')
const body=await req.json()
if(!body){
return NextResponse.json('cant find body',{status:404})
}
const {userName,hotelName,quantity} = body as {userName:string,hotelName:string,quantity:number}
console.log(`2.${userName},hotel:${hotelName},quantity:${quantity}`)
const finHotel=await prisma.allHotels.findFirst({
where:{hotelName}
})
if(!finHotel){
console.log(`3.cant find hotel `)
return NextResponse.json('cant find hotel ',{status:404})
}
if(finHotel.roomsLeft>quantity){
finHotel.roomsLeft-=quantity
console.log(`4.susbstract roomeft in hotel `)
}else{
return NextResponse.json('outof stock ',{status:404})
}
await prisma.bookedUser.create({
data:{hotelId:finHotel.id,userName,roomBooked:quantity}
})
console.log(`5.prisma db created `)
const res=await fetch("http://localhost:8080/broadcast",{
method:"POST", 
headers:{'Content-type':'application/json'}, 
body:JSON.stringify({userName,hotelName,quantity,hotelId:'hotelId'})//==>wss(sendall hotel+bookedUser)==>admins.tsx
})
if(!res.ok){
console.log('6. websocket server has some isssue ')
return NextResponse.json('web socket server has some issue ',{status:404})
}    
return NextResponse.json('booking done ',{status:201})
    }catch{
return NextResponse.json('try catch err',{status:500})
    }
}