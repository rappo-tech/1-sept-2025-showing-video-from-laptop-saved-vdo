import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";
export async function GET() {
    try{
const all=await prisma.allUsers.findMany()
if(all.length===0){
return 
}
return NextResponse.json(all,{status:201})
    }catch{
return NextResponse.json('try catch error ',{status:500})
    }
}