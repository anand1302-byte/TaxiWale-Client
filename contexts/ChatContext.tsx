import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'driver' | 'customer';
  timestamp: string;
  type?: 'quote' | 'text';
  quoteAmount?: number;
}

interface Conversation {
  id: string;
  customerName: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  messages: Message[];
}

interface ChatContextType {
  conversations: Conversation[];
  addConversation: (bookingId: string, customerName: string, quoteAmount?: number, quoteMessage?: string) => void;
  addMessage: (conversationId: string, message: Message) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);

  const addConversation = (bookingId: string, customerName: string, quoteAmount?: number, quoteMessage?: string) => {
    const existingConversation = conversations.find(c => c.id === bookingId);
    if (existingConversation) return;

    const quoteText = quoteMessage ? `${quoteMessage}\n\nMy quote: ₹${quoteAmount}` : `I'd like to offer ₹${quoteAmount} for this trip.`;
    
    const newConversation: Conversation = {
      id: bookingId,
      customerName,
      lastMessage: quoteAmount ? quoteText : 'Started conversation',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unreadCount: 0,
      messages: quoteAmount ? [{
        id: Date.now().toString(),
        text: quoteText,
        sender: 'driver',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'quote',
        quoteAmount
      }] : []
    };

    setConversations(prev => [newConversation, ...prev]);
  };

  const addMessage = (conversationId: string, message: Message) => {
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId 
        ? { 
            ...conv, 
            messages: [...conv.messages, message],
            lastMessage: message.text,
            timestamp: message.timestamp
          }
        : conv
    ));
  };

  return (
    <ChatContext.Provider value={{ conversations, addConversation, addMessage }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
}