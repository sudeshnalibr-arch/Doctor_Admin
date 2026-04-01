// components/skeletons/SidebarSkeleton.tsx
export const SidebarSkeleton = () => (
  <aside className="w-72 h-screen bg-[#0F172A] flex flex-col shrink-0 border-r border-slate-800 p-6">
    {/* Logo area */}
    <div className="flex items-center gap-3 mb-12 animate-pulse">
      <div className="h-10 w-10 bg-slate-700 rounded-xl"></div>
      <div className="h-6 w-32 bg-slate-700 rounded-md"></div>
    </div>

    {/* Nav items */}
    <div className="space-y-6 flex-1">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-4 animate-pulse">
          <div className="h-8 w-8 bg-slate-800 rounded-lg"></div>
          <div className="h-4 w-24 bg-slate-800 rounded-md"></div>
        </div>
      ))}
    </div>

    {/* Profile area */}
    <div className="mt-auto pt-6 border-t border-slate-800 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 bg-slate-700 rounded-full"></div>
        <div className="space-y-2">
          <div className="h-3 w-20 bg-slate-700 rounded"></div>
          <div className="h-2 w-16 bg-slate-800 rounded"></div>
        </div>
      </div>
    </div>
  </aside>
);