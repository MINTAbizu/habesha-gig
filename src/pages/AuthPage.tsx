import React, { useState } from 'react';
import { Mail, Lock, User, Github, Chrome } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export function AuthPage({ mode = 'login' }: { mode?: 'login' | 'register' }) {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created successfully!');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-center p-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/7201331c-1797-47e3-ba5d-ff905368c07f/abstract-pattern-eaf2db61-1772264697321.webp" 
            className="w-full h-full object-cover opacity-20"
            alt="background"
          />
        </div>
        
        <div className="relative z-10 max-w-lg">
          <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
              E
            </div>
            <span className="font-bold text-2xl tracking-tight">
              Ethio<span className="text-emerald-500">Hire</span>
            </span>
          </Link>
          
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            {mode === 'login' 
              ? 'Empowering the next generation of Ethiopian talent.' 
              : 'Join the community of Ethiopian innovators.'}
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed mb-8">
            Access thousands of remote job opportunities from global clients and manage your freelance business in one place.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <Github size={20} />
              </div>
              <p className="text-slate-300 font-medium">Trusted by developers nationwide</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8 text-center">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                E
              </div>
              <span className="font-bold text-xl tracking-tight dark:text-white">
                EthioHire
              </span>
            </Link>
          </div>

          <Card className="p-8 shadow-xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2 dark:text-white">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-slate-500">
                {mode === 'login' 
                  ? 'Please enter your details to sign in.' 
                  : 'Get started with your free freelancer account.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium dark:text-slate-300">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      required
                      type="text" 
                      placeholder="Abebe Bikila"
                      className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium dark:text-slate-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    required
                    type="email" 
                    placeholder="email@example.com"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium dark:text-slate-300">Password</label>
                  {mode === 'login' && (
                    <Link to="#" className="text-xs text-emerald-600 hover:underline">Forgot password?</Link>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    required
                    type="password" 
                    placeholder="••••••••"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-12" isLoading={isLoading}>
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </Button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
              <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Or continue with</span>
              <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="w-full h-11">
                <Chrome size={18} className="mr-2" /> Google
              </Button>
              <Button variant="outline" className="w-full h-11">
                <Github size={18} className="mr-2" /> GitHub
              </Button>
            </div>

            <p className="mt-8 text-center text-sm text-slate-500">
              {mode === 'login' ? (
                <>
                  Don't have an account? {' '}
                  <Link to="/register" className="text-emerald-600 font-bold hover:underline">Sign up for free</Link>
                </>
              ) : (
                <>
                  Already have an account? {' '}
                  <Link to="/login" className="text-emerald-600 font-bold hover:underline">Sign in</Link>
                </>
              )}
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}