
"use client";

import React, { useState, useEffect } from 'react';
import { 
  MapPin, Plus, Search, Phone, Navigation, 
  X, Loader2, Map as MapIcon, Trash2, Edit3 
} from 'lucide-react';
import Swal from 'sweetalert2';
 
import Pagination from '../pagination/Pagination';
import { endPoints } from '@/api/endpoints/endPoint';
import { AxiosInstance } from '@/api/axios/axios';

interface BranchManagementProps {
  onViewMap: (name: string, lat: number, lng: number) => void;
}

const BranchManagement = ({ onViewMap }: BranchManagementProps) => {
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [formData, setFormData] = useState({
    name: '', address: '', phone: '', lat: '', lng: ''
  });

  

const fetchNearby = async ({lat = 22.5677, lng = 88.3729, distance= 50000}) => {
  setLoading(true);
  try {
    const res = await AxiosInstance.get(endPoints.location.search, {
      params: { 
        lat, 
        lng,
        distance,
        _t: Date.now() // This "Cache Buster" forces the browser to get fresh data
      },
      headers: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
        'Expires': '0',
      }
    });
    
    if (res.data.status) {
      setBranches(res.data.data);
    }
  } catch (err) {
    console.error("Fetch error", err);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => { fetchNearby({}); }, []);

  // --- 2. CREATE / UPDATE HANDLER ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId 
      ? `${endPoints.location.update}/${editingId}`
      : endPoints.location.create;
    
    try {
      const res = await AxiosInstance[editingId ? 'put' : 'post'](url, {
        ...formData, 
        lat: Number(formData.lat), 
        lng: Number(formData.lng)
      });

      if (res.data.status) {
        Swal.fire({ icon: 'success', title: editingId ? 'Branch Updated' : 'Branch Created', background: '#0F172A', color: '#fff' });
        setIsModalOpen(false);
        setEditingId(null);
        setFormData({ name: '', address: '', phone: '', lat: '', lng: '' });
        fetchNearby({});
      }
    } catch (err: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || "Unauthorized" });
    }
  };

  // --- 3. DELETE HANDLER ---
  const handleDelete = async (id: string, name: string) => {
    const result = await Swal.fire({
      title: 'Remove Branch?',
      text: `Are you sure you want to delete ${name}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      background: '#0F172A', color: '#fff'
    });

    if (result.isConfirmed) {
      try {
        await AxiosInstance.delete(`${endPoints.location.delete}/${id}`);
        Swal.fire({ title: 'Deleted!', icon: 'success', background: '#0F172A', color: '#fff' });
        fetchNearby({});
      } catch (err: any) {
        Swal.fire({ title: 'Error', text: "Access Denied", icon: 'error' });
      }
    }
  };

  useEffect(() => {
  setCurrentPage(1);
}, [searchQuery]);

  // Pagination Logic
  const filteredBranches = branches.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const totalPages = Math.ceil(filteredBranches.length / itemsPerPage);
  const currentItems = filteredBranches.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const openEditModal = (branch: any) => {
    setEditingId(branch._id);
    setFormData({
      name: branch.name, address: branch.address, phone: branch.phone,
      lat: branch.location.coordinates[1].toString(),
      lng: branch.location.coordinates[0].toString(),
    });
    setIsModalOpen(true);
  };

  const handleCopy = (lat: number, lng: number) => {
    const coords = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    navigator.clipboard.writeText(coords);
    Swal.fire({ title: 'Copied!', text: coords, icon: 'success', toast: true, position: 'top-end', showConfirmButton: false, timer: 2000, background: '#0F172A', color: '#fff' });
  };

  return (
    <div className="p-6 space-y-8 bg-[#020617] min-h-screen text-white">
      {/* Header */}
      <div className="flex justify-between items-center bg-[#0F172A] p-6 rounded-[2rem] border border-white/5 shadow-xl">
        <div className="flex items-center gap-3">
          <MapIcon className="text-blue-500" size={28} />
          <h1 className="text-2xl font-black italic uppercase">Diagnostic <span className="text-blue-500">Network</span></h1>
        </div>
        <div className="flex gap-4">
            {/* <input 
              placeholder="Search..." 
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            /> */}

            <div className="relative group">
              <Search 
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 
                transition-colors" 
                size={18} 
              />

              <input 
                placeholder="Search..." 
                className="bg-white/5 border border-white/10 rounded-xl pl-11 pr-10 py-2.5 
                text-sm outline-none focus:border-blue-500 transition-all w-64 md:w-80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchQuery("");
                }}
              />

                {/* --- RESET BUTTON --- */}
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-red-500/70
                     hover:text-red-500 hover:bg-red-500/10 transition-all duration-200"
                    title="Clear search"
                  >
                    <X size={16} strokeWidth={3} />
                  </button>
                )}
              </div>
            <button onClick={() => { setEditingId(null); setFormData({name:'', address:'', phone:'', lat:'', lng:''}); 
                                    setIsModalOpen(true); }}
            className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-black italic 
            uppercase text-sm transition-all flex items-center gap-2">
            <Plus size={18} /> Add Branch
            </button>
          </div>
        </div>

      <div className="bg-[#0F172A] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
        {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="animate-spin text-blue-500 mb-4" size={40} /></div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {currentItems.map((branch) => (
                <div key={branch._id} className="bg-white/5 rounded-[2rem] border border-white/5 
                p-6 hover:border-blue-500/30 transition-all group relative">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-white/5 rounded-2xl text-blue-400 group-hover:bg-blue-500 
                    group-hover:text-white transition-all">
                      <MapPin size={24} />
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleCopy(branch.location.coordinates[1], branch.location.coordinates[0])}
                       className="p-2 bg-blue-500/10 text-blue-500 rounded-lg hover:bg-blue-500 transition-all"><MapIcon size={14}/></button>
                      
                    </div>
                  </div>
                  <h3 className="text-lg font-black uppercase italic text-white mb-1 truncate">{branch.name}</h3>
                  <p className="text-slate-500 text-xs font-bold mb-4">{branch.address}</p>
                  <button onClick={() => onViewMap(branch.name, branch.location.coordinates[1], branch.location.coordinates[0])}
                    className="w-full bg-white/5 hover:bg-blue-600 text-white py-3 rounded-xl text-[10px] font-black 
                    uppercase tracking-widest transition-all border border-white/10">
                    View on Map
                  </button>
                </div>
              ))}
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </>
        )}
      </div>

      {/* Modal uses handleSubmit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-sm bg-black/60">
           
           <div className="bg-[#0F172A] w-full max-w-lg rounded-[2.5rem] border border-white/10 p-8 shadow-2xl">
                <h2 className="text-xl font-black italic uppercase text-white mb-6">{editingId ? 'Edit' : 'Add'} Branch</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-xl 
                    p-3 text-white outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                    <input placeholder="Address" className="w-full bg-white/5 border border-white/10 
                    rounded-xl p-3 text-white outline-none" value={formData.address} 
                    onChange={e => setFormData({...formData, address: e.target.value})} required />
                    <div className="grid grid-cols-2 gap-4">
                        <input placeholder="Lat" type="number" step="any" className="w-full bg-white/5 border 
                        border-white/10 rounded-xl p-3 text-white outline-none" 
                        value={formData.lat} onChange={e => setFormData({...formData, lat: e.target.value})} required />
                        <input placeholder="Lng" type="number" step="any" className="w-full bg-white/5 border 
                        border-white/10 rounded-xl p-3 text-white outline-none" 
                        value={formData.lng} onChange={e => setFormData({...formData, lng: e.target.value})} required />
                    </div>
                    <input placeholder="Phone" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 
                    text-white outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required />
                    <button type="submit" className="w-full bg-blue-600 py-4 rounded-2xl font-black uppercase 
                    italic text-sm">Save Branch</button>
                    <button type="button" onClick={() => setIsModalOpen(false)} className="w-full text-slate-500 
                    text-[10px] font-black uppercase mt-2">Cancel</button>
                </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default BranchManagement;
