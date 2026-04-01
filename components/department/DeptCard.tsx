"use client";

import React, { useState } from 'react';
import { Plus, Building2, ArrowRight, UserCheck, Trash2 } from 'lucide-react';
import AddDoctorModal from '@/components/department/AddDoctorModal';
import Swal from 'sweetalert2'; // Ensure sweetalert2 is installed
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store';
import { deleteDepartment } from '@/redux/slices/departmentSlice';

interface DeptCardProps {
  dept: {
    id: string;
    name: string;
    description: string;
    doctorCount: number;
  };
  onViewDoctors: () => void; // This triggers the Drawer in page.tsx
}

const DeptCard = ({ dept, onViewDoctors }: DeptCardProps) => {
    const dispatch = useDispatch<AppDispatch>();
  const [isAddDoctorOpen, setIsAddDoctorOpen] = useState(false);

const handleDelete = () => {
    Swal.fire({
      title: 'De-register Unit?',
      text: `Are you sure you want to remove the ${dept.name} department? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#2563eb', // Blue-600 to match your theme
      cancelButtonColor: '#1e293b', // Slate-800
      confirmButtonText: 'Yes, Delete Unit',
      background: '#0F172A',
      color: '#fff',
      customClass: {
        popup: 'rounded-[2rem] border border-white/10 shadow-2xl',
        title: 'font-black uppercase italic tracking-tighter',
        confirmButton: 'rounded-xl font-black uppercase text-xs tracking-widest px-6 py-3',
        cancelButton: 'rounded-xl font-black uppercase text-xs tracking-widest px-6 py-3'
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
       
            Swal.showLoading();
        try {
          await dispatch(deleteDepartment(dept.id)).unwrap();
          
          Swal.fire({
            title: 'Deleted!',
            text: 'The department has been removed from the registry.',
            icon: 'success',
            background: '#0F172A',
            color: '#fff',
            confirmButtonColor: '#2563eb',
            customClass: {
              popup: 'rounded-[2rem] border border-white/10',
              title: 'font-black uppercase italic tracking-tighter'
            }
          });
        } catch (error) {
          Swal.fire('Error', 'Failed to delete department', 'error');
        }
      }
    });
  };

  return (
    <>
      <div className="group relative bg-[#0F172A] rounded-[2.5rem] border
       border-white/5 p-7 overflow-hidden hover:border-blue-500/30 transition-all duration-500 shadow-xl">
        
        {/* Delete Trigger */}
        <button 
          onClick={handleDelete}
          className="absolute top-7 right-1 p-2 text-slate-600 hover:text-red-500
           hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={18} />
        </button>
        {/* Top Section: Icon & Counter */}
        <div className="flex justify-between items-start mb-6">
          <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
            <Building2 size={24} />
          </div>
          <div className="flex items-center gap-2 bg-blue-500/5 px-3 py-1.5 rounded-xl border border-white/5">
            <UserCheck size={12} className="text-blue-400" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {dept.doctorCount} Doctors
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-2 mb-8">
          <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">
            {dept.name}
          </h3>
          <p className="text-slate-500 text-sm font-bold leading-relaxed line-clamp-2">
            {dept.description}
          </p>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 gap-4 relative z-10">
          {/* View Doctors Button */}
          <button 
            onClick={onViewDoctors}
            className="flex items-center justify-center gap-1 py-3.5  bg-white/5 hover:bg-white/10
             text-white rounded-2xl border border-white/5 transition-all group/btn"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.15em]">View Doctors</span>
            <ArrowRight size={14} className="text-blue-500 group-hover/btn:translate-x-1 transition-transform" />
          </button>

          {/* Add Doctor Button */}
          <button 
            onClick={() => setIsAddDoctorOpen(true)}
            className="flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-500
             text-white rounded-2xl shadow-lg shadow-blue-900/40 transition-all active:scale-95"
          >
            <Plus size={14} strokeWidth={3} />
            <span className="text-[10px] font-black uppercase tracking-[0.15em]">Add Doctor</span>
          </button>
        </div>

        {/* Subtle Background Glow */}
        <div className="absolute -bottom-12 -left-12 h-32 w-32 bg-blue-600/5 blur-[60px] rounded-full group-hover:bg-blue-600/10 transition-all duration-700" />
      </div>

      {/* The Add Doctor Modal */}
      <AddDoctorModal 
        isOpen={isAddDoctorOpen}
        onClose={() => setIsAddDoctorOpen(false)}
        departmentId={dept.id}
        departmentName={dept.name}
      />
    </>
  );
};

export default DeptCard;