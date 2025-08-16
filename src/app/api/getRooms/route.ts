import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
export async function POST(req:NextRequest) {
    try{
const body=await req.json()
if(!body){
return NextResponse.json('no body found ',{status:404})
}
const {userName}=body as {userName:string}
const allHotel=await prisma.allHotels.findMany()
const allBookedUser=await prisma.bookedUser.findMany()

const adminResposne= allHotel.map((singleHotel)=>{
const theirbookdUser=allBookedUser.filter(x=>x.hotelId===singleHotel.id)
return {
...singleHotel,bookedUser:theirbookdUser
}
})
return NextResponse.json(

userName==='user'
?allHotel
:userName==='admin'
?adminResposne
:[]
,{status:201}

)
    }catch{
return NextResponse.json('try catch error ',{status:500})
    }
}