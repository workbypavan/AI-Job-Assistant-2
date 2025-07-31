import { useState } from 'react';
import { ChatMessage } from '../lib/types';

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const addMessage = (content: string, isUser: boolean = false) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      isUser,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
    return newMessage.id;
  };

  const clearMessages = () => {
    setMessages([]);
  };

  return { messages, addMessage, clearMessages };
};
