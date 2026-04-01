"use client";

import React, { useState, useEffect } from 'react';
import { StatsSkeleton } from '@/components/skaleton/StatsSkeleton';
import AdminDashboard from "@/components/dashboard/AdminDashboard";
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    // This simulates the initial data hydration from Redux/API
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div 
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="space-y-8 p-6"
        >
          <StatsSkeleton />
          {/* Main Content Area Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 h-96 bg-white/5 rounded-[2.5rem] border border-white/5 animate-pulse" />
            <div className="h-96 bg-white/5 rounded-[2.5rem] border border-white/5 animate-pulse" />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AdminDashboard />
        </motion.div>
      )}
    </AnimatePresence>
  );
}