import http from 'http';

const server = http.createServer((req, res) => {
    let body = '';
    
    if (req.method === 'POST' && req.url === '/process') {
        req.on('data', (chunk) => body += chunk);
        req.on('end', async () => {
            // 📥 GETTING DATA FROM SOCKET.TS
            const { userName, ticketSize } = JSON.parse(body);
            console.log(`Worker received: ${userName} wants ${ticketSize} tickets`);
            
            // 💾 SAVING TO PRISMA (replace with your prisma code)
            // await prisma.booking.create({
            //     data: { userName, ticketSize, ticketId }
            // });
            
            // 🎫 GENERATING RANDOM TICKET ID
            const ticketId = Math.random().toString(36).substring(2, 15);
            console.log(`Generated ticketId: ${ticketId}`);
            
            // 🚀 SENDING TICKETID AND ALL TO WEBSOCKET.TS
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                success: true,
                userName: userName,
                ticketId: ticketId
            }));
        });
    }
});

server.listen(8081, () => {
    console.log('Worker server started at port: 8081');
});