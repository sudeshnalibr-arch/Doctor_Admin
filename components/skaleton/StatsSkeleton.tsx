// export const StatsSkeleton = () => (
//   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//     {[1, 2, 3, 4].map((i) => (
//       <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-pulse">
//         <div className="flex justify-between items-start mb-4">
//           <div className="h-12 w-12 bg-slate-100 rounded-xl"></div>
//           <div className="h-4 w-12 bg-green-50 rounded-full"></div>
//         </div>
//         <div className="space-y-3">
//           <div className="h-3 w-20 bg-slate-100 rounded"></div>
//           <div className="h-7 w-28 bg-slate-200 rounded-md"></div>
//         </div>
//       </div>
//     ))}
//   </div>
// );


export const StatsSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    {[1, 2, 3, 4].map((i) => (
      <div 
        key={i} 
        className="bg-[#0F172A] p-6 rounded-[2.5rem] border border-white/5 relative overflow-hidden animate-pulse"
      >
        {/* Icon Box Skeleton */}
        <div className="h-10 w-10 bg-white/5 rounded-xl border border-white/10 mb-4"></div>
        
        <div className="space-y-4">
          <div>
            {/* Label Skeleton */}
            <div className="h-2 w-20 bg-white/5 rounded-full mb-3"></div>
            
            {/* Value (Large Text) Skeleton */}
            <div className="h-8 w-32 bg-white/10 rounded-lg mb-2"></div>
            
            {/* Subtext Skeleton */}
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-blue-500/20 rounded-full"></div>
              <div className="h-2 w-24 bg-white/5 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Subtle background glow effect to match dashboard */}
        <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/5 rounded-full blur-2xl"></div>
      </div>
    ))}
  </div>
);