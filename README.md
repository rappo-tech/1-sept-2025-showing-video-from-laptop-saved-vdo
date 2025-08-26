Flow:-

Frontend → WebSocket.ts connection (join)
Frontend → Next.js API,Queue.add() → Worker.ts
Worker.ts → SQL DB → HTTP request to WebSocket server
WebSocket.ts server → Send message to frontend client