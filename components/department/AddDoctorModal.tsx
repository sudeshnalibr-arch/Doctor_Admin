"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  UserPlus,
  Stethoscope,
  IndianRupee,
  ShieldCheck,
  Clock,
  Timer,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { addDoctor } from "@/redux/slices/doctorSlice";
import { toast } from "react-hot-toast";

interface AddDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  departmentId: string;
  departmentName: string;
}

const AddDoctorModal = ({
  isOpen,
  onClose,
  departmentId,
  departmentName,
}: AddDoctorModalProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);

  const initialFormState = {
    name: "",
    fees: "",
    startTime: "10:30",
    endTime: "14:00",
    slotDuration: 10,
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleSubmit = async (
    e: React.FormEvent,
    addAnother: boolean = false,
  ) => {
    e.preventDefault();

    // Basic Time Validation
    if (formData.startTime >= formData.endTime) {
      toast.error("End time must be later than start time");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        fees: formData.fees,
        departmentId: departmentId,
        schedule: {
          startTime: formData.startTime,
          endTime: formData.endTime,
          slotDuration: Number(formData.slotDuration),
        },
      };

      await dispatch(addDoctor(payload)).unwrap();
      toast.success(`${formData.name} registered successfully!`);

      setFormData(initialFormState);
      if (!addAnother) onClose();
    } catch (error: any) {
      toast.error(error || "Failed to create doctor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl bg-[#0F172A] rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-xl shadow-lg shadow-blue-900/40">
                  <UserPlus className="text-white" size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white italic uppercase tracking-tight">
                    New Practitioner
                  </h2>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    Dept: {departmentName}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-slate-500 hover:text-white transition-colors group"
              >
                <X
                  size={24}
                  className="group-hover:rotate-90 transition-transform duration-300"
                />
              </button>
            </div>

            <form
              onSubmit={(e) => handleSubmit(e, false)}
              className="p-8 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Full Name
                  </label>
                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 focus-within:border-blue-500/50 transition-colors">
                    <Stethoscope size={18} className="text-blue-500" />
                    <input
                      required
                      placeholder="Dr. Name"
                      className="bg-transparent text-sm text-white outline-none w-full font-bold"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                </div>

                {/* Fees */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Consultation Fees
                  </label>
                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 focus-within:border-emerald-500/50 transition-colors">
                    <IndianRupee size={18} className="text-emerald-500" />
                    <input
                      required
                      type="number"
                      placeholder="500"
                      className="bg-transparent text-sm text-white outline-none w-full font-bold"
                      value={formData.fees}
                      onChange={(e) =>
                        setFormData({ ...formData, fees: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="md:col-span-2 pt-4 border-t border-white/5">
                  <label className="text-[10px] font-black text-blue-500 uppercase tracking-widest ml-1">
                    Daily Shift Schedule
                  </label>
                </div>

                {/* Start Time */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Start Time
                  </label>
                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 focus-within:border-blue-500/50">
                    <Clock size={18} className="text-blue-500" />
                    <input
                      required
                      type="time"
                      className="bg-transparent text-sm text-white outline-none w-full font-bold [color-scheme:dark]"
                      value={formData.startTime}
                      onChange={(e) =>
                        setFormData({ ...formData, startTime: e.target.value })
                      }
                    />
                  </div>
                </div>

                {/* End Time */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    End Time
                  </label>
                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 focus-within:border-blue-500/50">
                    <Clock size={18} className="text-blue-500" />
                    <input
                      required
                      type="time"
                      className="bg-transparent text-sm text-white outline-none w-full font-bold [color-scheme:dark]"
                      value={formData.endTime}
                      onChange={(e) =>
                        setFormData({ ...formData, endTime: e.target.value })
                      }
                    />
                  </div>
                </div>

                {/* Slot Duration */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Slot Duration
                  </label>
                  <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 focus-within:border-blue-500/50">
                    <Timer size={18} className="text-blue-500" />
                    <select
                      className="bg-transparent text-sm text-white outline-none w-full font-bold appearance-none cursor-pointer"
                      value={formData.slotDuration}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          slotDuration: Number(e.target.value),
                        })
                      }
                    >
                      <option className="bg-[#0F172A]" value={10}>
                        10 Minutes
                      </option>
                      <option className="bg-[#0F172A]" value={15}>
                        15 Minutes
                      </option>
                      <option className="bg-[#0F172A]" value={20}>
                        20 Minutes
                      </option>
                      <option className="bg-[#0F172A]" value={30}>
                        30 Minutes
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Action Buttons Container */}
              <div className="flex flex-col gap-4 pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* <button 
                    disabled={loading}
                    type="button"
                    onClick={(e) => handleSubmit(e, true)}
                    className="py-4 bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all active:scale-95"
                  >
                    {loading ? "Saving..." : "Save & Add Another"}
                  </button> */}

                  <button
                    disabled={loading}
                    type="button"
                    onClick={(e) => handleSubmit(e, true)}
                    className="relative py-4 bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg
                          className="animate-spin h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        <span>Saving...</span>
                      </>
                    ) : (
                      "Save & Add Another"
                    )}
                  </button>

                  {/* <button
                    disabled={loading}
                    type="submit"
                    className="py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-xl shadow-blue-900/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                  >
                    {loading ? "Processing..." : "Finish Registration"}
                    {!loading && <ShieldCheck size={16} />}
                  </button> */}

                  <button
                    disabled={loading}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-xl shadow-blue-900/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>Finish Registration</span>
                        <ShieldCheck size={16} />
                      </>
                    )}
                  </button>
                </div>

                {/* Cancel Button - Full Width on bottom for clear exit */}
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3 flex items-center justify-center gap-2 text-slate-500 hover:text-red-400 font-black text-[10px] uppercase tracking-widest transition-colors group"
                >
                  <RotateCcw
                    size={14}
                    className="group-hover:-rotate-45 transition-transform"
                  />
                  Discard Changes & Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddDoctorModal;
