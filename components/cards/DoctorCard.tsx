
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Trash2, 
  Edit3, 
  IndianRupee, 
  User, 
  Clock, 
  Timer,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { Doctor } from '@/redux/slices/doctorSlice';
import { confirmDelete } from '@/components/common/CustomAlert';

interface DoctorCardProps {
  doctor: Doctor;
  onDelete: (id: string) => void;
  onEdit: (doctor: Doctor) => void;
}

const DoctorCard = ({ doctor, onDelete, onEdit }: DoctorCardProps) => {
  
  // Sweet Alert Integration
 const handleDeleteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    confirmDelete(
      "De-register Doctor?",
      `Are you sure you want to remove Dr. ${doctor.name}?`,
      () => onDelete(doctor._id)
    );
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onEdit) {
      onEdit(doctor);
    }
  };

  // return (
  //   <motion.div 
  //     initial={{ opacity: 0, y: 20 }}
  //     animate={{ opacity: 1, y: 0 }}
  //     whileHover={{ y: -5 }}
  //     className="group relative bg-[#0F172A] rounded-[2.5rem] border border-white/5 p-6 shadow-2xl transition-all hover:border-blue-500/30 overflow-hidden"
  //   >
  //     {/* Dynamic Background Glow */}
  //     <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-600/5 blur-[80px] group-hover:bg-blue-600/10 transition-all" />

  //     {/* Header: Identity & Action Bar */}
  //     <div className="flex justify-between items-start mb-6">
  //       <div className="relative">
  //         <div className="h-20 w-20 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl bg-slate-900 flex items-center justify-center">
  //           {doctor.image ? (
  //             <img 
  //               src={doctor.image} 
  //               alt={doctor.name} 
  //               className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
  //             />
  //           ) : (
  //             <User size={32} className="text-slate-700" />
  //           )}
  //         </div>
  //         {/* Professional Verification Badge */}
  //         <div className="absolute -bottom-2 -right-2 h-7 w-7 rounded-full border-4 border-[#0F172A] flex items-center justify-center bg-blue-600 shadow-lg">
  //            <ShieldCheck size={12} className="text-white" />
  //         </div>
  //       </div>

  //       {/* Control Cluster */}
  //       <div className="flex gap-2">
  //         <button 
  //           onClick={() => onEdit(doctor)}
  //           className="p-3 rounded-xl bg-white/5 text-slate-400 hover:bg-blue-600 hover:text-white transition-all border border-white/5 group/edit"
  //           title="Open Edit Drawer"
  //         >
  //           <Edit3 size={16} className="group-hover/edit:rotate-12 transition-transform" />
  //         </button>
  //         <button 
  //           onClick={handleDelete}
  //           className="p-3 rounded-xl bg-red-500/5 text-red-500/40 hover:bg-red-500 hover:text-white transition-all border border-red-500/10 group/del"
  //           title="Delete Doctor Profile"
  //         >
  //           <Trash2 size={16} className="group-hover/del:shake" />
  //         </button>
  //       </div>
  //     </div>

  //     {/* Profile Content */}
  //     <div className="space-y-4">
  //       <div>
  //         <h3 className="text-xl font-black text-white tracking-tighter uppercase italic truncate">
  //           Dr. {doctor.name}
  //         </h3>
  //         <div className="flex items-center gap-2 mt-1 text-blue-500">
  //           <Stethoscope size={14} />
  //           <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">
  //             {doctor.specialization || "General Physician"}
  //           </p>
  //         </div>
  //       </div>

  //       {/* Finance & Timing Stats */}
  //       <div className="grid grid-cols-2 gap-3">
  //         <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
  //           <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Fee per Visit</p>
  //           <div className="flex items-center gap-1 text-emerald-400 font-black text-sm">
  //             <IndianRupee size={14} />
  //             <span>{doctor.fees || "0"}</span>
  //           </div>
  //         </div>

  //         <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
  //           <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Slot Window</p>
  //           <div className="flex items-center gap-1 text-blue-400 font-black text-sm">
  //             <Timer size={14} />
  //             <span>{doctor.schedule?.slotDuration || 10}m</span>
  //           </div>
  //         </div>
  //       </div>

  //       {/* Shift Visualization */}
  //       <div className="mt-2 pt-4 border-t border-white/5 space-y-3">
  //         <div className="flex justify-between items-center">
  //           <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
  //             <Clock size={10} className="text-blue-500" /> Active Shift
  //           </p>
  //           <span className="text-[8px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 font-bold border border-blue-500/20">
  //             DAILY
  //           </span>
  //         </div>
          
  //         <div className="flex items-center justify-between bg-black/40 px-4 py-3 rounded-2xl border border-white/5">
  //            <div className="text-left">
  //               <p className="text-[8px] text-slate-500 font-bold uppercase mb-0.5">Start</p>
  //               <p className="text-xs text-white font-black">{doctor.schedule?.startTime || "--:--"}</p>
  //            </div>
             
  //            {/* Decorative Timeline line */}
  //            <div className="relative flex-1 px-4 flex items-center justify-center">
  //               <div className="h-[2px] w-full bg-slate-800" />
  //               <div className="absolute h-1.5 w-1.5 rounded-full bg-blue-600 shadow-[0_0_8px_#2563eb]" />
  //            </div>

  //            <div className="text-right">
  //               <p className="text-[8px] text-slate-500 font-bold uppercase mb-0.5">End</p>
  //               <p className="text-xs text-white font-black">{doctor.schedule?.endTime || "--:--"}</p>
  //            </div>
  //         </div>
  //       </div>

  //       {/* Informational Footer */}
  //       <div className="pt-2 flex items-center justify-center gap-2 text-[9px] font-bold text-slate-600 uppercase tracking-widest">
  //          <span>Manage appointments via specialized list</span>
  //          <ChevronRight size={12} />
  //       </div>
  //     </div>
  //   </motion.div>
  // );

