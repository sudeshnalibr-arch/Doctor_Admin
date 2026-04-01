"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  subtext: string;
  icon: React.ReactElement;
  isCurrency?: boolean;
}

export const StatCard = ({ label, value, subtext, icon, isCurrency }: StatCardProps) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }} 
    className="relative overflow-hidden p-6 rounded-[2.5rem] text-left transition-all
               bg-white/[0.03] backdrop-blur-xl 
               border border-white/10 
               shadow-[0_20px_50px_rgba(0,0,0,0.5)]
               before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/[0.05] before:to-transparent before:pointer-events-none group"
  >
    {/* Decorative Background Icon */}
    <div className="absolute -right-6 -top-6 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
      {React.cloneElement(icon, { size: 140 })}
    </div>

    <div className="relative z-10 space-y-4">
      <div className="h-12 w-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shadow-inner text-white">
        {React.cloneElement(icon, { size: 22 })}
      </div>

      <div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
          {label}
        </p>
        <h2 className="text-4xl font-black italic tracking-tighter text-white">
          {isCurrency && <span className="text-lg align-top mr-1 font-normal">₹</span>}
          {value}
        </h2>
        
        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center justify-center h-4 w-4 rounded-full bg-emerald-500/20">
            <TrendingUp size={10} className="text-emerald-500" />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            {subtext}
          </p>
        </div>
      </div>
    </div>
  </motion.div>
);