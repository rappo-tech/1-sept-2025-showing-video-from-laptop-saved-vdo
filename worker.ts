import prisma from "./lib/prisma";
import { Worker } from "bullmq";
import {Redis} from 'ioredis'
import * as dotenv from 'dotenv'
dotenv.config()

const redis= new Redis(process.env.REDIS_URL!,
    {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging on connection issues
  enableOfflineQueue: false, // Avoid buffering commands when offline
})
const worker= new Worker('discord',async(job)=>{
if(job.name==='CHANNEL'){
const{channelName}=job.data 
await prisma.allChannels.create({
data:{channelName}
})
}else if(job.name==='SENDMSG'){
const{channelName,userName,msg}=job.data
const  findChannel=await  prisma.allChannels.findFirst({
where:{channelName}
})
if(!findChannel){
return console.log('err while findding channel ')
}
await prisma.allMsg.create({
data:{channelId:findChannel.id,userName,msg}
})
}
},{connection:redis,
    concurrency:2, // Reduce concurrency to lower resource usage
    limiter: { max: 1, duration: 5000 }, // Poll every 5s to reduce commands
    removeOnComplete: { count: 100 }, // Keep last 100 completed jobs
    removeOnFail: { count: 100 }, // Keep last 100 failed jobs
 
})
worker.on('completed', (job) => console.log(`Job ${job.id} completed`));
worker.on('failed',(job)=>console.log(`${job} has failed  `))
worker.on('error', (err) => console.error('Worker error:', err));

// Graceful shutdown
async function shutdown() {
  console.log('Shutting down worker...');
  await worker.close();
  await redis.quit();
  process.exit(0);
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

