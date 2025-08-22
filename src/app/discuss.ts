/*
blinkit---

AllAdmins:[
adminsName,productName
adminsOrderHistory:[userName]
]

AllUsers:[userName,
allOrders:[adminName,productName]
]

1.prisma migrate reset 
2.add queue master in websocket.ts and write worker2.ts
3.vdo and audio tag 
4.add css to  and  -dayOne.t




api---getAllProducts.ts,saveToProduct.ts 
webscoket.ts--
frontend.tsx---loginUsers.tsx,loginAdmin.tsx




-Status changes: preparing → packed → dispatched → delivered
-"Only 3 item left" counters updating live

1.websocket.ts(){totalitems:50},setinterval(5sec, preparing),
if someone buy then 'only 3 item left'send msg to all clients 
and parllelley after 5 sec send  status change 


2.user.tsx---chrome====buy  and strat getting status change 
user.tsx---edge====buy and strat getting statys change & chrome will get the 
'only 3 item left' msg 
user.tsx---brave===buy and strat getting statuc change & alll 3 
chrome,edge,brave  get the 'only 3 item left' msg 




*/