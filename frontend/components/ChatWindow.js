import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ChatWindow({ chatId }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!chatId) return;
    axios.get(`http://localhost:5000/api/chat/${chatId}`)
      .then(res => setMessages(res.data))
      .catch(err => setMessages([]));
  }, [chatId]);

  if (!chatId) {
    return <div className="text-gray-500">Select a chat to start messaging.</div>;
  }

  return (
<div className="flex flex-col h-full bg-white p-6 rounded shadow">
  <div className="flex-1 overflow-y-auto mb-4">
    {messages.map(msg => (
      <div key={msg.id} className={`mb-3 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
  <div className={`max-w-xl px-4 py-2 rounded-lg shadow
    ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'}`}>
    <span className="block font-semibold mb-1">{msg.role === 'user' ? 'You' : 'Bot'}</span>
    <span>{msg.content}</span>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}