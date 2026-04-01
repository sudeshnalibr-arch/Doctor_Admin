

// "use client";

// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '@/redux/store';
// import { fetchDoctorsByDepartment, setPage } from '@/redux/slices/doctorSlice';
// import DoctorCard from '@/components/cards/DoctorCard';
// import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react';

// interface DoctorGridProps {
//   departmentId: string; // Made required for this specific view
// }

// const DoctorGrid = ({ departmentId }: DoctorGridProps) => {
//   const dispatch = useDispatch<AppDispatch>();
//   const { doctors, page, totalPages, loading, limit } = useSelector((state: RootState) => state.doctor);

//   useEffect(() => {
//     if (departmentId) {
//       // Use the department-specific fetcher
//       dispatch(fetchDoctorsByDepartment({ 
//         departmentId, 
//         page, 
//         limit 
//       }));
//     }
//   }, [dispatch, page, limit, departmentId]);

//   const handlePageChange = (newPage: number) => {
//     if (newPage >= 1 && newPage <= totalPages) {
//       dispatch(setPage(newPage));
//     }
//   };

//   if (!loading && doctors.length === 0) {
//     return (
//       <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-[2.5rem] border border-white/5 border-dashed">
//         <Inbox size={48} className="text-slate-700 mb-4" />
//         <h3 className="text-xl font-black text-slate-500 uppercase italic">No Staff Registered</h3>
//         <p className="text-slate-600 text-sm font-bold tracking-tight">This department currently has no assigned doctors.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-10">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {loading ? (
//            Array(4).fill(0).map((_, i) => (
//              <div key={i} className="h-48 bg-white/5 rounded-[2rem] animate-pulse border border-white/5" />
//            ))
//         ) : (
//           doctors.map((doc) => (
//             <DoctorCard 
//               key={doc._id} 
//               doctor={doc} 
//               isReadOnly={true} // New prop to hide actions
//             />
//           ))
//         )}
//       </div>

//       {totalPages > 1 && (
//         <div className="flex items-center justify-center gap-4 py-4">
//           <button 
//             onClick={() => handlePageChange(page - 1)}
//             disabled={page === 1}
//             className="p-2 rounded-xl bg-white/5 text-slate-400 disabled:opacity-10 border border-white/5"
//           >
//             <ChevronLeft size={18} />
//           </button>
//           <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
//             {page} / {totalPages}
//           </span>
//           <button 
//             onClick={() => handlePageChange(page + 1)}
//             disabled={page === totalPages}
//             className="p-2 rounded-xl bg-white/5 text-slate-400 disabled:opacity-10 border border-white/5"
//           >
//             <ChevronRight size={18} />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DoctorGrid;


"use client";

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { fetchDoctorsByDepartment, setPage, deleteDoctor } from '@/redux/slices/doctorSlice';
import DoctorCard from '@/components/cards/DoctorCard';
import EditDoctorDrawer from '@/components/modal/EditDoctorDrawer'; // Ensure this path is correct
import { ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import { Doctor } from '@/redux/slices/doctorSlice';

interface DoctorGridProps {
  departmentId: string;
  isReadOnly?: boolean; // Added so you can toggle admin controls
}

const DoctorGrid = ({ departmentId, isReadOnly = false }: DoctorGridProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { doctors, page, totalPages, loading, limit } = useSelector((state: RootState) => state.doctor);

  // State for Edit Drawer
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);

  useEffect(() => {
    if (departmentId) {
      dispatch(fetchDoctorsByDepartment({ departmentId, page, limit }));
    }
  }, [dispatch, page, limit, departmentId]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      dispatch(setPage(newPage));
    }
  };

  const handleEditClick = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsEditDrawerOpen(true);
  };

  const handleDeleteDoctor = (id: string) => {
    dispatch(deleteDoctor(id));
  };

  if (!loading && doctors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-[2.5rem] border border-white/5 border-dashed">
        <Inbox size={48} className="text-slate-700 mb-4" />
        <h3 className="text-xl font-black text-slate-500 uppercase italic">No Staff Registered</h3>
        <p className="text-slate-600 text-sm font-bold tracking-tight">This department currently has no assigned doctors.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <div key={i} className="h-64 bg-white/5 rounded-[2rem] animate-pulse border border-white/5" />
          ))
        ) : (
          doctors.map((doc) => (
            <DoctorCard 
              key={doc._id} 
              doctor={doc} 
              isReadOnly={isReadOnly}
              onEdit={handleEditClick}
              onDelete={handleDeleteDoctor}
            />
          ))
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 py-4">
          <button 
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="p-2 rounded-xl bg-white/5 text-slate-400 disabled:opacity-10 border border-white/5 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
            {page} / {totalPages}
          </span>
          <button 
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className="p-2 rounded-xl bg-white/5 text-slate-400 disabled:opacity-10 border border-white/5 hover:bg-white/10 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Edit Drawer Integration */}
      {selectedDoctor && (
        <EditDoctorDrawer 
          isOpen={isEditDrawerOpen} 
          onClose={() => {
            setIsEditDrawerOpen(false);
            setSelectedDoctor(null);
          }} 
          doctor={selectedDoctor} 
        />
      )}
    </div>
  );
};

export default DoctorGrid;