import Redis from "ioredis";
import { Worker } from "bullmq";
import * as dotenv from "dotenv"
dotenv.config()
import prisma from "./lib/prisma";
const redis= new Redis(process.env.REDIS_URL!, 
     {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging on connection issues
  enableOfflineQueue: false, // Avoid buffering commands when offline
}
)
const worker=new Worker('blinkit',async(job)=>{
const {userName,adminName}=await job.data
const findAdmin=await prisma.allAdmins.findFirst({
where:{adminName}
})
if(!findAdmin){
return console.log('cant find admin')
}
const findUser=await  prisma.allUsers.findFirst({
where:{userName}
})
if(!findUser){
return console.log('cant find user')
}
await prisma.userHistory.create({
data:{userId:findUser.id,adminName,productName:''}
})
console.log('put admin in  user history ')
await prisma.adminHistory.create({
data:{adminId:findAdmin.id,userName}
})
console.log('put user in admin histroy')
},{
connection:redis, 
concurrency: 2, // Reduce concurrency to lower resource usage
    limiter: { max: 1, duration: 5000 }, // Poll every 5s to reduce commands
    removeOnComplete: { count: 100 }, // Keep last 100 completed jobs
    removeOnFail: { count: 100 }, // Keep last 100 failed jobs
})

// Event listeners for debugging
worker.on('completed', (job) => console.log(`Job ${job.id} completed`));
worker.on('failed',(job)=>console.log(`${job} has failed  `))
worker.on('error', (err) => console.error('Worker error:', err));

// Graceful shutdown
async function shutdown() {
  console.log('Shutting down worker...');
  await worker.close();
  await redis.quit();
  await prisma.$disconnect();
  process.exit(0);
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

