"use client";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldPlus } from "lucide-react";

export default function GlobalLoading() {
  // We track the auth loading state (triggered during logout/refresh)
  const { isLoading } = useSelector((state: RootState) => state.auth);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#020617]/80 backdrop-blur-md"
        >
          <div className="relative">
            {/* Spinning Ring */}
            <div className="h-24 w-24 rounded-full border-t-2 border-b-2 border-blue-500 animate-spin" />
            
            {/* Logo in center */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-500/50">
                <ShieldPlus size={24} className="text-white" />
              </div>
            </div>
          </div>
          
          <motion.p 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-slate-400 font-bold tracking-widest uppercase text-[10px]"
          >
            Securing Session...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}