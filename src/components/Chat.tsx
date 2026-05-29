import React, { useState, useEffect, useRef } from 'react';
import { db, auth } from '../firebase';
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp, 
  limit 
} from 'firebase/firestore';
import { Send, User, Bot, Video, PhoneCall } from 'lucide-react';

interface ChatProps {
  onStartCall: (type: 'video' | 'audio') => void;
  onShowAI: () => void;
}

const Chat: React.FC<ChatProps> = ({ onStartCall, onShowAI }) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'messages'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).reverse();
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await addDoc(collection(db, 'messages'), {
        text: newMessage,
        createdAt: serverTimestamp(),
        uid: auth.currentUser?.uid,
        phoneNumber: auth.currentUser?.phoneNumber,
        displayName: auth.currentUser?.displayName || 'User'
      });
      setNewMessage('');
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <div className="flex flex-col h-[85vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <User className="text-white w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 dark:text-white">Mari'i</h3>
            <p className="text-xs text-green-500">Amma jira</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={() => onStartCall('audio')} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition">
            <PhoneCall className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <button onClick={() => onStartCall('video')} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition">
            <Video className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <button onClick={onShowAI} className="p-2 bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-800 rounded-full transition group">
            <Bot className="w-5 h-5 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.uid === auth.currentUser?.uid ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[75%] p-3 rounded-2xl shadow-sm ${
                msg.uid === auth.currentUser?.uid 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-none'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p className="text-[10px] mt-1 opacity-70 text-right">
                {msg.createdAt?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSendMessage} className="p-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-800 flex items-center space-x-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Ergaa barreessi..."
          className="flex-1 p-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition"
        />
        <button 
          type="submit" 
          className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition shadow-md hover:shadow-lg active:scale-95"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default Chat;
