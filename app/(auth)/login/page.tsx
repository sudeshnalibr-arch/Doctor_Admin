"use client";

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter, useSearchParams } from 'next/navigation';
import { loginUser } from '@/redux/slices/authSlice';
import { ShieldPlus, Mail, Lock, Eye, EyeOff, ChevronRight } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import { AppDispatch, RootState } from '@/redux/store';

// Premium Button Loader Component
const ButtonLoader = () => (
  <div className="flex items-center gap-2">
    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
    <span className="text-sm font-bold tracking-wide">Securing Connection...</span>
  </div>
);

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const message = searchParams.get("message");
  
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { loading } = useSelector((state: RootState) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    
    if (loginUser.fulfilled.match(result)) {
      toast.success('Access Granted. Welcome back.', {
        style: { background: '#0F172A', color: '#fff', border: '1px solid #1E293B' }
      });
      router.push('/dashboard');
    } else {
      toast.error(result.payload as string || 'Authentication Failed');
    }
  };

  useEffect(() => {
    if (message === "denied") {
      toast.error("Sorry, Access Denied. SignIn First", {
        id: "admin-denied-toast", // Prevents duplicates
        duration: 2000,
        icon: '🚫'
      });
    }
  }, [message]);

  return (
    <div className="flex h-screen w-full bg-[#020617] overflow-hidden selection:bg-blue-500/30">
      <Toaster position="top-right" />
      
      {/* --- LEFT SIDE: PREMIUM VISUALS --- */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center p-12">
        {/* Deep Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#1E1B4B]"></div>
        
        {/* Animated Glow Orbs */}
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full 
        blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20 
        rounded-full blur-[120px]"></div>

        <div className="relative z-10 text-white max-w-lg">
          <div className="flex items-center gap-3 mb-10 group">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-4 rounded-2xl 
            shadow-[0_0_40px_rgba(37,99,235,0.4)] transition-transform group-hover:scale-105">
              <ShieldPlus size={40} className="text-white" />
            </div>
            <h1 className="text-4xl font-black tracking-tighter italic">Medicare<span className="text-blue-400 font-normal">+</span></h1>
          </div>
          
          <h2 className="text-6xl font-black leading-[1.1] mb-8 tracking-tight">
            The Future of <br /> 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-200">
              Healthcare Admin.
            </span>
          </h2>
          
          <p className="text-slate-400 text-xl font-medium leading-relaxed mb-10">
            Encrypted access to patient analytics, staff management, and automated pharmacy logistics.
          </p>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl flex items-center gap-6">
              {/* Single Admin Image */}
              <div className="relative">
                 <img 
                  className="w-14 h-14 rounded-full border-4 border-[#020617] object-cover shadow-2xl" 
                  src="/admin-avatar.png" 
                  alt="Admin" 
                />
                {/* Animated Green Dot for 'Online' status */}
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500
                 border-4 border-[#020617] rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
              </div>

                <div className="h-10 w-[1px] bg-white/10" />

                <div>
                  <p className="text-sm text-slate-300 font-bold uppercase tracking-[0.2em]">
                    Admin <span className="text-blue-400">Online</span>
                  </p>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">
                    System Level 4
                  </p>
                </div>
            </div>
          </div>
        </div>

      {/* --- RIGHT SIDE: DARK LOGIN FORM --- */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#020617] border-l border-white/5">
        <div className="w-full max-w-md">
          <div className="mb-12">
            <h3 className="text-4xl font-black text-white mb-3">Gateway Access</h3>
            <p className="text-slate-500 font-medium">Please enter your specialized credentials.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase 
              tracking-widest ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 
                group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@medicare.systems"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 
                  pl-12 pr-4 text-white placeholder:text-slate-600 focus:bg-white/10 
                  focus:border-blue-500/50 outline-none transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-xs font-bold text-blue-500 
                hover:text-blue-400">Recovery Path?</button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 
                group-focus-within:text-blue-500 transition-colors" size={20} />
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 
                  pl-12 pr-12 text-white placeholder:text-slate-600 focus:bg-white/10 
                  focus:border-blue-500/50 outline-none transition-all"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 
                  hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full relative group overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black py-5 rounded-2xl shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:shadow-blue-500/40 transition-all duration-300 flex items-center justify-center gap-2"
            >
              {loading ? <ButtonLoader /> : (
                <>
                  <span className="tracking-wider uppercase text-sm">Initialize Portal</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* <footer className="mt-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                  End-to-End Encryption Active
                </p>
            </div>
          </footer> */}
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;