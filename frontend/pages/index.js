import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import MessageInput from '../components/MessageInput';

export default function Home() {
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const messageInputRef = useRef(null);

  // Function to create a new chat and focus input
  const handleNewChat = async () => {
    const res = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'New Chat' }),
    });
    const data = await res.json();
    setSelectedChatId(data.id);
    setRefresh(r => !r);
    setTimeout(() => {
      if (messageInputRef.current) messageInputRef.current.focus();
    }, 100);
  };

  // Automatically create a new chat on first load
  useEffect(() => {
    if (!selectedChatId) {
      handleNewChat();
    }
    // eslint-disable-next-line
  }, []);

  const handleSelectChat = (chatId) => {
    setSelectedChatId(chatId);
    setRefresh(r => !r);
    setTimeout(() => {
      if (messageInputRef.current) messageInputRef.current.focus();
    }, 100);
  };

  const handleMessageSent = () => setRefresh(r => !r);

  return (
    <div className="flex h-screen">
      <Sidebar
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
        selectedChatId={selectedChatId}
      />
      <div className="flex-1 flex flex-col p-8 bg-gray-50">
        <div className="flex-1">
          <ChatWindow chatId={selectedChatId} key={selectedChatId + refresh} />
        </div>
        <MessageInput ref={messageInputRef} chatId={selectedChatId} onMessageSent={handleMessageSent} />
      </div>
    </div>
  );
}