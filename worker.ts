import Redis from 'ioredis'
import { Worker } from 'bullmq'
import prisma from './lib/prisma'
import  * as dotenv from 'dotenv'
dotenv.config()


const redis=new Redis(process.env.REDIS_URL!,
    {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging on connection issues
  enableOfflineQueue: false, // Avoid buffering commands when offline
}
)

const worker=new Worker('bms',async(job)=>{
const {userName,ticketSize}=job.data
const random=Number(Math.random()+13)
await prisma.allBookedTickets.create({
data:{userName,ticketSize,ticketId:Number(random)}
})
return {userName,ticketSize,ticketId:random}
},
{connection:redis, 
concurrency:2, // Reduce concurrency to lower resource usage
    limiter: { max: 1, duration: 5000 }, // Poll every 5s to reduce commands
    removeOnComplete: { count: 100 }, // Keep last 100 completed jobs
    removeOnFail: { count: 100 }, // Keep last 100 failed jobs

}
)
// Event listeners for debugging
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
//23August2025-f-websocketServer-RedisBullMqueue-bookMyshow
