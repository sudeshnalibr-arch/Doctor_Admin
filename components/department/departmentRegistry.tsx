"use client";

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Plus, Filter, ChevronLeft, ChevronRight, LayoutGrid, Inbox, X } from 'lucide-react';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchDepartments } from '@/redux/slices/departmentSlice';
import { fetchDoctorsByDepartment } from '@/redux/slices/doctorSlice';
import DeptCard from '@/components/department/DeptCard';
import DoctorListDrawer from '@/components/modal/DoctorListDrawer';
import AddDepartmentModal from '@/components/department/AddDepartmentModal';

import SkeletonListLoader from "@/components/skaleton/CardListSkeleton";

const DepartmentRegistry = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  const { department, loading: deptLoading } = useSelector(
    (state: RootState) => state.department
  );
const { doctors } = useSelector((state: RootState) => state.doctor);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedDeptName, setSelectedDeptName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const [counts, setCounts] = useState<{ [key: string]: number }>({});
  const [isAddDeptOpen, setIsAddDeptOpen] = useState(false);
  const [selectedDeptId, setSelectedDeptId] = useState<string>("");

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

 
useEffect(() => {
  const refreshSingleDept = async () => {
    if (department?.length > 0) {
      // Fetch counts for ALL departments
      department.forEach(async (dept: any) => {
        const result = await dispatch(
          fetchDoctorsByDepartment({ departmentId: dept._id, page: 1, limit: 1 })
        ).unwrap();
        
        setCounts(prev => ({ ...prev, [dept._id]: result.total || result.count || 0 }));
      });
    }
  };

  refreshSingleDept();
  
}, [department?.length, dispatch, doctors.length]);

  const filteredDepartments = department?.filter((dept: any) =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

      useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm]);


  const totalPages = Math.ceil(filteredDepartments.length / itemsPerPage);
  const currentItems = filteredDepartments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleViewDoctors = async (deptId: string, deptName: string) => {
    setSelectedDeptName(deptName);
    setIsDrawerOpen(true);
    setSelectedDeptId(deptId);
    await dispatch(
      fetchDoctorsByDepartment({ 
        departmentId: deptId, 
        page: 1, 
        limit: 100 
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#020617]">
      {/* --- PREMIUM HEADER --- */}
      <div className="sticky top-0 z-30 w-full bg-[#0F172A]/80 backdrop-blur-xl 
      border-b border-white/5 shadow-2xl shadow-black/50 rounded-b-[2.5rem]">
        <div className="max-w-[1600px] mx-auto p-6 lg:p-10 flex flex-col md:flex-row 
        md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center 
            justify-center shadow-lg shadow-blue-500/20">
              <LayoutGrid className="text-white" size={28} />
            </div>
            <div className="space-y-1">
              <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">
                Dept. <span className="text-blue-500">Registry</span>
              </h1>
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">
                System Units: {deptLoading ? "..." : department.length}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
                <div className="relative group">
                  <Search 
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" 
                    size={18} 
                  />

                  <input 
                    type="text"
                    placeholder="Find a unit..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-[#1E293B]/50 border border-white/5 rounded-2xl 
                      py-3.5 pl-12 pr-12 text-sm text-white focus:outline-none 
                      focus:border-blue-500/50 w-full md:w-80 transition-all 
                      placeholder:text-slate-600 font-medium"
                  />

                    {/* --- RESET BUTTON --- */}
                    {searchTerm && (
                      <button
                        onClick={() => setSearchTerm("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors p-1"
                        title='Clear Search'
                      >
                        <X size={16} strokeWidth={3} className='text-red-400'/>
                      </button>
                    )}
                  </div>
            <button onClick={() => setIsAddDeptOpen(true)}
              className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 
              text-white rounded-2xl shadow-lg shadow-blue-900/40 transition-all font-black 
              uppercase text-[10px] tracking-widest active:scale-95">
              <Plus size={16} strokeWidth={3} />
              Add Unit
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto p-5 lg:p-10 space-y-10">
        {/* --- GRID / LOADING SECTION --- */}
        {deptLoading ? (
          <SkeletonListLoader count={6} />
        ) : filteredDepartments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {currentItems.map((dept: any) => {
                return(
                    <DeptCard
                key={dept._id}
                dept={{
                  id: dept._id,
                  name: dept.name,
                  description: dept.description,
                  doctorCount: counts[dept._id] || 0,
                }}
                onViewDoctors={() => handleViewDoctors(dept._id, dept.name)}
              />
            )
              
            })}
          </div>
        ) : (
          /* Empty State if search finds nothing */
          <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-[2.5rem] border border-dashed border-white/10">
            <Inbox className="text-slate-700 mb-4" size={48} />
            <p className="text-slate-500 font-black uppercase italic tracking-widest text-sm">No Departments Found</p>
          </div>
        )}

        {/* --- PAGINATION SECTION --- */}
        {!deptLoading && totalPages > 1 && (
          <div className="flex items-center justify-between pt-10 border-t border-white/5">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
              Page <span className="text-white">{currentPage}</span> of <span className="text-white">{totalPages}</span>
            </p>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-3 bg-white/5 text-slate-400 rounded-xl hover:text-white disabled:opacity-10 border border-white/5 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-3 bg-white/5 text-slate-400 rounded-xl hover:text-white disabled:opacity-10 border border-white/5 transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>

      <AddDepartmentModal 
        isOpen={isAddDeptOpen} 
        onClose={() => setIsAddDeptOpen(false)} 
      />
      <DoctorListDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        title={selectedDeptName}
      />
    </div>
  );
};

export default DepartmentRegistry;


