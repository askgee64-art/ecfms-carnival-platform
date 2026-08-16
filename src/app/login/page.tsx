"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { login } from "./actions";
import { Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setError(null);

    const res = await login(formData);
    if (res?.error) setError(res.error);
    
    setIsLoading(false);
  }

  return (
    <main className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
      
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/palace.jpg" 
          alt="Royal Palace" 
          className="object-cover w-full h-full filter brightness-[0.35] contrast-125 transition-transform duration-[20s] ease-out scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 flex justify-start">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          {/* Brand Header */}
          <Link href="/" className="inline-block mb-12 group">
            <span className="font-serif font-black text-3xl tracking-widest text-white leading-none group-hover:text-[#C29B62] transition-colors">
              NDI IGBO
            </span>
            <span className="block font-sans text-[0.65rem] tracking-[0.4em] text-[#C29B62] uppercase mt-2">
              Secure Gateway
            </span>
          </Link>

          {/* Glassmorphic Auth Card */}
          <div className="backdrop-blur-xl bg-black/40 border border-white/10 rounded-2xl p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
            
            {/* Inner Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#C29B62]/50 to-transparent"></div>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 bg-[#C29B62]/10 rounded-full blur-3xl pointer-events-none"></div>

            <h2 className="font-serif text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-white/50 text-sm font-sans mb-8">
              Enter your credentials to access the ecosystem.
            </p>

            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded border-l-2 border-l-red-500 text-red-200 text-xs font-sans">
                {error}
              </motion.div>
            )}

            <form action={handleSubmit} className="space-y-5">
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C29B62]">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-lg py-3.5 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#C29B62] focus:ring-1 focus:ring-[#C29B62]/50 transition-all font-sans"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C29B62]">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={16} />
                  <input 
                    type="password" 
                    name="password"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-lg py-3.5 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-[#C29B62] focus:ring-1 focus:ring-[#C29B62]/50 transition-all font-sans"
                    placeholder="••••••••••••"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full relative group mt-6 bg-[#C29B62] text-black rounded-lg py-3.5 font-sans font-bold uppercase tracking-widest text-xs overflow-hidden disabled:opacity-50"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isLoading ? 'Authenticating...' : 'Secure Login'}
                  {!isLoading && <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />}
                </span>
                <div className="absolute inset-0 h-full w-full bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </button>

            </form>

            <div className="mt-6">
              <button 
                type="button"
                className="w-full relative group bg-white text-black rounded-lg py-3.5 font-sans font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-transform hover:scale-[1.02]"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-center">
              <Link href="/register" className="text-xs font-sans text-white/50 hover:text-[#C29B62] transition-colors">
                Don't have an account? Register here.
              </Link>
            </div>
            
          </div>
          
          <div className="mt-8 flex items-center gap-2 text-xs font-sans text-white/50">
            <ShieldCheck size={14} className="text-[#C29B62]" /> 
            Protected by Enterprise-Grade Encryption & RBAC.
          </div>

        </motion.div>
      </div>
    </main>
  );
}