return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-[#0F172A] rounded-[2.5rem] border border-white/5 p-6 shadow-2xl transition-all hover:border-blue-500/30 overflow-hidden"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-600/5 blur-[80px]" />

      <div className="flex justify-between items-start mb-6">
        <div className="relative">
          <div className="h-20 w-20 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl bg-slate-900 flex items-center justify-center">
            {doctor.image ? (
              <img src={doctor.image} alt="" className="h-full w-full object-cover" />
            ) : (
              <User size={32} className="text-slate-700" />
            )}
          </div>
          <div className="absolute -bottom-2 -right-2 h-7 w-7 rounded-full border-4 border-[#0F172A] flex items-center justify-center bg-blue-600 shadow-lg">
             <ShieldCheck size={12} className="text-white" />
          </div>
        </div>

        {/* Action Cluster - High Z-Index for clickability */}
        <div className="flex gap-2 relative z-50">
          <button 
            type="button"
            onClick={handleEditClick}
            className="p-3 rounded-xl bg-white/5 text-slate-400 hover:bg-blue-600 hover:text-white transition-all border border-white/5 active:scale-90"
          >
            <Edit3 size={16} />
          </button>
          <button 
            type="button"
            onClick={handleDeleteClick}
            className="p-3 rounded-xl bg-red-500/5 text-red-500/40 hover:bg-red-500 hover:text-white transition-all border border-red-500/10 active:scale-90"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-black text-white tracking-tighter uppercase italic truncate">
            {doctor.name}
          </h3>
          <div className="flex items-center gap-2 mt-1 text-blue-500">
            <Stethoscope size={14} />
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">
              {doctor.specialization || "Medical Staff"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Fee</p>
            <div className="flex items-center gap-1 text-emerald-400 font-black text-sm">
              <IndianRupee size={14} />
              <span>{doctor.fees}</span>
            </div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Slot</p>
            <div className="flex items-center gap-1 text-blue-400 font-black text-sm">
              <Timer size={14} />
              <span>{doctor.schedule?.slotDuration}m</span>
            </div>
          </div>
        </div>

        <div className="mt-2 pt-4 border-t border-white/5">
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
            <Clock size={10} className="text-blue-500" /> Shift Timings
          </p>
          <div className="flex items-center justify-between bg-black/40 px-4 py-3 rounded-2xl border border-white/5">
             <div className="text-left">
                <p className="text-[8px] text-slate-500 font-bold uppercase">Start</p>
                <p className="text-xs text-white font-black">{doctor.schedule?.startTime}</p>
             </div>
             <div className="h-[1px] flex-1 bg-slate-800 mx-4" />
             <div className="text-right">
                <p className="text-[8px] text-slate-500 font-bold uppercase">End</p>
                <p className="text-xs text-white font-black">{doctor.schedule?.endTime}</p>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DoctorCard;