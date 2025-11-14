import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Sidebar({ onSelectChat, onNewChat, selectedChatId }) {
  const [chats, setChats] = useState([]);

  const fetchChats = () => {
    axios.get('http://localhost:5000/api/chats')
      .then(res => setChats(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchChats();
  }, []);

  const handleDelete = async (chatId, e) => {
    e.stopPropagation(); // Prevent selecting the chat when deleting
    if (window.confirm('Are you sure you want to delete this chat?')) {
      await axios.delete(`http://localhost:5000/api/chat/${chatId}`);
      fetchChats();
    }
  };

  return (
    <div className="w-64 bg-gray-50 border-r h-screen p-4 flex flex-col">
      <button
        className="w-full mb-4 p-2 bg-black text-white rounded font-semibold"
        onClick={onNewChat}
      >
        + New Chat
      </button>
      <ul className="flex-1 overflow-y-auto">
        {chats.map(chat => (
          <li
            key={chat.id}
  className={`p-2 mb-2 rounded cursor-pointer flex items-center justify-between transition
    ${selectedChatId === chat.id ? 'bg-blue-600 text-white font-bold' : 'bg-white text-gray-900'}
    hover:bg-blue-100`}
  onClick={() => onSelectChat(chat.id)}
          >
            <div>
              <div>{chat.title}</div>
              <div className="text-xs text-gray-500">{new Date(chat.created_at).toLocaleString()}</div>
            </div>
            <button
              className="ml-2 text-red-500 hover:text-red-700"
              onClick={e => handleDelete(chat.id, e)}
              title="Delete chat"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}