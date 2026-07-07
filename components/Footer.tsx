import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#0B0E14] border-t border-slate-800/40 py-16 relative z-10 text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <a href="/" className="text-slate-400 font-bold tracking-tight text-[15px] cursor-pointer hover:text-white transition-colors select-none">
          KYC Auth<span className="text-[#0071e3]">.</span>
        </a>
        
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[13px] font-medium">
          <a href="/docs" className="hover:text-white transition-colors duration-200 cursor-pointer">Documentation</a>
          <a href="/#faq" className="hover:text-white transition-colors duration-200 cursor-pointer">Support Policy</a>
          <a href="/changelog" className="hover:text-white transition-colors duration-200 cursor-pointer">Changelog</a>
        </div>
        
        <p className="text-[13px] text-slate-600 cursor-default select-none">
          © 2026. Built for WordPress & Elementor.
        </p>

      </div>
    </footer>
  );
}