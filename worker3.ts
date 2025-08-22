// queueWorker.ts
import * as dotenv from 'dotenv';
import { Worker } from 'bullmq';
import prisma from './lib/prisma';
import Redis from 'ioredis';
dotenv.config(); // Explicitly load .env.local


const redis = new Redis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging on connection issues
  enableOfflineQueue: false, // Avoid buffering commands when offline
});

const worker = new Worker(
  'blinkit',
  async (job) => {
    const { serviceName, serviceAdmin } = job.data;
    try {
      await prisma.allAdmins.create({
        data: {adminName:serviceName, productName:serviceAdmin },
      });
      console.log(`Successfully created at blinkit: ${serviceName} (admin: ${serviceAdmin})`);
    } catch (error) {
      console.error(`Error processing job ${job.id} for ${serviceName} (admin: ${serviceAdmin}):`, error);
      throw error; // Re-throw to trigger BullMQ retries
    }
  },
  {
    connection: redis,
    concurrency: 2, // Reduce concurrency to lower resource usage
    limiter: { max: 1, duration: 5000 }, // Poll every 5s to reduce commands
    removeOnComplete: { count: 100 }, // Keep last 100 completed jobs
    removeOnFail: { count: 100 }, // Keep last 100 failed jobs
  }
);

// Event listeners for debugging
worker.on('completed', (job) => console.log(`Job ${job.id} completed`));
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