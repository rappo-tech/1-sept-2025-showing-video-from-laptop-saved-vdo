// backend.ts (e.g., src/app/api/add-job/route.ts)
import { NextRequest, NextResponse } from 'next/server';
import * as dotenv from 'dotenv';
import { Queue } from 'bullmq';
import Redis from 'ioredis';
dotenv.config(); // Explicitly load .env.local


const redis = new Redis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging
  enableOfflineQueue: false, // Avoid buffering
});

const queue = new Queue('blinkit', {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: true, // Remove job after success
    removeOnFail: true, // Remove job after failing
  },
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body?.serviceName || !body?.serviceAdmin) {
      return NextResponse.json(
        { error: 'Missing serviceName or serviceAdmin' },
        { status: 400 }
      );
    }
    const { serviceName, serviceAdmin } = body;

    const job = await queue.add('blinkit', { serviceName, serviceAdmin });
    console.log(`Job ${job.id} queued: ${serviceName} (admin: ${serviceAdmin})`);

    return NextResponse.json(
      { message: 'Job queued successfully', jobId: job.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error queuing job:', error);
    return NextResponse.json(
      { error: 'Failed to queue job' },
      { status: 500 }
    );
  }
}

// Close Redis connection on server shutdown
export const config = {
  api: {
    bodyParser: true,
  },
};

process.on('SIGTERM', async () => {
  await redis.quit();
  process.exit(0);
});