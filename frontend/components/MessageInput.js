import React, { useState } from 'react';
import axios from 'axios';

export default function MessageInput({ chatId, onMessageSent }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || !chatId) return;
    setLoading(true);
    try {
      await axios.post(`http://localhost:5000/api/chat/${chatId}/message`, { content: input });
      setInput('');
      onMessageSent(); // To refresh messages
    } catch (err) {
      alert('Error sending message');
    }
    setLoading(false);
  };

  return (
    <div className="flex mt-2">
      <input
        className="flex-1 border-2 border-gray-300 rounded p-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && sendMessage()}
        placeholder="Type your message..."
        disabled={loading}
      />
      <button
        className="ml-2 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={sendMessage}
        disabled={loading}
      >
        {loading ? 'Sending...' : 'Send'}
      </button>
    </div>
  );
}