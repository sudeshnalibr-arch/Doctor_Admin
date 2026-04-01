
// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   Search,
//   Stethoscope,
//   Filter,
//   Eye,
//   Edit3,
//   Trash2,
//   ChevronLeft,
//   ChevronRight,
//   XCircle,
//   AlertCircle,
//   IndianRupee,
//   Clock,
// } from "lucide-react";
// import { AppDispatch, RootState } from "@/redux/store";
// import {
//   fetchDoctors,
//   deleteDoctor,
//   fetchDepartments,
//   fetchDoctorsByDepartment,
//   setPage,
//   fetchDoctorById,
// } from "@/redux/slices/doctorSlice";
// import EditDoctorDrawer from "@/components/modal/EditDoctorDrawer";
// import Swal from "sweetalert2";
// import Link from "next/link";
// import { motion, AnimatePresence } from "framer-motion";
// import TableSkeletonLoader from "@/components/skaleton/TableSkeleton";

// const DoctorManagement = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   const { doctors, loading, departments, page, limit, totalPages, total } =
//     useSelector((state: RootState) => state.doctor);

//   const [searchName, setSearchName] = useState("");
//   const [searchDept, setSearchDept] = useState("");
//   const [debouncedSearchDept, setDebouncedSearchDept] = useState("");
//   const [isDeptDropdownOpen, setIsDeptDropdownOpen] = useState(false);
//   const [editingDoctor, setEditingDoctor] = useState<any | null>(null);
//   const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);

//   // 1. Debounce for Department Filter Input (Search within dropdown)
//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedSearchDept(searchDept), 300);
//     return () => clearTimeout(handler);
//   }, [searchDept]);

//   // 2. COMBINED SEARCH EFFECT (The "Single Source of Truth" fetch)
//   useEffect(() => {
//     const delayDebounceFn = setTimeout(() => {
//       dispatch(setPage(1));
//       if (selectedDeptId) {
//         // Fetch by Dept + searchName filter if your API supports it,
//         // otherwise fetchDoctors handles search globaly
//         dispatch(
//           fetchDoctorsByDepartment({
//             departmentId: selectedDeptId,
//             page: 1,
//             limit,
//           }),
//         );
//       } else {
//         dispatch(fetchDoctors({ search: searchName, page: 1, limit }));
//       }
//     }, 500);

//     const handleDelete = (id: string, name: string) => {
//       Swal.fire({
//        title: `De-register ${name}?`,
//        text: "This action will archive their medical records.",
//        icon: "warning",
//        showCancelButton: true,
//        confirmButtonColor: "#ef4444",
//        cancelButtonColor: "#1e293b",
//        confirmButtonText: "Yes, Delete",
//        background: "#0F172A",
//        color: "#fff",
//        showLoaderOnConfirm: true,
//       customClass: { popup: "rounded-[2rem] border border-white/10 shadow-2xl" },
//       preConfirm: async () => {    
//              try {           await dispatch(deleteDoctor(id)).unwrap();
//                 selectedDeptId
//              ? dispatch(fetchDoctorsByDepartment({ departmentId: selectedDeptId, page, limit }))
//             : dispatch(fetchDoctors({ search: searchName, page, limit }));
//            return true;
//          } catch (error: any) {
//            Swal.showValidationMessage(`Request failed: ${error}`);
//            return false;
//          }
//        },
//      });
//    };

//     return () => clearTimeout(delayDebounceFn);
//   }, [searchName, selectedDeptId, dispatch, limit]);

//   // 3. Handle Pagination separately
//   useEffect(() => {
//     if (page !== 1) {
//       if (selectedDeptId) {
//         dispatch(
//           fetchDoctorsByDepartment({
//             departmentId: selectedDeptId,
//             page,
//             limit,
//           }),
//         );
//       } else {
//         dispatch(fetchDoctors({ search: searchName, page, limit }));
//       }
//     }
//   }, [page]);

//   useEffect(() => {
//     dispatch(fetchDepartments());

//     // Close dropdown on click outside
//     const handleClick = (e: MouseEvent) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(e.target as Node)
//       ) {
//         setIsDeptDropdownOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClick);
//     return () => document.removeEventListener("mousedown", handleClick);
//   }, [dispatch]);

//   const filteredDepts = departments?.filter((d) =>
//     d.name.toLowerCase().includes(debouncedSearchDept.toLowerCase()),
//   );

//   const handleClearFilters = () => {
//     setSearchName("");
//     setSearchDept("");
//     setSelectedDeptId(null);
//     dispatch(setPage(1));
//   };

//   const getDeptName = (doc: any) => {
//     const dept = doc.department || doc.departmentId;
//     if (dept && typeof dept === "object" && dept.name)
//       return dept.name.toUpperCase();
//     const found = departments.find((d: any) => String(d._id) === String(dept));
//     return found ? found.name.toUpperCase() : "GENERAL";
//   };

