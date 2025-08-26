//queue.add('sendMoney',{userName,money}),
import { NextRequest, NextResponse } from 'next/server';
import * as dotenv from 'dotenv';
import { Queue } from 'bullmq';
import Redis from 'ioredis';
dotenv.config(); // Explicitly load .env.local

export async function POST(req:NextRequest) {
try{
const body =await req.json()
const redis= new Redis(process.env.REDIS_URL!,{
 maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging
  enableOfflineQueue: false, // Avoid buffering

})
if(!body){
return NextResponse.json('cant find body',{status:404})
}
const{userName,money}= body 
const queue= new Queue('phonepe',{'connection':redis,
    defaultJobOptions:{
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true, // Remove job after success
    removeOnFail: true, // Remove job after failing
}})
queue.add('phonepe',{userName,money})
return NextResponse.json('done from next js  backend',{status:201})
}catch{
return NextResponse.json('try catch err',{status:500})
}
}


