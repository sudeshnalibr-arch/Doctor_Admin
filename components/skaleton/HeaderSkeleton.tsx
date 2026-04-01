export const HeaderSkeleton = () => (
  <header className="h-20 w-full border-b border-slate-200 bg-white/80 px-6 backdrop-blur-md md:px-10 flex items-center justify-between animate-pulse">
    <div className="space-y-2">
      <div className="h-6 w-32 bg-slate-200 rounded-md"></div>
      <div className="h-3 w-48 bg-slate-100 rounded-md hidden md:block"></div>
    </div>
    
    <div className="flex gap-4">
      <div className="h-10 w-40 bg-slate-100 rounded-xl hidden lg:block"></div>
      <div className="flex gap-2">
        <div className="h-10 w-10 bg-slate-100 rounded-xl"></div>
        <div className="h-10 w-10 bg-slate-100 rounded-xl"></div>
      </div>
    </div>
  </header>
);