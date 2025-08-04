'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function Stream() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:8080');

    ws.current.onopen = () => {
      console.log('WebSocket connected');
    };

    ws.current.onmessage = (event) => {
      setResponse(event.data);
    };

    ws.current.onclose = () => {
      console.log('WebSocket disconnected');
    };

    return () => {
      ws.current?.close();
    };
  }, []);

  const sendMessage = () => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(input);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl mb-2">Send Message to WebSocket</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="border p-2 mr-2"
      />
      <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2">
        Send
      </button>

<Link href={'/create'}>
<button className='bg-red-800 hover:bg-amber-50'> go to create dog </button>
</Link>




      {response && (
        <p className="mt-4 text-green-600">
          Server responded: <strong>{response}</strong>
        </p>
      )}
    </div>
  );
}
