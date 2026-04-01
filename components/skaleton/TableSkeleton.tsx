import React from 'react';

const TableSkeletonLoader = ({ rows = 5 }: { rows?: number }) => {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/5 bg-[#0F172A]/50">
      {/* Table Header Skeleton */}
      <div className="grid grid-cols-5 gap-4 p-4 border-b border-white/5 bg-white/5">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-3 bg-white/10 rounded-full w-20 animate-pulse"></div>
        ))}
      </div>

      {/* Table Body Rows */}
      <div className="divide-y divide-white/5">
        {[...Array(rows)].map((_, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-5 gap-4 p-4 items-center animate-pulse">
            {/* Column 1: Doctor Info (Avatar + Name) */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 shrink-0"></div>
              <div className="space-y-2 w-full">
                <div className="h-3 bg-white/10 rounded-full w-3/4"></div>
                <div className="h-2 bg-white/5 rounded-full w-1/2"></div>
              </div>
            </div>

            {/* Column 2: Specialty */}
            <div className="h-3 bg-white/10 rounded-full w-24"></div>

            {/* Column 3: Contact/Email */}
            <div className="h-3 bg-white/5 rounded-full w-32"></div>

            {/* Column 4: Status Badge */}
            <div className="h-6 bg-blue-500/10 border border-blue-500/20 rounded-lg w-16"></div>

            {/* Column 5: Actions */}
            <div className="flex gap-2 justify-end">
              <div className="w-8 h-8 bg-white/10 rounded-lg"></div>
              <div className="w-8 h-8 bg-white/10 rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableSkeletonLoader;