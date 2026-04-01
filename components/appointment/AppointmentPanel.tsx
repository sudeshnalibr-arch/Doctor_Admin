"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Check,
  X,
  Calendar,
  Clock,
  LayoutGrid,
  ListChecks,
  Activity,
  Users,
  Stethoscope,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { AppDispatch, RootState } from "@/redux/store";
import {
  fetchAppointments,
  fetchAcceptedAppointments,
  confirmAppointment,
  cancelAppointment,
} from "@/redux/slices/appointmentSlice";
import { fetchDoctors } from "@/redux/slices/doctorSlice";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

const AppointmentPanel = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeTab, setActiveTab] = useState<"pending" | "accepted">("pending");
  const [searchQuery, setSearchQuery] = useState("");
  // --- PAGINATION STATE ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // You can change this to 10 or 20

  const { appointments, acceptedAppointments } = useSelector(
    (state: RootState) => state.appointments,
  );
  const { doctors, page, limit, filters } = useSelector(
    (state: RootState) => state.doctor,
  );

  useEffect(() => {
    dispatch(fetchAppointments({}));
    dispatch(fetchAcceptedAppointments());
    // Fetching doctors with a larger limit or a specific fetch for all
    dispatch(fetchDoctors({ page, limit: 100, status: "Active" }));
  }, [dispatch]);

  const getDoctorName = (doctorId: string) => {
    const doc = doctors.find((d) => d._id === doctorId);
    return doc ? doc.name : "Unknown Specialist";
  };

  // Reset to page 1 whenever we switch tabs or search
useEffect(() => {
  setCurrentPage(1);
}, [activeTab, searchQuery]);

// handle confirm or cancel
  const handleAction = (id: string, type: "confirm" | "cancel") => {
    const isConfirm = type === "confirm";
    Swal.fire({
      title: "Are you sure?",
      text: `Do you want to ${type} this appointment?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: isConfirm ? "#10b981" : "#ef4444",
      cancelButtonColor: "#334155",
      confirmButtonText: isConfirm ? "Yes, confirm it!" : "Yes, cancel it!",
      background: "#0f172a",
      color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) {
        if (isConfirm) {
          dispatch(confirmAppointment(id));
        } else {
          dispatch(cancelAppointment(id));
        }

        setCurrentPage(1);
      }
    });
  };

  const displayData = useMemo(() => {
    const rawList =
      activeTab === "pending" ? appointments : acceptedAppointments;
      const list = Array.isArray(rawList) ? rawList : [];

    return list.filter((apt) => {
      const doctorName = getDoctorName(apt.doctorId).toLowerCase();
      const patientName = (apt.name || "").toLowerCase();
      const query = searchQuery.toLowerCase();
      return doctorName.includes(query) || patientName.includes(query);
    });
  }, [activeTab, appointments, acceptedAppointments, searchQuery, doctors]);

  // 2. Then, calculate pagination for the filtered results
  const totalPages = Math.ceil(displayData.length / itemsPerPage);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return displayData.slice(startIndex, startIndex + itemsPerPage);
  }, [displayData, currentPage]);

  return (
    <div className="p-6 space-y-6 min-h-screen bg-[#020617] text-white">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          icon={<Activity className="text-blue-500" />}
          label="Pending"
          value={appointments?.length || 0}
        />
        <SummaryCard
          icon={<ListChecks className="text-emerald-500" />}
          label="Accepted"
          value={acceptedAppointments?.length || 0}
        />
        <SummaryCard
          icon={<Users className="text-purple-500" />}
          label="Total"
          value={
            (appointments?.length || 0) + (acceptedAppointments?.length || 0)
          }
        />
      </div>

      <div className="bg-[#0F172A] p-6 rounded-[2rem] border border-white/5 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
            {["pending", "accepted"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest 
                transition-all ${activeTab === tab ? (tab === "pending" ? "bg-blue-600" : "bg-emerald-600") : "text-slate-500"}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2.5 rounded-2xl border border-white/10 w-full lg:w-80">
            <Stethoscope size={16} className="text-blue-500" />
            <input
              placeholder="Search..."
              className="bg-transparent text-xs outline-none w-full font-bold"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="bg-[#0F172A] rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/5">
            <tr>
              <th className="p-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Practitioner
              </th>
              <th className="p-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Patient
              </th>
              <th className="p-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Schedule
              </th>
              <th className="p-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="relative">
            <AnimatePresence mode="wait">
              {paginatedData.length>0 ? (
                    paginatedData.map((apt) => (
                <motion.tr
                  key={apt._id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-b border-white/5 hover:bg-white/[0.02]"
                >
                  <td className="p-5 font-black italic uppercase text-sm">
                    {getDoctorName(apt.doctorId)}
                  </td>
                  <td className="p-5 font-bold text-slate-300">{apt.name}</td>
                  <td className="p-5 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-blue-500" />{" "}
                      {new Date(apt.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock size={14} className="text-blue-500" /> {apt.time}
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="flex justify-end gap-2">
                      {activeTab === "pending" ? (
                        <>
                          <button
                            onClick={() => handleAction(apt._id, "confirm")}
                            className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg 
                            border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => handleAction(apt._id, "cancel")}
                            className="p-2 bg-red-500/10 text-red-500 rounded-lg border 
                            border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] 
                        font-black uppercase rounded-full border border-emerald-500/20">
                          Confirmed
                        </span>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))
              ): null}
             
            </AnimatePresence>
          </tbody>
        </table>
        {/* 2. ADD THIS BLOCK RIGHT HERE BELOW THE TABLE */}
        {totalPages > 1 && (
          <div className="p-4 flex justify-between items-center bg-white/[0.02] border-t border-white/5">
            <span className="text-[10px] font-bold text-slate-500 uppercase">
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 transition-all text-blue-500"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 hover:bg-white/10 transition-all text-blue-500"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Keep your empty state check below */}
        {/* --- EMPTY STATES & SEARCH FALLBACKS --- */}
        {displayData.length === 0 && (
          <div className="p-20 flex flex-col items-center justify-center text-center space-y-4">
            <div className="p-4 bg-white/5 rounded-full border border-white/10">
              <Stethoscope size={32} className="text-slate-600" />
            </div>
            <div>
              <p className="text-slate-400 font-black uppercase tracking-widest text-xs">
                {searchQuery.length > 0
                  ? `No matches for "${searchQuery}"`
                  : `Your ${activeTab} queue is empty`}
              </p>
              <p className="text-slate-600 text-[10px] font-bold mt-1">
                {searchQuery.length > 0
                  ? "Try adjusting your search terms or filters."
                  : "New appointments will appear here once booked."}
              </p>
            </div>
            {searchQuery.length > 0 && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-[10px] font-black uppercase text-blue-500 hover:text-blue-400 transition-colors"
              >
                Clear Search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default AppointmentPanel;

const SummaryCard = ({ icon, label, value, color }: any) => (
  <div className="bg-[#0F172A] p-6 rounded-[2rem] border border-white/5 shadow-xl relative overflow-hidden group">
    {/* Background Decorative Icon */}
    <div
      className={`absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform`}
    >
      {React.cloneElement(icon, { size: 80 })}
    </div>

    {/* Card Content */}
    <div className="flex flex-col gap-1 relative z-10">
      <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
        {label}
      </span>
      <span className="text-3xl font-black italic tracking-tighter">
        {value}
      </span>
    </div>
  </div>
);
