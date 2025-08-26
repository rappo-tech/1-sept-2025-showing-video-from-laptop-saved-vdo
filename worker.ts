//worker 
import { Worker } from 'bullmq'
import Redis from 'ioredis'
import * as dotenv from 'dotenv'
dotenv.config()
import  http from 'http'
console.log('1.req came ')

const server=http.createServer()
const redis=new Redis(process.env.REDIS_URL!,
    {
  maxRetriesPerRequest: null, // Required for Upstash
  connectTimeout: 10000, // Prevent hanging on connection issues
  enableOfflineQueue: false, // Avoid buffering commands when offline
} )
const worker= new Worker('phonepe',async(job)=>{
const {userName,money}=job.data
//here add  the money and userName  to prisma 
console.log(`in worker prisma is saved ${userName} with ${money}`)

//send http fetch to port 8080 websocket.ts 
const res2=await fetch('http://localhost:8080/websocket',{
method:"POST", 
headers:{'Content-type':"application/json"}, 
body:JSON.stringify({msg:"done form worker ",userName,money})
})
if(!res2.ok){
console.log('error while sending confirmation msg to websocket.ts ')
return 
}


}, {connection:redis,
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

/*
const server= http.createServer((req,res)=>{
if(req.method==='POST' && req.url==='/worker'){
console.log('2')
let body=""
req.on('data',(chunk)=>body+=chunk)
req.on('end',async()=>{
const {userName,money}=JSON.parse(body)
console.log(`3.${userName}  and $ ${money}`)
//save to prisma 

//send http fetch to port 8080 websocket.ts 
const res2=await fetch('http://localhost:8080/websocket',{
method:"POST", 
headers:{'Content-type':"application/json"}, 
body:JSON.stringify({msg:"done form worker ",userName,money})
})
if(!res2.ok){
return console.log('error while sending confirmation msg to websocket.ts ')
}


res.writeHead(201,{'Content-type':'application/json'})
res.end(JSON.stringify({sucess:true,msg:`done form worker ${userName} with $ ${money} `}))
}
)}else{
res.writeHead(404)
}




})
*/
server.listen(8081,()=>console.log('serevr + wokrer started at port 8081'))
//26August2025-f-bcknd--(websocket+http)--dataExchange---(worker+http)