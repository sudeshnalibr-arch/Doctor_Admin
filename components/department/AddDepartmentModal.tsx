"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Building2, Plus, Check, ShieldPlus } from 'lucide-react';
import { createDepartment } from '@/redux/slices/departmentSlice';
import { AppDispatch, RootState } from '@/redux/store';
import { toast } from 'react-toastify';

const AddDepartmentModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { createLoading } = useSelector((state: RootState) => state.department);
  
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);


  const handleClose = () => {
  clearForm(); // Reset state
  onClose();   // Parent's function to hide modal
};

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => nameInputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const clearForm = () => {
    setName("");
    setDescription("");
    nameInputRef.current?.focus();
  };

  const handleCreate = async (addMore: boolean) => {
    if (!name || !description) {
      toast.error("Please fill all fields");
      return;
    }

    const result = await dispatch(createDepartment({ name, description }));

    if (createDepartment.fulfilled.match(result)) {
      toast.success(`${name.toUpperCase()} registered!`);
      if (addMore) {
        clearForm(); // Autofocuses via the clearForm helper
      } else {
        onClose();
        clearForm();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#020617]/90 backdrop-blur-md">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-2xl bg-[#0F172A] rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-8 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-2xl shadow-inner">
                  <Building2 className="text-white" size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">New Department</h2>
                  <p className="text-blue-200/60 text-[10px] font-black uppercase tracking-[0.2em]">Medicare+ Global Registry</p>
                </div>
              </div>
              <button onClick={handleClose} className="text-white/40 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all">
                <X size={24} />
              </button>
            </div>

            {/* Form Fields */}
            <div className="p-10 space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-1">Department Name</label>
                <input 
                  ref={nameInputRef}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-slate-700 shadow-inner"
                  placeholder="e.g. RADIOLOGY"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-1">Service Description</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-slate-700 shadow-inner resize-none"
                  placeholder="Describe the clinical services provided..."
                />
              </div>
            </div>

            {/* Footer */}
            <div className="bg-white/5 p-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3 opacity-40">
                <ShieldPlus className="text-blue-500" size={24} />
                <span className="text-xs font-black text-white italic tracking-widest">MEDICARE+</span>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button onClick={handleClose} className="px-6 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors">
                  Cancel
                </button>
                
                <button 
                  disabled={createLoading}
                  onClick={() => handleCreate(true)}
                  className="px-6 py-3.5 bg-white/5 border border-white/10 text-blue-400 font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-white/10 hover:text-blue-300 transition-all flex items-center gap-2"
                >
                  <Plus size={14} /> Add More
                </button>

                <button 
                  disabled={createLoading}
                  onClick={() => handleCreate(false)}
                  className="px-8 py-3.5 bg-blue-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-500 shadow-lg shadow-blue-900/40 transition-all flex items-center gap-2"
                >
                  {createLoading ? "Saving..." : <><Check size={14} /> Create</>}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddDepartmentModal;