import React from 'react';
import { MapPin } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-slate-900 p-1.5 rounded-lg">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">Semera<span className="text-primary font-light">Guide</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-slate-900 transition-colors">Home</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Directory</a>
          <a href="#" className="hover:text-slate-900 transition-colors">About Semera</a>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Location</p>
            <p className="text-xs font-bold text-slate-800">Semera, Afar, Ethiopia</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;