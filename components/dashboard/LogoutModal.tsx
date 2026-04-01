"use client";

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, AlertCircle, X } from 'lucide-react';

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading: boolean;
}

const LogoutModal = ({ isOpen, onClose, onConfirm, loading }: LogoutModalProps) => {

  useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'; // Lock scroll
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = 'unset'; // Unlock scroll
      window.removeEventListener('keydown', handleEsc);
    };
  }
}, [isOpen, onClose]);
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-[#0F172A] p-8 shadow-2xl shadow-blue-900/20"
          >
            {/* Top Glow Decor */}
            <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-blue-600/20 blur-[60px]" />

            <div className="relative z-10">
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute -top-2 -right-2 p-2 text-slate-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              {/* Icon & Title */}
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500 ring-1 ring-red-500/20">
                  <AlertCircle size={32} />
                </div>
                
                <h3 className="mb-2 text-2xl font-black text-white tracking-tight">
                  Terminate Session?
                </h3>
                <p className="mb-8 text-slate-400 font-medium">
                  Are you sure you want to log out? You will need to re-authenticate to access the Medicare+ dispensary records.
                </p>

                {/* Actions */}
                <div className="flex w-full flex-col gap-3">
                  <button
                    disabled={loading}
                    onClick={onConfirm}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 py-4 font-black text-white shadow-lg shadow-red-900/20 transition-all hover:from-red-500 hover:to-rose-500 active:scale-[0.98] disabled:opacity-50"
                  >
                    {loading ? (
                       <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                      <>
                        <LogOut size={18} />
                        <span>Confirm Logout</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={onClose}
                    className="w-full rounded-xl bg-white/5 py-4 font-bold text-slate-300 transition-all hover:bg-white/10 hover:text-white"
                  >
                    Keep Session Active
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LogoutModal;