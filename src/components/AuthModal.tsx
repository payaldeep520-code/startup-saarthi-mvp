import React, { useState } from 'react';
import { authService } from '../services/auth';
import { UserProfile } from '../types';
import { X, Lock, Mail, User, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<Props> = ({ isOpen, onClose, onSuccess }) => {
  const [tab, setTab] = useState<'login' | 'register'>('register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (tab === 'register') {
        if (!displayName.trim()) {
          setError('Please provide your name.');
          setLoading(false);
          return;
        }
        const user = await authService.registerWithEmail(email, password, displayName);
        onSuccess(user);
        onClose();
      } else {
        const user = await authService.loginWithEmail(email, password);
        onSuccess(user);
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed. Please check your inputs.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const user = await authService.loginWithGoogle();
      onSuccess(user);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in was interrupted.');
    } finally {
      setLoading(false);
    }
  };

  const handleGuestPreview = () => {
    const guest = authService.continueAsGuest(displayName.trim() || 'Explorer');
    onSuccess(guest);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E4E3D8] overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#FAF8F0] p-6 border-b border-[#E4E3D8] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/50"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#596B35]" />
            <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">Startup Saarthi Account</span>
          </div>
          
          <h3 className="font-serif text-xl font-bold text-[#344326]">
            {tab === 'register' ? 'Save & Sync Your Startup Journey' : 'Welcome Back, Founder'}
          </h3>
          <p className="text-xs text-[#626A5C] mt-1">
            Access your personalised company checklists and saved progress from any device.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex border-b border-[#E4E3D8] bg-[#FAF8F0]/50 text-xs font-semibold">
          <button
            onClick={() => { setTab('register'); setError(null); }}
            className={`flex-1 py-3 text-center transition-colors ${
              tab === 'register'
                ? 'border-b-2 border-[#596B35] text-[#344326] bg-white'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Create Free Account
          </button>
          <button
            onClick={() => { setTab('login'); setError(null); }}
            className={`flex-1 py-3 text-center transition-colors ${
              tab === 'login'
                ? 'border-b-2 border-[#596B35] text-[#344326] bg-white'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Sign In
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Founder or Preferred Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Payal Deep"
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#E4E3D8] focus:outline-none focus:ring-2 focus:ring-[#596B35] bg-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@yourcompany.com"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#E4E3D8] focus:outline-none focus:ring-2 focus:ring-[#596B35] bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  minLength={6}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#E4E3D8] focus:outline-none focus:ring-2 focus:ring-[#596B35] bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg text-sm font-semibold text-white bg-[#596B35] hover:bg-[#344326] transition-colors disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : tab === 'register' ? 'Register Account' : 'Sign In'}
            </button>
          </form>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-stone-200" />
            </div>
            <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
              <span className="bg-white px-2 text-stone-400">Or continue with</span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full py-2 rounded-lg text-xs font-semibold border border-[#E4E3D8] text-stone-700 hover:bg-stone-50 flex items-center justify-center gap-2 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              Continue with Google
            </button>

            <button
              onClick={handleGuestPreview}
              className="w-full py-2 rounded-lg text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100/70 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A253]" />
              Explore Preview without signing in
            </button>
          </div>

          <div className="mt-5 p-3 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] text-[11px] text-[#626A5C] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
            <span>
              <strong>Zero credential storage:</strong> We never ask for Aadhaar numbers, PAN cards, OTPs, digital signature tokens, or bank passwords.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