//   return (
//     <div className="space-y-8 p-6 min-h-screen bg-[#020617]">
//       {/* <div className="bg-[#0F172A] p-8 rounded-[2.5rem] border border-white/5 shadow-2xl relative">
//         <div className="flex flex-col lg:flex-row justify-between gap-3 relative z-20">
//           <div className="space-y-2">
//             <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3">
//               <Stethoscope className="text-blue-500" size={32} />
//               Practitioner <span className="text-blue-500">Registry</span>
//             </h1>
//             <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">Verified Staff: {total}</p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
            
//             <div className="flex items-center gap-2 bg-white/5 px-4 py-3 rounded-2xl border border-white/10 w-full md:w-60 focus-within:border-blue-500/50 transition-all">
//               <Search size={18} className="text-slate-500" />
//               <input 
//                 placeholder="Doctor Name..." 
//                 className="bg-transparent text-sm text-white outline-none w-full font-bold"
//                 value={searchName}
//                 onChange={(e) => setSearchName(e.target.value)}
//               />
//             </div>

           
//             <div className="relative w-full md:w-60" ref={dropdownRef}>
//               <div className="flex items-center gap-2 bg-white/5 px-4 py-3 rounded-2xl border border-white/10 focus-within:border-blue-500/50 transition-all">
//                 <Filter size={18} className="text-blue-500" />
//                 <input
//                   placeholder="Filter by Dept..."
//                   className="bg-transparent text-sm text-white outline-none w-full font-bold"
//                   value={searchDept}
//                   onFocus={() => setIsDeptDropdownOpen(true)}
//                   onChange={(e) => {
//                     setSearchDept(e.target.value);
//                     if(!e.target.value) setSelectedDeptId(null);
//                   }}
//                 />
//               </div>
//               <AnimatePresence>
//                 {isDeptDropdownOpen && (
//                   <motion.div 
//                     initial={{ opacity: 0, y: 10 }} 
//                     animate={{ opacity: 1, y: 0 }} 
//                     exit={{ opacity: 0, y: 10 }} 
//                     className="absolute top-full left-0 right-0 mt-2 bg-[#1E293B] border border-white/10 rounded-2xl shadow-2xl z-[100] overflow-hidden max-h-64"
//                   >
//                     <div className="overflow-y-auto">
//                       {filteredDepts?.map((d) => (
//                         <button 
//                             key={d._id} 
//                             onClick={() => { 
//                                 setSearchDept(d.name); 
//                                 setSelectedDeptId(d._id); 
//                                 setIsDeptDropdownOpen(false); 
//                             }} 
//                             className="w-full text-left px-4 py-3 text-[10px] font-black text-slate-300 hover:bg-blue-600 hover:text-white border-b border-white/5 last:border-0 uppercase tracking-widest"
//                         >
//                           {d.name}
//                         </button>
//                       ))}
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

           
//             {(searchName || selectedDeptId) && (
//               <button
//                 onClick={handleClearFilters}
//                 className="p-3 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-lg"
//               >
//                 <XCircle size={20} />
//               </button>
//             )}
//           </div>
//         </div>
//       </div> */}
//       <div className="bg-[#0F172A] p-8 rounded-[2.5rem] border border-white/5 shadow-2xl relative">
//         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 relative z-20">
//           {/* Header Section */}
//           <div className="space-y-2">
//             <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3">
//               <Stethoscope className="text-blue-500" size={32} />
//               Practitioner <span className="text-blue-500">Registry</span>
//             </h1>
//             <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">
//               Verified Staff: {total}
//             </p>
//           </div>

//           {/* Controls Section - Added flex-nowrap and items-center */}
//           <div className="flex flex-row items-center gap-3 w-full lg:w-auto flex-nowrap">
//             {/* Search Input - Used flex-1 for mobile responsiveness */}
//             <div className="flex items-center gap-2 bg-white/5 px-4 py-3 rounded-2xl border border-white/10 w-full md:w-54 focus-within:border-blue-500/50 transition-all">
//               <Search size={18} className="text-slate-500 flex-shrink-0" />
//               <input
//                 placeholder="Doctor Name..."
//                 className="bg-transparent text-sm text-white outline-none w-full font-bold"
//                 value={searchName}
//                 onChange={(e) => setSearchName(e.target.value)}
//               />
//             </div>

//             {/* Dept Dropdown */}
//             <div className="relative w-full md:w-54" ref={dropdownRef}>
//               <div className="flex items-center gap-2 bg-white/5 px-4 py-3 rounded-2xl border border-white/10 focus-within:border-blue-500/50 transition-all">
//                 <Filter size={18} className="text-blue-500 flex-shrink-0" />
//                 <input
//                   placeholder="Filter by Dept..."
//                   className="bg-transparent text-sm text-white outline-none w-full font-bold"
//                   value={searchDept}
//                   onFocus={() => setIsDeptDropdownOpen(true)}
//                   onChange={(e) => {
//                     setSearchDept(e.target.value);
//                     if (!e.target.value) setSelectedDeptId(null);
//                   }}
//                 />
//               </div>
//               <AnimatePresence>
//                 {isDeptDropdownOpen && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 10 }}
//                     className="absolute top-full left-0 right-0 mt-2 bg-[#1E293B] border border-white/10 rounded-2xl shadow-2xl z-[100] overflow-hidden max-h-64"
//                   >
//                     <div className="overflow-y-auto">
//                       {filteredDepts?.map((d) => (
//                         <button
//                           key={d._id}
//                           onClick={() => {
//                             setSearchDept(d.name);
//                             setSelectedDeptId(d._id);
//                             setIsDeptDropdownOpen(false);
//                           }}
//                           className="w-full text-left px-4 py-3 text-[10px] font-black text-slate-300 hover:bg-blue-600 hover:text-white border-b border-white/5 last:border-0 uppercase tracking-widest"
//                         >
//                           {d.name}
//                         </button>
//                       ))}
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>

