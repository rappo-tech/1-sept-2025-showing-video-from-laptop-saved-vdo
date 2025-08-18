/*
irctc---

websocket.ts ---- in memory array  [array]

(chrome browser)userOne.tsx--1st join then send all array,2nd time send seatNo.
so book and all the connected clinet again get that array 
saying seat  no 32 is blocked 

(edge broswer)userTwo.tsx---1st  join  then send all array inclund saying seat32 
is blocked  and if user2 booked seat20   and send(seatNo,action:book)
then again a new updated array where seat20 and seat30 is blocked 
will came 

18August2025-IRCTC-Realtime-Booking-dashbord
*/