import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
try{
const  body=await req.json()
if(!body){
return NextResponse.json('cant find body ',{status:404})
}
const {senderId,reciverId,msg}=body
const res=await fetch("http://localhost:8080/broadcast",{
method:'POST', 
headers:{'Content-type':"application/json"},
body:JSON.stringify({senderId,reciverId,msg})
})
if(!res.ok){
return NextResponse.json('websocket has some issue with it ',{status:404})
}
return NextResponse.json('created msg sucesssfully ',{status:201})
}catch{
return NextResponse.json('try catch err ',{status:500})
}
}

















/*
export async function POST(req:NextRequest) {   
console.log('1.backend ') 
    try{
const session=await getServerSession(authOptions)
if(!session){
return NextResponse.json('un auth ',{status:403})
}
console.log('2.')
const  body=await req.formData()
if(!body){
return NextResponse.json('cant find body  ',{status:404})
}
console.log('3.')
const dogName=body.get('dogName')as string
const file=body.get('file') as File
console.log('4.start validating ')
//validate
const isValid= validateFile(file)
if(!isValid){
console.log('invalide file ')
return NextResponse.json('invalid file ',{status:404})
}
console.log('5.valid done')
//convert to binary  basically means buffer 
const frontendbytes=await file.arrayBuffer()
const buffer=Buffer.from(frontendbytes)
//genrate fileName
console.log ('6.buffer done ')
const fileName=  generateFileName(file.name)
//uploadToClodinary
console.log('7.upload to cloudinary ')
const result=await uploadToCloudinary(buffer,fileName)
//createInPrisma
await prisma.allDogs.create({
data:{dogName,imgUrl:result?.url,publicId:result?.publicId}
})
console.log(`9.dogName:${dogName},imgurl:${result.url},publicId:${result.publicId} `)
return NextResponse.json('sucessfully uploaded img ',{status:201})
    }catch{
    return NextResponse.json('try cathc error backend ',{status:500})
    }
}
*/