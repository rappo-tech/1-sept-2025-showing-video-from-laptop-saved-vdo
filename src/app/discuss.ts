/*
bookmyshow---

users.tsx
1.send userName,ticketsize to  wwebsocket.ts


websocket.ts 
1.wss.ts send userName,ticketSize to queueworker.ts
2.recive (sucess msg with userName,ticketId) from worker.ts 
3.websocket.ts send back to user.tsx

queueWorker.ts
1.worker.ts  recieve data from websocket.ts
2.then put in prisma sql db 
3.genrate  ticketId:math.random()
4.wroker.ts send (sucess msg userName,ticketId) back to the websocket.ts


*/