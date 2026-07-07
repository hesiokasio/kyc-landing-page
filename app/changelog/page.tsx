import React from "react";
import { Rocket, Plus, ArrowLeft } from "lucide-react";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";

export default function Changelog() {
  return (
    <div className="min-h-screen bg-[#F5F5F5] text-slate-900 font-['Poppins',sans-serif] selection:bg-blue-200">
      <Header />
      {/* Navbar Minimal */}
      <nav className="max-w-4xl mx-auto px-6 py-10">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#0071e3] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>
      </nav>

      <main className="max-w-3xl mx-auto px-6 pb-24">
        
        {/* Header */}
        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">Changelog</h1>
          <p className="text-lg text-slate-500">New updates and improvements to KYC Auth.</p>
        </header>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-6 space-y-16">
          
          {/* Version 1.0.0 */}
          <div className="relative pl-8 md:pl-12">
            
            {/* Timeline Dot & Icon */}
            <div className="absolute -left-[17px] top-1 w-8 h-8 bg-blue-50 border-2 border-[#0071e3] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,113,227,0.2)]">
              <Rocket className="w-4 h-4 text-[#0071e3]" />
            </div>

            {/* Version Meta */}
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-6">
              <h2 className="text-2xl font-bold text-slate-900">v1.0.0</h2>
              <span className="text-sm font-medium text-slate-400">June 2026</span>
              <span className="inline-block bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100 w-fit">Initial Release</span>
            </div>

            {/* Content Card */}
            <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Plus className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-[15px]"><strong className="text-slate-900">Twilio SMS Gateway:</strong> Full integration with Developer Mode for zero-cost testing.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plus className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-[15px]"><strong className="text-slate-900">OTP Login Widget:</strong> Native Elementor drag-and-drop widget.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plus className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-[15px]"><strong className="text-slate-900">KYC Profile Form:</strong> Dynamic fields with GDPR compliance integration.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plus className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-[15px]"><strong className="text-slate-900">Force KYC Routing:</strong> Conditional redirection for unverified users.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plus className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-[15px]"><strong className="text-slate-900">WordPress Admin Sync:</strong> Smart KYC status columns in the native Users dashboard.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plus className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-[15px]"><strong className="text-slate-900">Localization:</strong> Translation ready with .pot file included.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </main>

      <Footer />
      
    </div>
  );
}