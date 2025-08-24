import jwt  from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";
export async function POST(req:NextRequest) {
try{
const body=await req.json()
if(!body){
return NextResponse.json('cant find body',{status:404})
}
const {userName}= body 

const token=jwt.sign(
{userName},process.env.JWT_SECRET!,{expiresIn:'1h'}
)
return NextResponse.json(token,{status:201})
}catch{
return NextResponse.json('try catch error ',{status:500})
}
}