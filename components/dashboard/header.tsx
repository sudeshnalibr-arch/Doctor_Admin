"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { Bell, Search, Settings, HelpCircle, ChevronDown } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

const Header = () => {
  const pathname = usePathname();
  const { user } = useSelector((state: RootState) => state.auth);
  
  // 1. Get the doctors list from Redux
  const { doctors } = useSelector((state: RootState) => state.doctor);

  
  const getPageTitle = () => {
  // 1. Get the ID from the very end of the URL path
  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1];

  // 2. Default title for the main dashboard
  if (!lastSegment || lastSegment === 'dashboard') return 'Dispensary Overview';

  // 3. DOCTOR PROFILE CHECK
  // If the URL contains 'doctor' and we have an ID at the end
  if (pathname.includes('/doctor/')) {
    // Look for the doctor in the Redux state using the last segment (the ID)
    const doctor = doctors.find((doc) => doc._id === lastSegment);
    
    if (doctor) {
      return `${doctor.name}`;
    }
    
    // Fallback while loading
    return 'Doctor Profile';
  }

  // 4. Default formatting for other pages
  return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
};
  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center 
    justify-between border-b border-white/5 bg-[#020617]/80 px-6 backdrop-blur-md md:px-10">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white tracking-tight italic uppercase">
          {getPageTitle()}
        </h2>
        <p className="hidden text-xs font-medium text-slate-500 md:block mt-0.5">
          Welcome to the command center, Admin.
        </p>
      </div>

      {/* Actions (Rest of your code remains the same) */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* ... search, status, and buttons ... */}
        <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1.5 border border-green-500/20">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
          <span className="text-[10px] font-black text-green-400 uppercase tracking-widest">System Live</span>
        </div>

        {/* <div className="flex items-center gap-1 border-l border-white/5 pl-2 md:gap-2 md:pl-4">
          <HeaderButton icon={<Bell size={20} />} label="Notifications" badge />
          <HeaderButton icon={<Settings size={20} />} label="Settings" />
        </div> */}
      </div>
    </header>
  );
};

/* --- HEADER BUTTON --- */
interface HeaderButtonProps {
  icon: React.ReactNode;
  label: string;
  badge?: boolean;
}

const HeaderButton = ({ icon, label, badge }: HeaderButtonProps) => (
  <button 
    title={label}
    className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-slate-500 transition-all hover:bg-white/10 hover:text-white group"
  >
    {icon}
    {badge && (
      <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500 ring-2 ring-[#020617] shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
    )}
    
    {/* Subtle Glow on Hover */}
    <div className="absolute inset-0 rounded-xl bg-blue-600/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
  </button>
);

export default Header;