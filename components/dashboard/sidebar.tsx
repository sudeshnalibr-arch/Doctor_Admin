"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, Building2, Stethoscope, 
  CalendarCheck, LogOut, ShieldPlus, ChevronLeft, MapPin 
} from 'lucide-react';
import { logoutAdmin } from '@/redux/slices/authSlice';
import { AppDispatch, RootState } from '@/redux/store';
import LogoutModal from './LogoutModal';
import { SidebarSkeleton } from '../skaleton/SidebarSkeleton';
import toast from 'react-hot-toast';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
}

const Sidebar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const pathname = usePathname();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { user, loading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <SidebarSkeleton />;
  }

  const handleLogoutClick = () => {
    setIsModalOpen(true);
  };

  const handleConfirmLogout = async () => {
    try {
    // 1. Wait for the thunk to complete
    await dispatch(logoutAdmin()).unwrap();
    
    // 2. Only close modal after success
    setIsModalOpen(false);
    
      toast.success("Admin Logout Successful!!!")
    // Note: window.location.href = '/login' is often safer for logout 
    // to ensure ALL memory leaks/state are wiped.
    router.replace('/login');
  } catch (error) {
    console.error("Logout failed:", error);
    // Even if it fails, force the user to login
    router.replace('/login');
  }
  };

  const navItems: NavItem[] = [
    { icon: <LayoutDashboard size={22}/>, label: "Dashboard", path: "/dashboard" },
    { icon: <Building2 size={22}/>, label: "Department", path: "/departments" },
    { icon: <Stethoscope size={22}/>, label: "Doctor", path: "/doctor" },
    { icon: <CalendarCheck size={22}/>, label: "Appointment", path: "/appointments" },
    { icon: <MapPin size={22}/>, label: "Locations", path: "/locations" },
  ];

  return (
    <>
      <aside className={`
        hidden md:flex flex-col bg-[#020617] transition-all duration-300 ease-in-out border-r border-white/5 shrink-0 h-screen sticky top-0
        ${isCollapsed ? 'w-20' : 'w-72'}
      `}>
        {/* Brand */}
        <div className="p-6 mb-2 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-2 rounded-xl shrink-0 shadow-lg shadow-blue-500/20">
              <ShieldPlus size={24} className="text-white" />
            </div>
            {!isCollapsed && (
              <h1 className="text-xl font-black text-white tracking-tight whitespace-nowrap italic">
                Medicare<span className="text-blue-500 font-normal">+</span>
              </h1>
            )}
          </div>
        </div>

        {/* Collapse Toggle */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="mx-6 mb-6 flex items-center justify-center p-2 rounded-lg bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 transition-all"
        >
          <ChevronLeft className={`transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} size={18} />
        </button>

        {/* Nav Links */}
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          {!isCollapsed && (
              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-[0.2em] px-3 mb-4 mt-2">Central Ops</p>
          )}
          {navItems.map((item) => (
            <SidebarLink 
              key={item.path}
              {...item}
              isActive={pathname === item.path}
              isCollapsed={isCollapsed}
            />
          ))}
        </nav>

        {/* Admin Profile */}
        <div className="p-4 bg-white/5 border-t border-white/5">
           <div className={`flex items-center gap-3 p-2 rounded-xl transition-all ${isCollapsed ? 'justify-center' : ''}`}>
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shrink-0 shadow-inner">
                {user?.name?.charAt(0).toUpperCase() || 'A'}
              </div>
              {!isCollapsed && (
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white truncate">{user?.name || "Admin"}</p>
                  <button 
                    onClick={handleLogoutClick}
                    className="text-[10px] text-red-400 hover:text-red-300 font-bold flex items-center gap-1 mt-0.5"
                  >
                    <LogOut size={10} /> Terminate Session
                  </button>
                </div>
              )}
           </div>
        </div>
      </aside>

      <LogoutModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)} 
        onConfirm={handleConfirmLogout}
        loading={loading}
      />
    </>
  );
};

/* --- SIDEBAR LINK PROPS --- */
interface SidebarLinkProps extends NavItem {
  isActive: boolean;
  isCollapsed: boolean;
}

/* --- SIDEBAR LINK COMPONENT (Premium Glow) --- */
const SidebarLink = ({ icon, label, path, isActive, isCollapsed }: SidebarLinkProps) => (
  <Link href={path} className={`
    flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-300 group relative
    ${isActive 
      ? 'bg-blue-600/10 text-blue-500 shadow-[inset_0_0_20px_rgba(37,99,235,0.1)]' 
      : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'}
  `}>
    <div className={`shrink-0 transition-colors ${isActive ? 'text-blue-500' : 'group-hover:text-blue-400'}`}>
      {icon}
    </div>
    
    {!isCollapsed && <span className="font-bold text-sm tracking-wide">{label}</span>}
    
    {/* Active Indicator Bar */}
    {isActive && (
      <motion.div 
        layoutId="activeNavIndicator"
        className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full" 
      />
    )}
  </Link>
);

export default Sidebar;