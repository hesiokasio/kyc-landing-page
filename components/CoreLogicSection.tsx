import React from "react";
import { ToggleRight, Smartphone, ShieldAlert, ArrowRight, FileText } from "lucide-react";

export function CoreLogicSection({ auth }: { auth: any }) {
  const { isForceKyc, setIsForceKyc } = auth;

  return (
    <div className="max-w-7xl mx-auto px-6 pb-20 lg:pb-24">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl font-bold text-[#0071e3] mb-4">Unified Authentication</h2>
        <p className="text-slate-500 text-[15px] leading-relaxed">
          Stop treating login and verification as separate steps. Enable "Force KYC" to automatically lock your dashboard and route unverified users straight to your identity form.
        </p>
        
        <div className="mt-8 inline-flex items-center gap-4 bg-white border border-slate-200 shadow-sm p-3 rounded-2xl cursor-pointer hover:shadow-md transition-shadow" onClick={() => setIsForceKyc(!isForceKyc)}>
          <span className={`text-sm font-bold ${!isForceKyc ? 'text-emerald-600' : 'text-slate-400'}`}>Independent</span>
          <ToggleRight size={44} className={`transition-transform duration-300 ${isForceKyc ? 'rotate-0 text-emerald-500' : 'rotate-180 text-slate-400'}`} />
          <span className={`text-sm font-bold ${isForceKyc ? 'text-emerald-600' : 'text-slate-400'}`}>Force KYC Integration</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        
        <div className="bg-white border border-slate-200 shadow-sm p-8 rounded-3xl relative h-full flex flex-col justify-center">
          <div className="w-12 h-12 bg-amber-50 border border-amber-100 rounded-2xl flex items-center justify-center mb-4">
            <Smartphone className="text-amber-500" />
          </div>
          <h3 className="text-slate-900 font-bold text-lg mb-2">1. Phone Login</h3>
          <p className="text-slate-600 text-sm">User authenticates via SMS.</p>
        </div>
        
        <div className="flex justify-center p-6 text-center h-full flex flex-col justify-center">
          <div className={`w-full p-6 rounded-3xl border transition-colors duration-300 ${isForceKyc ? 'bg-teal-50 border-teal-200' : 'bg-slate-50 border-slate-200'}`}>
            {isForceKyc ? (
              <>
                <ShieldAlert className="mx-auto mb-3 text-teal-500 animate-bounce" size={32} />
                <div className="font-bold text-teal-700">Bouncer Engaged</div>
                <p className="text-xs text-teal-600/80 mt-2">Checking KYC DB. Profile missing? Lock dashboard, redirect user.</p>
              </>
            ) : (
              <>
                <ArrowRight className="mx-auto mb-3 text-slate-400" size={32} />
                <div className="font-bold text-slate-600">Pass-through</div>
                <p className="text-xs text-slate-500 mt-2">User browses freely. No instant checks.</p>
              </>
            )}
          </div>
        </div>

        <div className={`p-8 rounded-3xl transition-opacity duration-300 h-full flex flex-col justify-center ${isForceKyc ? 'bg-white border border-slate-200 shadow-sm opacity-100' : 'bg-slate-50 border border-slate-200 opacity-50'}`}>
          <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center mb-4">
            <FileText className="text-indigo-600" />
          </div>
          <h3 className="text-slate-900 font-bold text-lg mb-2">2. Identity Form</h3>
          <p className="text-slate-600 text-sm">User is forced to submit documents before proceeding.</p>
        </div>

      </div>
    </div>
  );
}