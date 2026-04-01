"use client";

import React from 'react';
import Sidebar from '@/components/dashboard/sidebar';
import Header from '@/components/dashboard/header';
import { Toaster } from 'react-hot-toast';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Note: If StoreProvider is already in your root app/layout.tsx, 
    // you can remove it from here to avoid double-nesting.
    <div className="min-h-screen bg-[#020617] text-[#F8FAFC] antialiased">
      {/* Toast Notifications (Scoped to Dashboard) */}
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#0F172A',
            color: '#F8FAFC',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '12px',
            fontWeight: 'bold',
          },
        }}
      />
      
      <div className="flex h-screen overflow-hidden">
        {/* 1. FIXED SIDEBAR (W-72) */}
        <Sidebar />
        
        {/* 2. MAIN CONTENT AREA */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* STICKY HEADER (H-20) */}
          <Header />
          
          {/* SCROLLABLE BODY */}
          <main className="flex-1 overflow-y-auto p-6 md:p-10 pb-24 md:pb-10 custom-scrollbar">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}