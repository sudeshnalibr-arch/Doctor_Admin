"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Stethoscope,
  Banknote,
  Building2,
  Lock,
  Clock,
  Timer,
  ShieldCheck,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { updateDoctor, fetchDepartments } from "@/redux/slices/doctorSlice";
import { toast } from "react-toastify";

const EditDoctorDrawer = ({ doctor, isOpen, onClose }: any) => {
  const dispatch = useDispatch<any>();
  const { departments, loading, error } = useSelector(
    (state: any) => state.doctor,
  );
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        setIsSuccess(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess]);

  const [formData, setFormData] = useState({
    name: "",
    fees: "",
    startTime: "10:30",
    endTime: "14:00",
    slotDuration: 10,
  });

  useEffect(() => {
    if (isOpen) {
      dispatch(fetchDepartments());
    }
  }, [isOpen, dispatch]);

  // Sync doctor data to state using the new nested schedule structure
  useEffect(() => {
    if (doctor) {
      setFormData({
        name: doctor.name || "",
        fees: doctor.fees || "",
        startTime: doctor.schedule?.startTime || "10:30",
        endTime: doctor.schedule?.endTime || "14:00",
        slotDuration: doctor.schedule?.slotDuration || 10,
      });
    }
  }, [doctor]);

  const departmentName = useMemo(() => {
    if (!departments || departments.length === 0) return "Loading...";
    const found = departments.find(
      (dep: any) => dep._id === doctor?.departmentId,
    );
    return found ? found.name : "Department not found";
  }, [departments, doctor?.departmentId]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    // Time Sequence Check
    if (formData.startTime >= formData.endTime) {
      toast.warn("End time must be later than start time! 🕒");
      return;
    }

    // Construct payload to match doctor create structure
    const payload = {
      id: doctor._id,
      name: formData.name,
      fees: formData.fees,
      schedule: {
        startTime: formData.startTime,
        endTime: formData.endTime,
        slotDuration: Number(formData.slotDuration),
      },
    };

    try {
      await dispatch(updateDoctor(payload as any)).unwrap();

      toast.success("Doctor Records Updated! 🩺");
      setTimeout(() => {
        onClose();
        }, 1500);
    } catch (error: any) {
      toast.error(error || "Failed to Update Doctor!!!");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0F172A] border-l 
            border-white/10 z-[110] p-8 shadow-2xl overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="space-y-1">
                <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">
                  Update <span className="text-blue-500">Profile</span>
                </h2>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                  Medical Practitioner ID: {doctor?._id?.slice(-6)}
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-slate-500 hover:text-white transition-colors outline-none"
              >
                <X size={32} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6 pb-10">
              {/* Department - Read Only */}
              <div className="space-y-2 opacity-60">
                <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 
                uppercase tracking-widest ml-1">
                  <Building2 size={14} /> Organization Unit
                </label>
                <div className="relative">
                  <input
                    readOnly
                    value={departmentName}
                    className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl text-slate-400 
                    font-bold outline-none cursor-not-allowed"
                  />
                  <Lock
                    size={14}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
                  />
                </div>
              </div>

              {/* Editable Fields */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    <Stethoscope size={14} className="text-blue-500" />{" "}
                    Practitioner Name
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-bold outline-none focus:border-blue-500/50 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    <Banknote size={14} className="text-emerald-500" />{" "}
                    Consultation Fees (INR)
                  </label>
                  <input
                    required
                    type="number"
                    value={formData.fees}
                    onChange={(e) =>
                      setFormData({ ...formData, fees: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-bold outline-none focus:border-emerald-500/50 transition-all"
                  />
                </div>
              </div>

              {/* Schedule Management */}
              <div className="pt-6 space-y-4 border-t border-white/5">
                <label className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest ml-1">
                  <Clock size={14} /> Shift & Timing Configuration
                </label>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      Start Time
                    </label>
                    <input
                      type="time"
                      required
                      value={formData.startTime}
                      onChange={(e) =>
                        setFormData({ ...formData, startTime: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-bold outline-none focus:border-blue-500/50 [color-scheme:dark]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">
                      End Time
                    </label>
                    <input
                      type="time"
                      required
                      value={formData.endTime}
                      onChange={(e) =>
                        setFormData({ ...formData, endTime: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-bold outline-none focus:border-blue-500/50 [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    <Timer size={14} className="text-blue-500" /> Slot Interval
                    (Minutes)
                  </label>
                  <select
                    value={formData.slotDuration}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        slotDuration: Number(e.target.value),
                      })
                    }
                    className="w-full bg-white/5 border border-white/10 p-4 rounded-2xl text-white font-bold outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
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

              <div className="pt-8">
                {/* <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black uppercase text-xs tracking-widest rounded-2xl shadow-xl shadow-blue-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {loading ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={18} />
                      <span>Commit Changes</span>
                    </>
                  )}
                </button> */}

                <button
                  type="submit"
                  disabled={loading || isSuccess}
                  className={`
                             w-full py-4 font-black uppercase text-xs tracking-widest 
                            rounded-2xl shadow-xl transition-all duration-500 flex items-center justify-center gap-2
                          ${
                            isSuccess
                          ? "bg-gradient-to-r from-emerald-500 to-teal-600 shadow-emerald-900/40 scale-[1.02] ring-2 ring-emerald-400/20"
                          : "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-900/40 hover:scale-[1.02] active:scale-[0.98]"
                          }
                          disabled:opacity-90 disabled:cursor-not-allowed
                        `}
                        >
                      {loading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : isSuccess ? (
                        <>
                          <CheckCircle2 size={18} className="animate-bounce" />
                          <span>Changes Committed</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck size={18} />
                          <span>Commit Changes</span>
                        </>
                      )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full mt-4 py-2 text-slate-500 hover:text-red-400 text-[10px] font-black uppercase tracking-[0.2em] transition-colors"
                >
                  Discard Edits
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default EditDoctorDrawer;
