import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function POST(req:NextRequest) {
try{
const body=await req.json()
if(!body){
return NextResponse.json('cant find the body ',{status:404})
}
const {userName}=body
await prisma.allUsers.create({
data:{userName}
})
return NextResponse.json('useerName created sucessfully ',{status:201})
}catch{
return NextResponse.json('try catch err ',{status:500})
}
}