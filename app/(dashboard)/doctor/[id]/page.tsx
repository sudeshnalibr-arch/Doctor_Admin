
"use client";

import React, { useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { 
  ArrowLeft, Mail, Calendar, Clock, 
  ShieldCheck, Star, Briefcase, IndianRupee,
  CheckCircle2, Timer, ClipboardList
} from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchDoctors } from '@/redux/slices/doctorSlice';
import { fetchAcceptedAppointments, fetchAppointments } from '@/redux/slices/appointmentSlice';

const DoctorProfile = () => {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const { appointments = [], acceptedAppointments = [] } = useSelector((state: RootState) => state.appointments);

  const stats = useMemo(() => {
    const allRelatedAppointments = [
      ...(appointments || []), 
      ...(acceptedAppointments || [])
    ];

    const doctorAppointments = allRelatedAppointments.filter(apt => {
      const appointmentDocId = typeof apt.doctorId === 'object' ? apt.doctorId._id : apt.doctorId;
      return appointmentDocId === id;
    });

    const pendingCount = doctorAppointments.filter(a => a.status === 'Pending').length;
    const acceptedCount = doctorAppointments.filter(a => a.status === 'Confirmed' || a.status === 'Accepted').length;

    const recent = [...doctorAppointments]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    return {
      total: doctorAppointments.length,
      pending: pendingCount,
      accepted: acceptedCount,
      recent
    };
  }, [appointments, acceptedAppointments, id]);

  const { doctors } = useSelector((state: RootState) => state.doctor);
  const doctor = doctors.find((doc) => doc._id === id);

  useEffect(() => {
    dispatch(fetchDoctors({ limit: 100 }));
    dispatch(fetchAcceptedAppointments()); 
    dispatch(fetchAppointments({}));
  }, [dispatch]);

  if (!doctor) return <div className="p-20 text-white text-center font-black">Practitioner Not Found</div>;

  return (
    <div className="min-h-screen bg-[#020617] p-6 lg:p-12 space-y-8">
      {/* --- TOP NAVIGATION --- */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-slate-500 hover:text-white transition-all group"
      >
        <div className="p-2 bg-white/5 rounded-xl group-hover:bg-blue-600 transition-all">
          <ArrowLeft size={18} />
        </div>
        <span className="text-xs font-black uppercase tracking-widest">Back to Registry</span>
      </button>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* --- LEFT COLUMN: PROFILE CARD --- */}
        <div className="xl:col-span-1 space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#0F172A] rounded-[3rem] border border-white/5 p-8 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[50px]" />
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="h-32 w-32 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-600 p-1">
                <div className="h-full w-full rounded-[2.3rem] bg-[#0F172A] flex items-center justify-center">
                  <span className="text-4xl font-black text-white italic">{doctor.name.charAt(0)}</span>
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">{doctor.name}</h1>
                <p className="text-blue-500 text-xs font-black uppercase tracking-[0.2em] mt-1">{doctor.specialization}</p>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} className="fill-amber-500 text-amber-500" />)}
              </div>
            </div>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/5">
                <Mail className="text-slate-500" size={22} />
                <span className="text-sm text-slate-300 font-semibold">{doctor.email || 'doctor@medicare.com'}</span>
              </div>
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                <IndianRupee className="text-emerald-500" size={18} />
                <span className="text-sm text-slate-300 font-bold">₹{doctor.fees} Consultation Fee</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0F172A] p-6 rounded-[2rem] border border-white/5">
               <Briefcase className="text-blue-500 mb-2" size={20} />
               <p className="text-white font-black text-xl italic">{doctor.experience || '12'} Yrs</p>
               <p className="text-slate-500 text-[10px] font-black uppercase">Experience</p>
            </div>
            <div className="bg-[#0F172A] p-6 rounded-[2rem] border border-white/5">
               <ShieldCheck className="text-emerald-500 mb-2" size={20} />
               <p className="text-white font-black text-xl italic">98%</p>
               <p className="text-slate-500 text-[10px] font-black uppercase">Success Rate</p>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN --- */}
        <div className="xl:col-span-2 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <QuickStat title="Pending" value={stats.pending} icon={<Timer className="text-amber-500" />} color="amber" />
            <QuickStat title="Accepted" value={stats.accepted} icon={<CheckCircle2 className="text-emerald-500" />} color="emerald" />
            <QuickStat title="Total Visits" value={stats.total} icon={<ClipboardList className="text-blue-500" />} color="blue" />
          </div>

          {/* Performance Overview (Dynamic Patient Names) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0F172A] rounded-[3rem] border border-white/5 p-8 shadow-2xl"
          >
            <h3 className="text-lg font-black text-white uppercase italic tracking-tighter mb-6 flex items-center gap-2">
              <Calendar className="text-blue-500" size={20} />
              Recent Consultations
            </h3>

            <div className="space-y-4">
              {stats.recent.length > 0 ? (
                stats.recent.map((item, i) => (
                  <div key={i} className="group flex items-center justify-between p-5 bg-white/5 rounded-[2rem] border border-white/5 hover:border-blue-500/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 font-black italic">
                        {item.name?.charAt(0) || 'P'}
                      </div>
                      <div>
                        {/* Use the name field from the appointment payload */}
                        <p className="text-white font-bold">{item.name || `Patient ID: ${item.userId?.slice(-6)}`}</p>
                        <div className="flex items-center gap-3 text-slate-500 text-[10px] font-black uppercase mt-1">
                          <span className="flex items-center gap-1"><Calendar size={12}/> {new Date(item.date).toLocaleDateString()}</span>
                          <span className="flex items-center gap-1"><Clock size={12}/> {item.time}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      item.status === 'Confirmed' || item.status === 'Accepted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-slate-500 text-xs font-black uppercase">No consultation history found</div>
              )}
            </div>
          </motion.div>

          {/* Bio Section */}
          <div className="bg-[#0F172A] rounded-[3rem] border border-white/5 p-8 shadow-2xl">
            <h3 className="text-lg font-black text-white uppercase italic tracking-tighter mb-4">Professional Bio</h3>
            <p className="text-slate-400 text-sm font-bold leading-relaxed">
              {doctor.name} is a leading expert {doctor.specialization} with over {doctor.experience || '10'} years of clinical experience. 
              Known for a patient-centric approach and precision in medical procedures, they are a vital asset to the {doctor.departmentName || 'Medical'} unit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuickStat = ({ title, value, icon, color }: any) => (
  <div className="bg-[#0F172A] p-6 rounded-[2rem] border border-white/5 flex items-center justify-between group hover:border-white/10 transition-all">
    <div className="space-y-1">
      <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{title}</p>
      <p className="text-2xl font-black text-white italic">{value}</p>
    </div>
    <div className={`p-3 rounded-2xl bg-${color}-500/5 border border-${color}-500/10`}>
      {icon}
    </div>
  </div>
);

export default DoctorProfile;