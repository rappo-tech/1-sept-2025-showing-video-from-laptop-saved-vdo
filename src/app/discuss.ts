/*
1st faeture- user booking and admin dashbored shown 
2nd feature- payment processing 
hotelName:xyz
totalRoomsAviable:102
bookedUser:[userName,roomName]
f---backend---wss---f
seed.ts==>seedHotelname,totalRoomAvble,

api==>1.getRooms.ts(user-allHotels,admin-allHotels+bookedUser)
,2.bookRoom.ts(send data to websocket.ts),

3.webscoket.ts==>(send updated allHotels+bookedUser to logAdmin.tsx)
frontend==>4.loginUser.tsx(1,2)(edge,brav),5.loginAdmin.tsx(1,3)(chrome)

*/