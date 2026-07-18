import React, { useState } from 'react';
import * as Icons from 'lucide-react';

export default function LoginScreen({ onLoginSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [shakeCard, setShakeCard] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanUsername = username.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanUsername || !cleanPassword) {
      triggerShake('Please fill in all fields.');
      return;
    }

    let usersRegistry = {};
    try {
      const stored = localStorage.getItem('learnloop_users');
      if (stored) usersRegistry = JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse registry", e);
    }

    if (isSignUp) {
      if (usersRegistry[cleanUsername]) {
        triggerShake('Username already exists.');
        return;
      }

      const newUser = {
        password: cleanPassword,
        userXp: 0,
        selectedTopic: null,
        stageStatuses: {},
        completedSubtopics: {}
      };

      usersRegistry[cleanUsername] = newUser;
      localStorage.setItem('learnloop_users', JSON.stringify(usersRegistry));
      onLoginSuccess(cleanUsername, newUser);
    } else {
      const existingUser = usersRegistry[cleanUsername];
      
      if (!existingUser) {
        triggerShake('Username does not exist. Please sign up.');
        return;
      }

      if (existingUser.password !== cleanPassword) {
        triggerShake('Incorrect password.');
        return;
      }

      onLoginSuccess(cleanUsername, existingUser);
    }
  };

  const triggerShake = (msg) => {
    setError(msg);
    setShakeCard(true);
    setTimeout(() => setShakeCard(false), 300);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-6 py-12">
      <div 
        className={`w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-xl p-8 transition-transform duration-200 ${
          shakeCard ? 'animate-shake border-red-500/40' : ''
        }`}
      >
        {/* Branding header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-3">
            <Icons.Sparkles className="w-5 h-5" />
          </div>
          
          <h1 className="text-2xl font-bold tracking-tight text-zinc-50">
            Welcome to LearnLoop
          </h1>
          <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
            A minimalist learning companion. Log in to save your curriculum checkpoints.
          </p>
        </div>

        {/* Action Toggle Tab */}
        <div className="flex bg-zinc-950 p-1 border border-zinc-800/80 rounded-lg mb-5">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(false);
              setError('');
            }}
            className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              !isSignUp 
                ? 'bg-zinc-800 text-zinc-50 border border-zinc-700/50' 
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Sign In
          </button>
          
          <button
            type="button"
            onClick={() => {
              setIsSignUp(true);
              setError('');
            }}
            className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
              isSignUp 
                ? 'bg-zinc-800 text-zinc-50 border border-zinc-700/50' 
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
              Username
            </label>
            <div className="relative">
              <Icons.User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                required
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 text-sm focus:border-zinc-700 outline-none transition-all placeholder-zinc-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Icons.Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 text-sm focus:border-zinc-700 outline-none transition-all placeholder-zinc-600"
              />
            </div>
          </div>

          {/* Validation Warnings */}
          {error && (
            <div className="p-3 rounded-lg border border-red-500/10 bg-red-500/5 text-red-400 text-xs flex items-start gap-2 animate-fade-in">
              <Icons.AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="leading-snug">{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold bg-zinc-100 text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer mt-4"
          >
            <span>{isSignUp ? 'Create Account' : 'Log In'}</span>
            <Icons.ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-center gap-1.5 text-[10px] text-zinc-500">
          <Icons.Lock className="w-3 h-3 text-zinc-500" />
          <span>Local storage persistence enabled</span>
        </div>
      </div>
    </div>
  );
}
