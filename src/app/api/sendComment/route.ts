import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
export async function POST(req:NextRequest) {
    try{
const body=await  req.json()
if(!body){
return NextResponse.json('cant verify body ',{status:404})
}
const {postName,comment,userName}=body
const findPOst=await prisma.allPosts.findFirst({
where:{postName}
})
if(!findPOst){
return NextResponse.json('cant find post ',{status:403})
}
await prisma.allComments.create({
data:{comment,userName,postId:findPOst.id}
})
const res=await fetch("http://localhost:8080/broadcast",{
method:'POST',
headers:{"Content-type":"application/json"},
body:JSON.stringify({postName,userName,comment})
})
if(!res.ok){
return NextResponse.json('websocket server has some issue ',{status:404})
}
return NextResponse.json('commented  sucessfully created ',{status:201})
    }catch{
return NextResponse.json('try catch error ',{status:500})
    }
}