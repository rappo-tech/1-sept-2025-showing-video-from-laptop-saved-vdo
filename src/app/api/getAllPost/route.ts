import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
export async function GET() {
    try{
const allPosts=await prisma.allPosts.findMany()
const allComments=await prisma.allComments.findMany()
const postsWCommnets=allPosts.map((singlePost)=>{
return {
...singlePost,allComments:allComments.filter((x)=>x.postId===singlePost.id)
}
})
return NextResponse.json(postsWCommnets,{status:201})
    }catch{
    return NextResponse.json('try catch error ',{status:500})
    }
}