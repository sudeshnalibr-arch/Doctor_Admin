"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Stethoscope } from 'lucide-react';
import DoctorGrid from '@/components/registry/DoctorGrid';

interface DoctorListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  departmentId: string;
  departmentName: string;
}

const DoctorListDrawer = ({ isOpen, onClose, departmentId, departmentName }: DoctorListDrawerProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
          />

          {/* Drawer Slide-over */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-3xl bg-[#0F172A] border-l border-white/10 shadow-2xl z-[120] flex flex-col"
          >
            {/* Drawer Header */}
            <div className="p-8 border-b border-white/5 bg-gradient-to-b from-blue-600/10 to-transparent flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">
                  {departmentName} <span className="text-blue-500 font-normal">Doctors</span>
                </h2>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">
                  Department Registry Details
                </p>
              </div>
              <button 
                onClick={onClose} 
                className="p-3 bg-white/5 text-slate-400 hover:text-white hover:bg-red-500/20 rounded-2xl transition-all"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content Area: Reusing your DoctorGrid */}
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <DoctorGrid departmentId={departmentId} />
            </div>

            {/* Optional Footer Action */}
            <div className="p-6 border-t border-white/5 bg-white/5">
               <button className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 font-black text-xs uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all">
                 Download Staff Report
               </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DoctorListDrawer;