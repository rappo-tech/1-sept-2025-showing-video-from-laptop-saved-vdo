import prisma from "./lib/prisma";
import Redis from "ioredis";
import { Worker } from "bullmq";
import * as dotenv from 'dotenv'
dotenv.config()

const redis= new Redis(process.env.REDIS_URL!, 
    {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging on connection issues
  enableOfflineQueue: true,
}
)
const worker= new Worker('uber',async(job)=>{
if(job.name==='driverSave'){
const {userName}= await job.data
await prisma.allDriver.create({
data:{driverName:userName}
})
}else if(job.name==='riderSave'){
const {userName}=await job.data
await prisma.allUsers.create({
data:{userName}
})
}else if(job.name==='driverArrival'){
const{driverName,userName,address}=await job.data
const findDriver=await prisma.allDriver.findFirst({
where:{driverName}
})
if(!findDriver){
return console.log('cant find driver  ')
}
const findUser=await prisma.allUsers.findFirst({
where:{userName}
})
if(!findUser){
return console.log('cant find user ')
}
await prisma.userHistory.create({
data:{userId:findUser.id,driverName,address,userName}
})
await prisma.driverHistory.create({
data:{driverId:findDriver.id,userName,driverName,address}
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
//28August2025-websocket-bullMqueue-fullstack-uber