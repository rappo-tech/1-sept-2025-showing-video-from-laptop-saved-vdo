import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "../../../../lib/prisma";
import { uploadToCloudinary,validateFile,generateFileName } from "../../../../utils/cloudinaryUtilis";
import { authOptions } from "../../../../lib/authOptions";


export async function POST(req:NextRequest) {
console.log('backend req came')
    try{
const session=await getServerSession(authOptions)
if(!session){
return NextResponse.json('un auth ',{status:403})
}
const form=await req.formData()
console.log(`2..${form}`)
if(!form){
return NextResponse.json('cant  find form ',{status:403})
}
const file=form.get('file') as File
const dogName=form.get('dogName') as string
console.log( `3.${dogName}`)

//validate file
const isValid=validateFile(file)
if(!isValid){
return  NextResponse.json('not validate file ',{status:404})
}
console.log(`4 validon done `)
//generate fileName
const fileName=generateFileName(file.name)
//bring  buffer  from file
console.log(`5. fileName ${fileName}`)
const frontendBuffer=await file.arrayBuffer()
const buffer=Buffer.from(frontendBuffer)
//upload to cloudinary 
console.log(`6.buffer created uploading to cloudnary  `)
const cloudinary=await uploadToCloudinary(buffer,fileName)
//upload to prisma 
console.log('7.cloduinadry  done ')
console.log('8.prisma strating ')
await  prisma.allDogs.create({
data:{dogName:dogName,imgUrl:cloudinary?.url,publicId:cloudinary?.publicId}
})
console.log(`9.done `)
return NextResponse.json('ssucessfully crated  the img ',{status:201})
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