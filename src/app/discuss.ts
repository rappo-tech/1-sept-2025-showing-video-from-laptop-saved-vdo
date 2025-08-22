/*
bookmyshow---

users.tsx
1.send userName,ticketsize to  wwebsocket.ts


websocket.ts 
1.websocket.ts  send(userName,ticketSize) to worker.ts 
2.send (msg:'your request is in waiting ' ) to that specific user 
3.receive  the sucees msg and ticketId:math.random() from websocket.ts
4.send(msg:"your reequest has sucess its your ticketId")to that 
specific user



queueWorker.ts
1.receive the  userName,ticketSize from websocket.ts 
2.generate the ticketId:math.random()
3.send(msg:"your reequest has sucess its your ticketId")to websoket.ts

*/