import prisma from "../../../../lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req:NextRequest) {
try{
const body=await req.json()
if(!body){
return NextResponse.json('cant find body ',{status:404})
}
const {senderName,reciverName,msg}=body
//prisma logic
const  findsender=await prisma.allUsers.findFirst({
where:{userName:senderName}
})

const findReciver=await prisma.allUsers.findFirst({
where:{userName:reciverName}
})
if(!findsender || !findReciver){
return NextResponse.json('cant  find sender ',{status:404})
}
await prisma.userInbox.create({
data:{userId:findReciver.id,senderName:findsender.userName,msg}
})
await prisma.userSentbox.create({
data:{userId:findsender.id,reciverName:findReciver.userName,msg}
})
const res=await fetch("http://localhost:8080/broadcast",{
method:"POST", 
headers:{'Content-type':"application/json"}, 
body:JSON.stringify({reciverName,msg})
})
if(!res.ok){
return NextResponse.json('some issue  with websocket server ',{status:404})
}
return  NextResponse.json('suceesfully created this shit ',{status:201})
}catch{
return NextResponse.json('try catch  err ',{status:500})
}    
}