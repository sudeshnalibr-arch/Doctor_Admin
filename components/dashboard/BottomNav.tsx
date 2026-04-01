"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { 
  LayoutDashboard, Building2, Stethoscope, 
  CalendarCheck, LogOut 
} from 'lucide-react';
import { logoutAdmin } from '@/redux/slices/authSlice';
import { AppDispatch } from '@/redux/store';

const BottomNav = () => {
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();

  const navItems = [
    { icon: <LayoutDashboard size={20}/>, label: "Home", path: "/dashboard" },
    { icon: <Building2 size={20}/>, label: "Depts", path: "/departments" },
    { icon: <Stethoscope size={20}/>, label: "Doctors", path: "/doctors" },
    { icon: <CalendarCheck size={20}/>, label: "Appts", path: "/appointments" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-slate-200 bg-white/90 px-2 py-3 backdrop-blur-lg md:hidden">
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link 
            key={item.path} 
            href={item.path} 
            className="flex flex-1 flex-col items-center gap-1 transition-transform active:scale-90"
          >
            <div className={`
              flex h-10 w-12 items-center justify-center rounded-2xl transition-all
              ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'text-slate-400'}
            `}>
              {item.icon}
            </div>
            <span className={`text-[10px] font-bold tracking-tight ${isActive ? 'text-blue-600' : 'text-slate-500'}`}>
              {item.label}
            </span>
          </Link>
        );
      })}

      {/* Logout Action for Mobile */}
      <button 
        onClick={() => dispatch(logoutAdmin())}
        className="flex flex-1 flex-col items-center gap-1 text-slate-400 transition-transform active:scale-90"
      >
        <div className="flex h-10 w-12 items-center justify-center">
          <LogOut size={20} className="text-red-400" />
        </div>
        <span className="text-[10px] font-bold text-slate-500">Exit</span>
      </button>
    </nav>
  );
};

export default BottomNav;