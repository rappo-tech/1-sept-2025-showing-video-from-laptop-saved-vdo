import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
export async function POST(req:NextRequest) {
    try{
const body=await req.json()
if(!body){
return NextResponse.json('cant find body ',{status:404})
}
const {userName}=body 

const allWithChat=await prisma.allServiceProviders.findMany({
include:{chats:true}
})
const all=await prisma.allServiceProviders.findMany()
if(userName==='user'){
return NextResponse.json(all,{status:201})
}else {
return NextResponse.json(allWithChat,{status:201})
}

    }catch{
return NextResponse.json('try catch error ',{status:500})
    }
}