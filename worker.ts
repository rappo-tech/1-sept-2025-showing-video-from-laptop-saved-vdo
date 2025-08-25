import prisma from "./lib/prisma";
import {Worker} from 'bullmq'
import Redis from 'ioredis'
import * as dotenv from 'dotenv'
dotenv.config()


const redis= new Redis(process.env.REDIS_URL!,
    {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging on connection issues
  enableOfflineQueue: false, // Avoid buffering commands when offline
})

const worker= new Worker ('odoo',async(job)=>{
if(job.name==='OFFICE'){
const {officeName} =job.data
await prisma.allOffice.create({
data:{officeName}
})
}else if(job.name==='USER'){
const {officeName,userName}=job.data
const findOffice=await prisma.allOffice.findFirst({
where:{officeName}
})
if(!findOffice){
return console.log('cant find office')
}
await prisma.allEmployee.create({
data:{officeId:findOffice.id,employeeName:userName}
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
