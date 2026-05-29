import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, X, Loader2 } from 'lucide-react';
import { startChat } from '../gemini';
import { getSmartResponse } from '../localAI';

interface AIChatProps {
  onClose: () => void;
}

const AIChat: React.FC<AIChatProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<any[]>([
    { role: 'ai', text: 'Akkam jirtu? Ani gargaaraa Meta-AI ti. Maal isiniif gargaaruu danda\'a?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatSession, setChatSession] = useState<any>(null);
  const [useLocalAI, setUseLocalAI] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Try to Initialize Gemini, fallback to local if error or no key
    try {
      const session = startChat();
      setChatSession(session);
    } catch (err) {
      console.warn("Gemini init failed, using Local AI.");
      setUseLocalAI(true);
    }
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // AI Logic (Gemini with Local Fallback)
    try {
      if (chatSession && !useLocalAI) {
        // Real Gemini API Call
        const result = await chatSession.sendMessage(input);
        const response = await result.response;
        const text = response.text();
        setMessages(prev => [...prev, { role: 'ai', text: text }]);
      } else {
        throw new Error("Local Fallback Needed");
      }
    } catch (err: any) {
      console.log("Using Local AI Response...");
      setUseLocalAI(true);
      
      // Artificial Delay for realism
      setTimeout(() => {
        const localResponse = getSmartResponse(input);
        setMessages(prev => [...prev, { role: 'ai', text: localResponse }]);
        setIsTyping(false);
      }, 1000);
      return; // Already handled
    }
    
    setIsTyping(false);
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white dark:bg-gray-900 shadow-2xl z-40 border-l border-gray-200 dark:border-gray-800 flex flex-col transform transition-transform duration-300">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot className="w-6 h-6" />
          <div>
            <h3 className="font-bold">Meta-AI</h3>
            <p className="text-[10px] opacity-80">Amma jira</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm flex items-start space-x-2 ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-200 dark:border-gray-700'
            }`}>
              {msg.role === 'ai' && <Sparkles className="w-5 h-5 mt-1 text-purple-600 dark:text-purple-400 shrink-0" />}
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none border border-gray-200 dark:border-gray-700 flex items-center space-x-2 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-150"></div>
              </div>
              <span className="text-xs text-gray-500 italic">Meta-AI yaadaa jira...</span>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={handleSend} className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex items-center space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Gaaffii keessan gaafadhaa..."
          className="flex-1 p-3 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none dark:text-white transition"
        />
        <button 
          type="submit" 
          disabled={isTyping || !input.trim()}
          className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-white rounded-xl transition shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};

export default AIChat;
