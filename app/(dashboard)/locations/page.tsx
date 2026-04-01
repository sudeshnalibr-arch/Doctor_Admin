"use client";

import { useState } from 'react';
import dynamic from 'next/dynamic';
import BranchManagement from '@/components/location/BranchManagement';
import { X, MapPin } from 'lucide-react';

// Dynamic Import for Leaflet 
const MapWithNoSSR = dynamic(() => import('@/components/map/MapComponent'), { 
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full bg-white/5 animate-pulse rounded-[2rem] flex 
    items-center justify-center text-slate-500 uppercase font-black text-[10px] tracking-widest">
      Initialising Map Engine...
    </div>
  )
});

export default function LocationsPage() {
  // State to track which branch is being viewed in the Map Modal
  const [selectedLocation, setSelectedLocation] = useState<{
    name: string;
    pos: [number, number];
  } | null>(null);

  return (
    <main className="min-h-screen bg-[#020617] p-4 lg:p-8">
      {/*function 'onViewMap' is passed so BranchManagement can trigger the modal here */}
      <BranchManagement 
        onViewMap={(name, lat, lng) => setSelectedLocation({ name, pos: [lat, lng] })} 
      />

      {/* 2. Professional Map Preview Modal */}
      {selectedLocation && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md" 
            onClick={() => setSelectedLocation(null)} 
          />
          
          {/* Modal Box */}
          <div className="relative bg-[#0F172A] w-full max-w-4xl rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="p-6 flex justify-between items-center border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500">
                   <MapPin size={24} />
                </div>
                <div>
                  <h2 className="text-white font-black italic uppercase tracking-tighter text-xl">
                    Location <span className="text-blue-500">Preview</span>
                  </h2>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    {selectedLocation.name}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedLocation(null)}
                className="p-3 bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-500 rounded-2xl transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* The Leaflet Map Component */}
            <div className="p-6">
               <MapWithNoSSR 
                 pos={selectedLocation.pos} 
                 name={selectedLocation.name} 
               />
            </div>
            
            {/* Action Footer */}
            <div className="p-6 bg-white/[0.02] border-t border-white/5 flex justify-center">
              <button 
                onClick={() => {
                  const [lat, lng] = selectedLocation.pos;
                  window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
                }}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-2xl font-black italic uppercase text-xs transition-all shadow-lg shadow-blue-600/20"
              >
                Open in Google Maps
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}