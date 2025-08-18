import { NextRequest, NextResponse } from "next/server";
export async function POST(req:NextRequest) {
    try{
const body=await req.json()
if(!body){
return NextResponse.json('cant  find body ')
}
const  {providerAdmin,msg}=body

const res=await fetch("http://localhost:8080/broadcast",{
method:"POST",
headers:{'Content-type':'application/json'},
body:JSON.stringify({providerAdmin,msg,action:'JOIN'})
})
if(!res.ok){
return NextResponse.json(`websocket problem `,{status:404})
}
return NextResponse.json('sedn msg sucess',{status:201})
    }catch{
return NextResponse.json('try catch error ',{status:500})
    }
}