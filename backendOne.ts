import http from 'http';
const server = http.createServer((req, res) => {
 // ✅ CORS HEADERS (only needed here)
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
console.log('req came ')
    let body = '';
    
    if (req.method === 'POST' && req.url === '/booking') {
    console.log('2.req came ')
        req.on('data', (chunk) => body += chunk);
        req.on('end', async () => {
            const { userName, ticketSize } = JSON.parse(body);
            console.log(`User ${userName} added to queue`);
            
            // 🚀 SENDING DATA FROM SOCKET.TS TO WORKER.TS
            const workerResponse = await fetch('http://localhost:8081/process', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userName, ticketSize })
            });
            // 📥 GETTING TICKETID BACK FROM WORKER.TS
            const data = await workerResponse.json();
      
            // Send success back to frontend
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                success: true,
                userName: data.userName,
                ticketId: data.ticketId
            }));
        });
    }
});

server.listen(8080, () => {
    console.log('WebSocket server started at port: 8080');
});
//22August2025--backend(http)-----backend(http)-dataSharing