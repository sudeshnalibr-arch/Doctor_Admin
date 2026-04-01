"use client";

import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  Stethoscope,
  Filter,
  Eye,
  Edit3,
  Trash2,
  ChevronLeft,
  ChevronRight,
  XCircle,
  AlertCircle,
  IndianRupee,
  Clock,
} from "lucide-react";
import { AppDispatch, RootState } from "@/redux/store";
import {
  fetchDoctors,
  deleteDoctor,
  fetchDepartments,
  fetchDoctorsByDepartment,
  setPage,
  fetchDoctorById,
} from "@/redux/slices/doctorSlice";
import EditDoctorDrawer from "@/components/modal/EditDoctorDrawer";
import Swal from "sweetalert2";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import TableSkeletonLoader from "@/components/skaleton/TableSkeleton";

const DoctorManagement = () => {
  const dispatch = useDispatch<AppDispatch>();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { doctors, loading, departments, page, limit, totalPages, total } =
    useSelector((state: RootState) => state.doctor);

  const [searchName, setSearchName] = useState("");
  const [searchDept, setSearchDept] = useState("");
  const [isDeptDropdownOpen, setIsDeptDropdownOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<any | null>(null);
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);

  // Debounce for Search Name
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // Only reset page and fetch if we aren't filtering by department
      if (!selectedDeptId) {
        dispatch(setPage(1));
        dispatch(fetchDoctors({ search: searchName, page: 1, limit }));
      }
    }, 500); // 500ms delay

    return () => clearTimeout(delayDebounceFn);
  }, [searchName, dispatch, limit, selectedDeptId]);

  // Effect for Pagination and Department changes
  // exclude searchTerm 
  useEffect(() => {
    if (selectedDeptId) {
      dispatch(
        fetchDoctorsByDepartment({ departmentId: selectedDeptId, page, limit }),
      );
    } else if (page !== 1) {
      // Fetch only if page changes (initial fetch or pagination)
      dispatch(fetchDoctors({ search: searchName, page, limit }));
    }
  }, [dispatch, selectedDeptId, page, limit]);

  // Filter departments based on input
  const filteredDepts = departments?.filter((d) =>
    d.name.toLowerCase().includes(searchDept.toLowerCase()),
  );

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDeptDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  const handleClearFilters = () => {
    setSearchName("");
    setSearchDept("");
    setSelectedDeptId(null);
    dispatch(setPage(1));
  };

  const handleDelete = (id: string, name: string) => {
    Swal.fire({
      title: `De-register ${name}?`,
      text: "This action will archive their medical records.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#1e293b",
      confirmButtonText: "Yes, Delete",
      background: "#0F172A",
      color: "#fff",
      showLoaderOnConfirm: true,
      customClass: {
        popup: "rounded-[2rem] border border-white/10 shadow-2xl",
      },
      preConfirm: async () => {
        try {
          await dispatch(deleteDoctor(id)).unwrap();
          if (selectedDeptId) {
            await dispatch(
              fetchDoctorsByDepartment({
                departmentId: selectedDeptId,
                page,
                limit,
              }),
            );
          } else {
            await dispatch(fetchDoctors({ search: searchName, page, limit }));
          }
          return true;
        } catch (error: any) {
          Swal.showValidationMessage(`Request failed: ${error}`);
          return false;
        }
      },
      allowOutsideClick: () => !Swal.isLoading(),
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "The practitioner has been removed.",
          icon: "success",
          background: "#fbfbfb",
          color: "#0eda04",
          timer: 2000,
          showConfirmButton: false,
        });
      }
    });
  };

  const getDeptName = (doc: any) => {
    // 1. Check if 'department' is the object (All Doctors list)
    if (
      doc.department &&
      typeof doc.department === "object" &&
      doc.department.name
    ) {
      return doc.department.name.toUpperCase();
    }

    // Check if 'departmentId' is the object (Department-wise list)
    // departmentId IS the object containing the name
    if (
      doc.departmentId &&
      typeof doc.departmentId === "object" &&
      doc.departmentId.name
    ) {
      return doc.departmentId.name.toUpperCase();
    }

    // Fallback: If both are just strings, search the Redux departments array
    const idToSearch =
      typeof doc.department === "string" ? doc.department : doc.departmentId;

    if (
      idToSearch &&
      typeof idToSearch === "string" &&
      departments.length > 0
    ) {
      const found = departments.find(
        (d: any) => String(d._id) === String(idToSearch),
      );
      return found ? found.name.toUpperCase() : "GENERAL";
    }

    return "GENERAL";
  };

  return (
    <div className="space-y-8 p-6 min-h-screen bg-[#020617]">
      {/* 🔹 FIX: Removed overflow-hidden from this container */}
      <div className="bg-[#0F172A] p-8 rounded-[2.5rem] border border-white/5 shadow-2xl relative">
        {/* 🔹 NEW: Background Layer to contain the glow and keep rounded corners clipped */}
        <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[120px]" />
        </div>

        <div className="flex flex-col lg:flex-row justify-start gap-10 relative z-20">
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3">
              <Stethoscope className="text-blue-500" size={32} />
              Practitioner <span className="text-blue-500">Registry</span>
            </h1>
            <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">
              Verified Staff: {total}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {/* Search Name */}
            <div className="flex items-center gap-3 bg-white/5 px-4 py-3 rounded-2xl border 
            border-white/10 focus-within:border-blue-500/50 w-full md:w-58 transition-all">
              <Search size={18} className="text-slate-500" />
              <input
                placeholder="Doctor Name..."
                className="bg-transparent text-sm text-white outline-none w-full font-bold"
                value={searchName}
                onChange={(e) => {
                  setSearchName(e.target.value);
                  dispatch(setPage(1));
                }}
              />
            </div>

            {/* Dept Filter */}
            <div className="relative w-full md:w-58" ref={dropdownRef}>
              <div className="flex items-center gap-3 bg-white/5 px-4 py-3 
              rounded-2xl border border-white/10 focus-within:border-blue-500/50 transition-all">
                <Filter size={18} className="text-blue-500" />
                <input
                  placeholder="Filter by Dept..."
                  className="bg-transparent text-sm text-white outline-none w-full font-bold"
                  value={searchDept}
                  onFocus={() => setIsDeptDropdownOpen(true)}
                  onChange={(e) => {
                    setSearchDept(e.target.value);
                    if (e.target.value === "") setSelectedDeptId(null);
                  }}
                />
              </div>

              <AnimatePresence>
                {isDeptDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-[#1E293B] border 
                    border-white/10 rounded-2xl shadow-2xl z-[100] overflow-hidden max-h-64 flex flex-col"
                  >
                    <div className="overflow-y-auto custom-scrollbar">
                      {filteredDepts && filteredDepts.length > 0 ? (
                        filteredDepts.map((d) => (
                          <button
                            key={d._id}
                            onClick={() => {
                              setSearchDept(d.name);
                              setSelectedDeptId(d._id);
                              dispatch(setPage(1));
                              setIsDeptDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-3 text-xs font-black text-slate-300 
                            hover:bg-blue-600 hover:text-white transition-colors border-b border-white/5 last:border-0"
                          >
                            {d.name.toUpperCase()}
                          </button>
                        ))
                      ) : (
                        // 🔹 "No departments found" message
                        <div className="px-4 py-8 text-center space-y-2">
                          <AlertCircle
                            size={20}
                            className="text-slate-600 mx-auto"
                          />
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            No Units Found
                          </p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Clear Button */}
            {(searchName || selectedDeptId) && (
              <button
                onClick={handleClearFilters}
                className="p-3 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 
                hover:text-white transition-all"
              >
                <XCircle size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-[#0F172A] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
       
        <table className="w-full text-left border-collapse table-fixed"> 
          <thead>
            <tr className="bg-white/5 border-b border-white/5">
              <th className="p-6 w-[30%] text-[10px] font-black text-slate-500 uppercase tracking-widest">Practitioner</th>
              <th className="p-6 w-[15%] text-[10px] font-black text-slate-500 uppercase tracking-widest">Unit</th>
              <th className="p-6 w-[12%] text-[10px] font-black text-slate-500 uppercase tracking-widest">Fees</th>
              <th className="p-6 w-[20%] text-[10px] font-black text-slate-500 uppercase tracking-widest">Time</th> 
              <th className="p-6 w-[18%] text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Manage</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-white/5">
            {loading ? (
              /* --- SKELETON STATE --- */
              // We use a fragment to render multiple rows that match the table structure
              <tr className="animate-pulse">
                <td colSpan={5} className="p-0">
                   <TableSkeletonLoader rows={6} />
                </td>
              </tr>
            ) : doctors.length > 0 ? (
              /* --- DATA STATE --- */
              <AnimatePresence mode="popLayout">
                {doctors.map((doc) => (
                  <motion.tr 
                    layout 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }} 
                    key={doc._id} 
                    className="group hover:bg-white/[0.02]"
                  >
                    {/* ... (Your existing <td> content) ... */}
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="h-7 w-7 shrink-0 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white italic text-sm">
                          {doc.name?.charAt(0)}
                        </div>
                        <div className="truncate">
                          <p className="text-white font-black italic uppercase truncate text-[11px]">{doc.name}</p>
                          <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest truncate">
                            {doc.specialization}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="text-blue-400 text-[10px] font-black uppercase tracking-wider">
                        {getDeptName(doc)}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                        <IndianRupee size={12} className="text-emerald-500" />
                        <span className="text-white text-xs font-bold">{doc.fees}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-blue-400" />
                        <span className="text-white text-[11px] font-bold">
                          {doc.schedule?.startTime || '--:--'} -- {doc.schedule?.endTime || '--:--'}
                        </span>
                      </div>
                    </td>
                    {/* <td className="p-6 text-right">
                    <div className="flex justify-end gap-2"> */}
                        {/* 6. Manage */}
                     <td className="p-6 text-right">
                      <div className="flex justify-end gap-2">
                      <Link
                        href={`/doctor/${doc._id}`}
                        onClick={() => dispatch(fetchDoctorById(doc._id))}
                        className="p-2 bg-white/5 text-slate-400 hover:text-blue-400 rounded-xl transition-colors"
                      >
                        <Eye size={16} />
                      </Link>
                      <button
                        onClick={() => setEditingDoctor(doc)}
                        className="p-2 bg-white/5 text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition-colors"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(doc._id, doc.name)}
                        className="p-2 bg-white/5 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                      
                  </motion.tr>
                ))}
              </AnimatePresence>
            ) : (
              /* --- EMPTY STATE --- */
              <tr>
                <td colSpan={5} className="p-20 text-center">
                   <div className="flex flex-col items-center gap-3">
                     <AlertCircle className="text-slate-700" size={40} />
                     <p className="text-slate-500 font-black uppercase italic text-xs tracking-widest">
                       No Practitioners Found
                     </p>
                   </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Footer */}
        <div className="p-6 bg-white/[0.02] flex items-center justify-between border-t border-white/5">
          <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
            Page {page} of {totalPages || 1}
          </span>
          <div className="flex gap-3">
            <button
              disabled={page <= 1 || loading}
              onClick={() => dispatch(setPage(page - 1))}
              className="p-2 bg-white/5 rounded-xl text-slate-400 hover:text-white disabled:opacity-20 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              disabled={page >= totalPages || loading}
              onClick={() => dispatch(setPage(page + 1))}
              className="p-2 bg-white/5 rounded-xl text-slate-400 hover:text-white disabled:opacity-20 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div> 

      <EditDoctorDrawer
        doctor={editingDoctor}
        isOpen={!!editingDoctor}
        onClose={() => setEditingDoctor(null)}
      />
    </div>
  );
};

export default DoctorManagement;


