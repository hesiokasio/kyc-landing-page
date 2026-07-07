import React from "react";
import { ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        <a href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tighter text-slate-900 transition-opacity hover:opacity-80">
          <ShieldCheck className="text-[#0071e3] w-6 h-6" />
          KYC Auth<span className="text-[#0071e3]">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-slate-600">
          <a href="/#workflow" className="hover:text-[#0071e3] transition-colors duration-200">Workflow</a>
          <a href="/#builder" className="hover:text-[#0071e3] transition-colors duration-200">Builder</a>
          <a href="/#integrations" className="hover:text-[#0071e3] transition-colors duration-200">Integrations</a>
          <a href="/#features" className="hover:text-[#0071e3] transition-colors duration-200">Features</a>
          <a href="/#faq" className="hover:text-[#0071e3] transition-colors duration-200">FAQ</a>
        </nav>

        <a href="/#pricing" className="bg-[#0071e3] hover:bg-[#005bb5] text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5">
          Buy Now
        </a>
      </div>
    </header>
  );
}