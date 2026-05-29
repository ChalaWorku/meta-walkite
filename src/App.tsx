import React, { useState, useEffect } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import Auth from './components/Auth';
import Chat from './components/Chat';
import VideoCall from './components/VideoCall';
import AIChat from './components/AIChat';
import Contacts from './components/Contacts';
import { LogOut, Bot, Layout, Settings, MessageSquare, Phone, Users, Moon, Sun } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [callType, setCallType] = useState<'video' | 'audio' | null>(null);
  const [showAI, setShowAI] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'chats' | 'calls' | 'contacts'>('chats');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log("Auth State Changed. User:", currentUser?.phoneNumber);
      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        // Save user to Firestore users collection
        try {
          await setDoc(doc(db, 'users', currentUser.uid), {
            uid: currentUser.uid,
            phoneNumber: currentUser.phoneNumber,
            lastSeen: serverTimestamp(),
            displayName: currentUser.displayName || 'User'
          }, { merge: true });
        } catch (err) {
          console.error("Error saving user:", err);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => signOut(auth);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-100 dark:bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900 transition-colors ${darkMode ? 'dark' : ''}`}>
        <Auth onLogin={(u) => setUser(u)} />
      </div>
    );
  }

  return (
    <div className={`h-screen w-full flex flex-col bg-gray-100 dark:bg-gray-950 transition-colors ${darkMode ? 'dark' : ''}`}>
      {/* Sidebar / Desktop Header */}
      <div className="flex h-full overflow-hidden">
        {/* Left Navigation (Desktop) */}
        <aside className="hidden md:flex flex-col w-20 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 py-8 items-center space-y-8 shadow-xl">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition cursor-pointer">
            <MessageSquare className="text-white w-7 h-7" />
          </div>
          <nav className="flex-1 flex flex-col space-y-6">
            <button 
              onClick={() => setActiveTab('chats')}
              className={`p-3 rounded-xl transition ${activeTab === 'chats' ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <MessageSquare className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setActiveTab('calls')}
              className={`p-3 rounded-xl transition ${activeTab === 'calls' ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Phone className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setActiveTab('contacts')}
              className={`p-3 rounded-xl transition ${activeTab === 'contacts' ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Users className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setShowAI(!showAI)}
              className={`p-3 rounded-xl transition ${showAI ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Bot className="w-6 h-6" />
            </button>
          </nav>
          <div className="flex flex-col space-y-4">
            <button onClick={() => setDarkMode(!darkMode)} className="p-3 text-gray-400 hover:text-yellow-500 transition">
              {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
            <button onClick={handleLogout} className="p-3 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition">
              <LogOut className="w-6 h-6" />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 bg-white dark:bg-gray-900 md:bg-transparent">
          {/* Top Bar (Mobile) */}
          <header className="md:hidden p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <h1 className="text-xl font-black text-blue-600 tracking-tight italic">Meta-Media</h1>
            <div className="flex items-center space-x-2">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 text-gray-500">
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={handleLogout} className="p-2 text-red-500">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </header>

          <div className="flex-1 flex overflow-hidden p-0 md:p-6 lg:p-8 space-x-6">
            {/* Chat Area */}
            <div className="flex-1 flex flex-col min-w-0 max-w-5xl mx-auto w-full">
              {activeTab === 'chats' && (
                <Chat onStartCall={(type) => setCallType(type)} onShowAI={() => setShowAI(true)} />
              )}
              {activeTab === 'contacts' && (
                <Contacts />
              )}
              {activeTab === 'calls' && (
                <div className="flex flex-col items-center justify-center h-[85vh] text-gray-400 space-y-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
                  <Phone className="w-16 h-16 opacity-20" />
                  <p>Bilbila keessan kallaattiin asii ni argattu.</p>
                </div>
              )}
            </div>

            {/* AI Sidebar (Overlay for mobile, Sidebar for desktop if open) */}
            {showAI && <AIChat onClose={() => setShowAI(false)} />}
          </div>
        </main>
      </div>

      {/* Call Overlay */}
      {callType && (
        <VideoCall 
          isAudioOnly={callType === 'audio'} 
          onEndCall={() => setCallType(null)} 
        />
      )}

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden grid grid-cols-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-3 shadow-2xl">
        <button onClick={() => setActiveTab('chats')} className={`flex flex-col items-center space-y-1 ${activeTab === 'chats' ? 'text-blue-600' : 'text-gray-400'}`}>
          <MessageSquare className="w-6 h-6" />
          <span className="text-[10px]">Mari'i</span>
        </button>
        <button onClick={() => setActiveTab('calls')} className={`flex flex-col items-center space-y-1 ${activeTab === 'calls' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Phone className="w-6 h-6" />
          <span className="text-[10px]">Bilbila</span>
        </button>
        <button onClick={() => setActiveTab('contacts')} className={`flex flex-col items-center space-y-1 ${activeTab === 'contacts' ? 'text-blue-600' : 'text-gray-400'}`}>
          <Users className="w-6 h-6" />
          <span className="text-[10px]">Namoota</span>
        </button>
        <button onClick={() => setShowAI(true)} className={`flex flex-col items-center space-y-1 ${showAI ? 'text-purple-600' : 'text-gray-400'}`}>
          <Bot className="w-6 h-6" />
          <span className="text-[10px]">AI</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
