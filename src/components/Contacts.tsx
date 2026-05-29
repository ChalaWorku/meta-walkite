import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { Search, User, Users, Phone, MessageSquare, Video, Loader2 } from 'lucide-react';

const Contacts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError('');
    setSearchResults([]);

    try {
      // Find user by phone number (requires exact match in this implementation)
      const q = query(
        collection(db, 'users'),
        where('phoneNumber', '==', searchTerm.startsWith('+') ? searchTerm : '+' + searchTerm),
        limit(5)
      );

      const snapshot = await getDocs(q);
      const users = snapshot.docs.map(doc => doc.data());
      
      if (users.length === 0) {
        setError('Lakkofsa kanaan namni argame hin jiru.');
      } else {
        setSearchResults(users);
      }
    } catch (err) {
      console.error("Search Error:", err);
      setError('Rakkoon uumameera, maaloo irra deebii yaali.');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[85vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
      <div className="p-6 bg-blue-600 text-white">
        <h2 className="text-2xl font-bold mb-4">Namoota Barbaaduu</h2>
        <form onSubmit={handleSearch} className="relative">
          <input
            type="tel"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="+2519..."
            className="w-full p-4 pl-12 rounded-xl bg-white/20 border border-white/30 text-white placeholder:text-white/60 focus:ring-2 focus:ring-white outline-none transition"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
          <button 
            type="submit" 
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white text-blue-600 rounded-lg font-bold shadow-md hover:scale-105 transition active:scale-95 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Barbaadi'}
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {error && <p className="text-center text-red-500 mt-10">{error}</p>}
        
        {searchResults.length > 0 ? (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider px-2">Bu'aa Barbaachaa</h3>
            {searchResults.map((user) => (
              <div 
                key={user.uid} 
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition cursor-pointer group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <User className="text-blue-600 dark:text-blue-300 w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 dark:text-white">{user.displayName}</p>
                    <p className="text-sm text-gray-500">{user.phoneNumber}</p>
                  </div>
                </div>
                <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-full hover:bg-blue-200">
                    <MessageSquare className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-300 rounded-full hover:bg-green-200">
                    <Video className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : !error && (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-4">
            <Users className="w-16 h-16 opacity-20" />
            <p className="text-center max-w-[200px]">Lakkofsa bilbilaa galchuun namoota app kana qaban barbaadaa.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contacts;