//             {/* Clear Button - Flex-shrink-0 ensures it never loses its shape */}
//             {(searchName || selectedDeptId) && (
//               <button
//                 onClick={handleClearFilters}
//                 className="flex-shrink-0 p-3 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-lg border border-red-500/20"
//               >
//                 <XCircle size={20} />
//               </button>
//             )}
//           </div>
//         </div>
//       </div>

//       <div className="bg-[#0F172A] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
//         <table className="w-full text-left border-collapse table-fixed">
//           <thead>
//             <tr className="bg-white/5 border-b border-white/5">
//               <th className="p-6 w-[30%] text-[10px] font-black text-slate-500 uppercase tracking-widest">
//                 Practitioner
//               </th>
//               <th className="p-6 w-[15%] text-[10px] font-black text-slate-500 uppercase tracking-widest">
//                 Unit
//               </th>
//               <th className="p-6 w-[12%] text-[10px] font-black text-slate-500 uppercase tracking-widest">
//                 Fees
//               </th>
//               <th className="p-6 w-[25%] text-[10px] font-black text-slate-500 uppercase tracking-widest">
//                 Time
//               </th>
//               <th className="p-6 w-[18%] text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
//                 Manage
//               </th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-white/5">
//             {loading ? (
//               <tr>
//                 <td colSpan={5} className="p-0">
//                   <TableSkeletonLoader rows={6} />
//                 </td>
//               </tr>
//             ) : doctors.length > 0 ? (
//               <AnimatePresence mode="popLayout">
//                 {doctors.map((doc) => (
//                   <motion.tr
//                     key={doc._id}
//                     layout
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="group hover:bg-white/[0.02] transition-colors"
//                   >
//                     <td className="p-6">
//                       <div className="flex items-center gap-4">
//                         <div className="h-8 w-8 shrink-0 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white italic text-sm shadow-lg shadow-blue-600/20">
//                           {doc.name?.charAt(0)}
//                         </div>
//                         <div className="truncate">
//                           <p className="text-white font-black italic uppercase truncate text-[11px] tracking-tight">
//                             {doc.name}
//                           </p>
//                           <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest truncate">
//                             {doc.specialization}
//                           </p>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="p-6">
//                       <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border border-blue-500/20">
//                         {getDeptName(doc)}
//                       </span>
//                     </td>
//                     <td className="p-6">
//                       <div className="flex items-center gap-1.5">
//                         <IndianRupee size={12} className="text-emerald-500" />
//                         <span className="text-white text-xs font-bold">
//                           {doc.fees}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="p-6">
//                       <div className="flex items-center gap-2 text-slate-300">
//                         <Clock size={14} className="text-blue-400" />
//                         <span className="text-[11px] font-bold">
//                           {doc.schedule?.startTime || "--:--"} -{" "}
//                           {doc.schedule?.endTime || "--:--"}
//                         </span>
//                       </div>
//                     </td>
//                     <td className="p-6 text-right">
//                       <div className="flex justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
//                         <Link
//                           href={`/doctor/${doc._id}`}
//                           className="p-2 bg-white/5 text-slate-400 hover:text-blue-400 hover:bg-blue-400/10 rounded-xl transition-all"
//                         >
//                           <Eye size={16} />
//                         </Link>
//                         <button
//                           onClick={() => setEditingDoctor(doc)}
//                           className="p-2 bg-white/5 text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition-all"
//                         >
//                           <Edit3 size={16} />
//                         </button>
//                         {/* Fixed delete handler name */}
//                         <button
//                           onClick={() => handleDelete(doc._id, doc.name)}
//                           className="p-2 bg-white/5 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     </td>
//                   </motion.tr>
//                 ))}
//               </AnimatePresence>
//             ) : (
//               <tr>
//                 <td
//                   colSpan={5}
//                   className="p-20 text-center text-slate-500 uppercase text-[10px] font-black tracking-[0.2em] italic opacity-50"
//                 >
//                   No Practitioners Found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <EditDoctorDrawer
//         doctor={editingDoctor}
//         isOpen={!!editingDoctor}
//         onClose={() => setEditingDoctor(null)}
//       />
//     </div>
//   );
// };

// export default DoctorManagement;
