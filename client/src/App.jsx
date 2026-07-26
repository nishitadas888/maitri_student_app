import React, { useState, useEffect } from 'react';
import Signup from './pages/Signup';
import { Heart, Sparkles, User } from 'lucide-react';

function App() {
  const [user, setUser] = useState(null);
  const [isChecking, setIsChecking] = useState(true); // Prevents the loading loop

  useEffect(() => {
    const savedUser = localStorage.getItem('maitri_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsChecking(false); // Stop the loading state once check is done
  }, []);

  // If we are still checking the memory, show a static message (no refreshing!)
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <p className="text-blue-600 font-medium animate-pulse">Opening Maitri...</p>
      </div>
    );
  }

  // If no user in memory, show Signup
  if (!user) {
    return <Signup onSignupSuccess={(data) => setUser(data)} />;
  }

  // If user exists, show Dashboard
  return (
    <div className="min-h-screen bg-blue-50 p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-[32px] p-8 shadow-2xl border border-blue-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-600 p-3 rounded-2xl">
            <User className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Hello, {user.name}!</h1>
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-[24px] text-white">
          <h3 className="flex items-center gap-2 font-bold mb-2">
            <Sparkles className="w-5 h-5 text-yellow-300" /> Cosmic Vibe
          </h3>
          <p className="text-sm opacity-90">
            You're all set! We're analyzing your birth date ({user.dob}) for your campus horoscope. ✨
          </p>
        </div>

        <button 
          onClick={() => { localStorage.clear(); setUser(null); }}
          className="w-full mt-6 text-sm text-gray-400 hover:text-red-500 transition-colors"
        >
          Reset Profile
        </button>
      </div>
    </div>
  );
}

export default App;