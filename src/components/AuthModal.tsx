import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'register' | 'forgot-password';
  onSwitch: (newType: 'login' | 'register' | 'forgot-password') => void;
}

export default function AuthModal({ isOpen, onClose, type, onSwitch }: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    let endpoint = '';
    let body = {};

    if (type === 'login') {
      endpoint = '/api/auth/login';
      body = { email, password };
    } else if (type === 'register') {
      endpoint = '/api/auth/register';
      body = { email, password, name };
    } else if (type === 'forgot-password') {
      endpoint = '/api/auth/forgot-password';
      body = { email };
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ type: 'success', text: data.message || 'Success!' });
        if (type === 'login') {
          setTimeout(() => onClose(), 1500);
        }
      } else {
        setMessage({ type: 'error', text: data.error || 'Something went wrong' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to connect to server' });
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    if (type === 'login') return 'Welcome Back';
    if (type === 'register') return 'Create Account';
    return 'Reset Password';
  };

  const getSubtitle = () => {
    if (type === 'login') return 'Enter your credentials to access your account';
    if (type === 'register') return 'Join King Light for professional solar solutions';
    return 'Enter your email to receive a password reset link';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-slate-400 hover:text-primary transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-10">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-display font-bold text-primary mb-2">
                  {getTitle()}
                </h2>
                <p className="text-slate-500">
                  {getSubtitle()}
                </p>
              </div>

              {message && (
                <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${
                  message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {type === 'register' && (
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="text" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    />
                  </div>
                </div>

                {type !== 'forgot-password' && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center ml-1">
                      <label className="text-sm font-bold text-slate-700">Password</label>
                      {type === 'login' && (
                        <button 
                          type="button"
                          onClick={() => onSwitch('forgot-password')}
                          className="text-xs text-secondary font-bold hover:underline"
                        >
                          Forgot Password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                )}

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:bg-blue-900 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? 'Processing...' : (
                    type === 'login' ? 'Login' : 
                    type === 'register' ? 'Create Account' : 'Send Reset Link'
                  )}
                  {!loading && <ArrowRight className="w-5 h-5" />}
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-slate-500">
                  {type === 'login' ? "Don't have an account?" : 
                   type === 'register' ? "Already have an account?" : "Remember your password?"}
                  <button 
                    onClick={() => onSwitch(type === 'login' ? 'register' : 'login')}
                    className="ml-2 text-secondary font-bold hover:underline"
                  >
                    {type === 'login' ? 'Sign Up' : 'Login'}
                  </button>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
