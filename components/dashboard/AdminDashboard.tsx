
"use client";

import { useEffect, useMemo, useState } from "react"; 
import { useSelector, useDispatch } from "react-redux";
import {
  Stethoscope,
  CalendarCheck,
  Activity,
  IndianRupee,
  Building2,
  Clock,
  User,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { RootState, AppDispatch } from "@/redux/store";
import { motion, AnimatePresence } from "framer-motion";

import { fetchDoctors } from "@/redux/slices/doctorSlice";
import { fetchAcceptedAppointments } from "@/redux/slices/appointmentSlice";
import { fetchDepartments } from "@/redux/slices/departmentSlice";

const AdminDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  // --- INDEPENDENT PAGINATION STATES ---
  const [deptPage, setDeptPage] = useState(1);
  const itemsPerPageDept = 6;
  
  const [schedulePage, setSchedulePage] = useState(1);
  const itemsPerPageSchedule = 4; 

  const { doctors = [], total = 0 } = useSelector((state: RootState) => state.doctor);
  const { acceptedAppointments = [] } = useSelector((state: RootState) => state.appointments);
  const { department = [] } = useSelector((state: RootState) => state.department);

  useEffect(() => {
    dispatch(fetchDoctors({ limit: 100 }));
    dispatch(fetchAcceptedAppointments());
    dispatch(fetchDepartments());
  }, [dispatch]);

  const analytics = useMemo(() => {
    const revenue = acceptedAppointments.reduce((acc, apt) => {
      const doc = doctors.find((d) => d._id === apt.doctorId);
      return acc + (Number(doc?.fees) || 0);
    }, 0);

  //   const formattedIntl = new Intl.NumberFormat('en-US', {
  //   notation: 'compact',
  //   maximumFractionDigits: 1,
  // }).format(revenue);

  // Indian Format (e.g., 1L, 10.5L, 1Cr)
  const formattedIndian = new Intl.NumberFormat('en-IN', {
    notation: 'compact',
    maximumFractionDigits: 1,
    style: 'currency',
    currency: 'INR',
  }).format(revenue);

  // return { 
  //   raw: revenue, 
  //   display: formattedIndian // Or formattedIntl
  // };

    const doctorStats = doctors
      .map((doc) => ({
        ...doc,
        bookingCount: acceptedAppointments.filter((apt) => apt.doctorId === doc._id).length,
      }))
      .sort((a, b) => b.bookingCount - a.bookingCount)
      .slice(0, 5);

    const deptStats = department.map((dept) => {
      const count = acceptedAppointments.filter((apt) => {
        const doc = doctors.find((d) => d._id === apt.doctorId);
        if (!doc) return false;
        return (
          doc.department?._id === dept._id || 
          doc.departmentId === dept._id || 
          doc.department?.name?.toLowerCase() === dept.name?.toLowerCase()
        );
      }).length;
      return { name: dept.name, count };
    });

   

//  using 'en-CA' for YYYY-MM-DD because it respects local time 
    const todayStr = new Date().toLocaleDateString('en-CA'); 

    const todaysAppointments = acceptedAppointments
      .filter(apt => {
        const aptDate = new Date(apt.date).toLocaleDateString('en-CA');
        return aptDate === todayStr;
      })
      .map(apt => {
        const doc = doctors.find(d => d._id === apt.doctorId);
        return {
          id: apt._id,
          patientName: apt.name,
          doctorName: doc?.name || "Unknown Doctor",
          deptName: doc?.department?.name || "General",
          fees: doc?.fees || "0",
          time: apt.time,
        };
      });

    return { revenue, doctorStats, deptStats, todaysAppointments, display: formattedIndian };
  }, [doctors, acceptedAppointments, department]);

  // --- PAGINATION CALCULATIONS ---
  const totalDeptPages = Math.ceil(analytics.deptStats.length / itemsPerPageDept);
  const currentDeptData = analytics.deptStats.slice(
    (deptPage - 1) * itemsPerPageDept,
    deptPage * itemsPerPageDept
  );

  const totalSchedulePages = Math.ceil(analytics.todaysAppointments.length / itemsPerPageSchedule);
  const currentScheduleData = analytics.todaysAppointments.slice(
    (schedulePage - 1) * itemsPerPageSchedule,
    schedulePage * itemsPerPageSchedule
  );

  return (
    <div className="p-3 space-y-8 min-h-screen bg-[#020617] text-white relative overflow-hidden">
      
      {/* KPI SECTION */}
      <div className="relative p-6 max-w-[1600px] rounded-[3rem] bg-white/[0.05] border border-white/8 shadow-2xl">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Estimated Revenue" value={analytics.revenue.toLocaleString("en-IN")} icon={<IndianRupee className="text-emerald-500" />} isCurrency subtext="From accepted visits" />
          <StatCard label="Confirmed Visits" value={acceptedAppointments.length} icon={<CalendarCheck className="text-blue-500" />} subtext="7-day window" />
          <StatCard label="Total Doctors" value={total} icon={<Stethoscope className="text-purple-500" />} subtext="Specialists" />
          <StatCard label="Total Departments" value={department.length} icon={<Building2 className="text-amber-500" />} subtext="Medical Units" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* DEPARTMENT VOLUME WITH RESTORED PAGINATION */}
        <div className="lg:col-span-2 bg-[#0F172A] p-8 rounded-[2.5rem] border border-white/5 flex flex-col justify-between shadow-2xl">
          <div>
            <h3 className="text-xl font-black italic uppercase mb-2 tracking-tight">Departmental Volume</h3>
             <p className="text-[10px] font-bold text-gray-400/80 italic uppercase tracking-tight mb-8">
                Accepted appointments
             </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentDeptData.map((dept, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  key={dept.name} 
                  className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all"
                >
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{dept.name}</p>
                  <div className="flex justify-between items-end">
                    <span className="text-2xl font-black italic">{dept.count}</span>
                    <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-tighter">Active Load</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dept Pagination Footer */}
          {totalDeptPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8 pt-6 border-t border-white/5">
              <button 
                disabled={deptPage === 1} 
                onClick={() => setDeptPage(p => p - 1)}
                className="px-4 py-2 bg-white/5 rounded-lg text-[10px] font-black uppercase tracking-widest disabled:opacity-30 hover:bg-white/10 transition-colors"
              >Prev</button>
              <span className="text-[10px] font-black text-slate-500">Page {deptPage} of {totalDeptPages}</span>
              <button 
                disabled={deptPage === totalDeptPages} 
                onClick={() => setDeptPage(p => p + 1)}
                className="px-4 py-2 bg-white/5 rounded-lg text-[10px] font-black uppercase tracking-widest disabled:opacity-30 hover:bg-white/10 transition-colors"
              >Next</button>
            </div>
          )}
        </div>

        {/* PREMIER PERFORMERS */}
        <div className="bg-[#0F172A] p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
          <h3 className="text-xl font-black italic uppercase mb-2 tracking-tight">Premier Performers</h3>
            <p className="text-[10px] font-bold text-gray-400/80 italic uppercase tracking-tight mb-9">
              Specialist Doctors
           </p>
          <div className="space-y-8">
            {analytics.doctorStats.map((doc) => (
              <div key={doc._id} className="flex items-center gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center font-black italic text-white shadow-lg group-hover:scale-110 transition-transform">{doc.name?.charAt(0)}</div>
                <div className="flex-1 text-left">
                  <p className="text-xs font-black uppercase text-white group-hover:text-blue-400 transition-colors">{doc.name}</p>
                  <p className="text-[9px] text-slate-500 font-black uppercase tracking-tighter">{doc.specialization}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-blue-400">{doc.bookingCount}</p>
                  <p className="text-[8px] text-slate-600 font-bold uppercase">Visits</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FULL LENGTH: DAILY CONSULTATION SCHEDULE */}
      <div className="bg-[#0F172A] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
        

        <div className="p-8 bg-slate-900/50 flex justify-between items-center border-b border-white/5">
            <div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">Daily Consultation Schedule</h3>
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mt-1">Real-time Patient Flow</p>
             </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-[10px] font-black text-slate-500 uppercase">Current Session</p>
                  <p className="text-xs font-bold text-white italic">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</p>
                </div>
                <div className="h-10 w-10 bg-blue-500/10 rounded-full border border-blue-500/20 flex items-center justify-center"><Clock size={18} className="text-blue-400" /></div>
              </div>
          </div>

        {/* <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-3">
            <thead>
              <tr className="text-[10px] font-black uppercase text-slate-500 tracking-widest">
                <th className="px-6 pb-2">Patient</th>
                <th className="px-6 pb-2">Practitioner</th>
                <th className="px-6 pb-2">Department</th>
                <th className="px-6 pb-2">Consultation Fee</th>
                <th className="px-6 pb-2 text-center">Time Slot</th>
                <th className="px-6 pb-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentScheduleData.length > 0 ? (
                currentScheduleData.map((apt) => (
                  <motion.tr key={apt.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/[0.02] hover:bg-white/[0.05] transition-all group">
                    <td className="px-6 py-4 rounded-l-2xl border-y border-l border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-blue-400 font-bold text-[10px] border border-white/5">{apt.patientName.charAt(0)}</div>
                        <span className="text-sm font-bold text-slate-200">{apt.patientName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-y border-white/5 font-black italic uppercase text-xs text-blue-400">Dr. {apt.doctorName.replace("Dr. ", "")}</td>
                    <td className="px-6 py-4 border-y border-white/5"><span className="px-3 py-1 bg-white/5 rounded-lg text-[9px] font-black uppercase text-slate-400 tracking-tighter border border-white/5">{apt.deptName}</span></td>
                    <td className="px-6 py-4 border-y border-white/5 font-bold text-emerald-500 text-sm">₹{apt.fees}</td>
                    <td className="px-6 py-4 border-y border-white/5 text-center"><span className="px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-[10px] font-black italic border border-blue-500/20">{apt.time}</span></td>
                    <td className="px-6 py-4 rounded-r-2xl border-y border-r border-white/5 text-right">
                      <button className="p-2 bg-white/5 hover:bg-blue-600 rounded-lg transition-all text-slate-400 hover:text-white border border-white/5 group-hover:border-blue-400"><ExternalLink size={14} /></button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr><td colSpan={6} className="py-20 text-center text-slate-600 font-black uppercase tracking-[0.3em] text-[10px] italic">Queue is currently empty for today</td></tr>
              )}
            </tbody>
          </table>
        </div> */}
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-3">
            <thead>
              <tr className="text-[10px] font-black uppercase text-slate-500 tracking-widest">
                <th className="px-6 pb-2">Patient</th>
                <th className="px-6 pb-2">Practitioner</th>
                <th className="px-6 pb-2">Department</th>
                <th className="px-6 pb-2">Consultation Fee</th>
                <th className="px-6 pb-2 text-center">Time Slot</th>
                <th className="px-6 pb-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentScheduleData.length > 0 ? (
                currentScheduleData.map((apt) => (
                  <motion.tr key={apt.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/[0.02] hover:bg-white/[0.05] transition-all group">
                    <td className="px-6 py-4 rounded-l-2xl border-y border-l border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-blue-400 font-bold text-[10px] border border-white/5">{apt.patientName.charAt(0)}</div>
                        <span className="text-sm font-bold text-slate-200">{apt.patientName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 border-y border-white/5 font-black italic uppercase text-xs text-blue-400">Dr. {apt.doctorName.replace("Dr. ", "")}</td>
                    <td className="px-6 py-4 border-y border-white/5"><span className="px-3 py-1 bg-white/5 rounded-lg text-[9px] font-black uppercase text-slate-400 tracking-tighter border border-white/5">{apt.deptName}</span></td>
                    <td className="px-6 py-4 border-y border-white/5 font-bold text-emerald-500 text-sm">₹{apt.fees}</td>
                    <td className="px-6 py-4 border-y border-white/5 text-center"><span className="px-4 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-[10px] font-black italic border border-blue-500/20">{apt.time}</span></td>
                    <td className="px-6 py-4 rounded-r-2xl border-y border-r border-white/5 text-right">
                      <button className="p-2 bg-white/5 hover:bg-blue-600 rounded-lg transition-all text-slate-400 hover:text-white border border-white/5 group-hover:border-blue-400"><ExternalLink size={14} /></button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr><td colSpan={6} className="py-20 text-center text-slate-600 font-black uppercase tracking-[0.3em] text-[10px] italic">No appointments found for today</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* SCHEDULE PAGINATION FOOTER */}
        {totalSchedulePages > 1 && (
          <div className="p-6 bg-[#0B1222] border-t border-white/5 flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Listing {currentScheduleData.length} entries — Page {schedulePage} of {totalSchedulePages}</span>
            <div className="flex gap-2">
              <button 
                disabled={schedulePage === 1} 
                onClick={() => setSchedulePage(p => p - 1)}
                className="p-2.5 bg-white/5 border border-white/10 rounded-xl disabled:opacity-10 hover:bg-white/10 hover:border-blue-500/50 transition-all text-blue-400"
              ><ChevronLeft size={16} /></button>
              <button 
                disabled={schedulePage === totalSchedulePages} 
                onClick={() => setSchedulePage(p => p + 1)}
                className="p-2.5 bg-white/5 border border-white/10 rounded-xl disabled:opacity-10 hover:bg-white/10 hover:border-blue-500/50 transition-all text-blue-400"
              ><ChevronRight size={16} /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


const StatCard = ({ label, value, subtext, icon, isCurrency }: any) => (
  <motion.div
    whileHover={{ 
      y: -8,
      borderColor: "rgba(59, 130, 246, 0.5)", // Blue border on hover
      backgroundColor: "rgba(17, 26, 41, 0.8)" // Slightly brighter slate on hover
    }}
    transition={{ type: "spring", stiffness: 300 }}
    className="bg-slate-900/40 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/10 relative overflow-hidden text-left cursor-default group"
  >
    {/* Hover Glow Effect */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/8 to-transparent opacity-10 group-hover:opacity-70 transition-opacity duration-500" />
    
    <div className="relative z-10 space-y-4">
      {/* Icon Container with hover animation */}
      <div className="h-10 w-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 text-white group-hover:scale-110 group-hover:border-blue-500/50 transition-all duration-300">
        {icon}
      </div>

      <div>
        <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] group-hover:text-slate-200 transition-colors">
          {label}
        </p>
        <h2 className="text-4xl font-black italic tracking-tighter my-1.5 text-white group-hover:text-blue-50">
          {isCurrency && <span className="text-emerald-500 mr-1 not-italic text-3xl">₹</span>}
          {value}
        </h2>
        
        <div className="flex items-center gap-2 mt-5">
           <div className="flex items-center justify-center h-4 w-4 rounded-full bg-blue-500/10">
              <Activity size={10} className="text-blue-500 animate-pulse" />
           </div>
           <p className="text-[9px] font-bold text-slate-500 uppercase flex items-center ">
             {subtext}
           </p>
        </div>
      </div>
    </div>

    {/* Subtle bottom border accent that glows on hover */}
    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r
     from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-500" />
  </motion.div>
);

export default AdminDashboard;