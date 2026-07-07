import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ToggleRight, UploadCloud, ChevronDown, Settings2, CheckCircle2, Loader2 } from "lucide-react";

export function KycBuilder({ auth }: { auth: any }) {
  const {
    kycFields, toggleKycField, trustScore, trustLabel, barColor, labelColor,
    fileInputRef, handleKycSubmit, isSimulating
  } = auth;

  const smoothCollapse = {
    initial: { opacity: 0, height: 0, marginBottom: 0 },
    animate: { opacity: 1, height: "auto", marginBottom: 16 },
    exit: { opacity: 0, height: 0, marginBottom: 0 },
    transition: { duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] } 
  };

  return (
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-stretch relative z-10 w-full">
      
       <div className="lg:col-span-6 flex flex-col">
          <h2 className="text-4xl font-bold text-[#0071e3] mb-5">
           Tailor Your Flow
       </h2>
        <p className="text-slate-500 mb-10 leading-relaxed text-[15px]">
          Your business, your rules. Toggle fields to collect exactly what you need—from basic data to ID uploads. Real-time visual control, native to Elementor.
        </p>
        
        <div className="bg-white border border-slate-200 shadow-xl shadow-slate-200/40 rounded-[2rem] p-8 relative overflow-hidden flex-1 flex flex-col">
          
          <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-100/80">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 text-pink-600 text-[11px] font-black tracking-widest uppercase border border-pink-100">
              <Settings2 size={14}/> Elementor Controls
            </div>

            <div className="flex items-center gap-2.5 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-100">
              <div className="relative flex h-2 w-2">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 ${barColor.split(' ')[0]}`}></span>
                <span className={`relative inline-flex rounded-full h-2 w-2 ${barColor.split(' ')[0]}`}></span>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${labelColor}`}>
                {trustLabel}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col gap-2 flex-1 justify-center">
            <div className="p-3.5 rounded-2xl hover:bg-slate-50 transition-colors duration-300 cursor-pointer flex justify-between items-center group" onClick={() => toggleKycField('phone')}>
              <span className="text-[14px] font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors pointer-events-none">Ask for Phone Number</span>
              <ToggleRight className={`w-9 h-9 pointer-events-none transition-all duration-300 ${kycFields.phone ? 'text-emerald-500' : 'text-slate-300 rotate-180'}`} />
            </div>
            <div className="w-full h-px bg-slate-100 my-1"></div>
            
            <div className="p-3.5 rounded-2xl hover:bg-slate-50 transition-colors duration-300 cursor-pointer flex justify-between items-center group" onClick={() => toggleKycField('dob_gender')}>
              <span className="text-[14px] font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors pointer-events-none">DOB & Gender</span>
              <ToggleRight className={`w-9 h-9 pointer-events-none transition-all duration-300 ${kycFields.dob_gender ? 'text-emerald-500' : 'text-slate-300 rotate-180'}`} />
            </div>
            <div className="w-full h-px bg-slate-100 my-1"></div>
            
            <div className="p-3.5 rounded-2xl hover:bg-slate-50 transition-colors duration-300 cursor-pointer flex justify-between items-center group" onClick={() => toggleKycField('nationality')}>
              <span className="text-[14px] font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors pointer-events-none">Nationality & ID Type</span>
              <ToggleRight className={`w-9 h-9 pointer-events-none transition-all duration-300 ${kycFields.nationality ? 'text-emerald-500' : 'text-slate-300 rotate-180'}`} />
            </div>
            <div className="w-full h-px bg-slate-100 my-1"></div>
            
            <div className="p-3.5 rounded-2xl hover:bg-slate-50 transition-colors duration-300 cursor-pointer flex justify-between items-center group" onClick={() => toggleKycField('address')}>
              <span className="text-[14px] font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors pointer-events-none">Full Address Fields</span>
              <ToggleRight className={`w-9 h-9 pointer-events-none transition-all duration-300 ${kycFields.address ? 'text-emerald-500' : 'text-slate-300 rotate-180'}`} />
            </div>
            <div className="w-full h-px bg-slate-100 my-1"></div>
            
            <div className="p-3.5 rounded-2xl hover:bg-slate-50 transition-colors duration-300 cursor-pointer flex justify-between items-center group" onClick={() => toggleKycField('document')}>
              <span className="text-[14px] font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors pointer-events-none">Document Upload</span>
              <ToggleRight className={`w-9 h-9 pointer-events-none transition-all duration-300 ${kycFields.document ? 'text-emerald-500' : 'text-slate-300 rotate-180'}`} />
            </div>
          </div>
        </div>
      </div>

  
      <div className="lg:col-span-6 flex flex-col">
        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_80px_-15px_rgba(0,0,0,0.1)] border border-slate-100 p-8 md:p-12 mx-auto max-w-[540px] w-full transition-all duration-500 relative overflow-hidden flex flex-col h-full">
          
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
          <div className="absolute top-6 right-6 bg-slate-50 text-slate-500 border border-slate-200 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">Live Preview</div>
          
          <div className="text-center mb-10 mt-4">
            <h3 className="text-slate-900 font-bold text-[26px] mb-2 tracking-tight">Complete Your Profile</h3>
            <p className="text-slate-500 text-[14px]">Please provide the following details to verify your identity.</p>
          </div>
          
          <div className="flex flex-col flex-1">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="First Name" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
              <input type="text" placeholder="Last Name" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
            </div>
            
            <input type="email" placeholder="Email Address" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white mb-4" />

            <AnimatePresence initial={false}>
              {kycFields.phone && (
                <motion.div variants={smoothCollapse} initial="initial" animate="animate" exit="exit" className="overflow-hidden">
                  <input type="tel" placeholder="Phone Number" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {kycFields.dob_gender && (
                <motion.div variants={smoothCollapse} initial="initial" animate="animate" exit="exit" className="overflow-hidden">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Date of Birth" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                    <div className="relative">
                      <select className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 appearance-none bg-slate-50/50 hover:bg-white transition-all cursor-pointer">
                        <option value="">Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-3.5 text-slate-400 pointer-events-none"/>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {kycFields.nationality && (
                <motion.div variants={smoothCollapse} initial="initial" animate="animate" exit="exit" className="overflow-hidden">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <select className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 appearance-none bg-slate-50/50 hover:bg-white transition-all cursor-pointer">
                        <option value="">Nationality</option>
                        <option value="us">United States</option>
                        <option value="uk">United Kingdom</option>
                        <option value="ca">Canada</option>
                        <option value="au">Australia</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-3.5 text-slate-400 pointer-events-none"/>
                    </div>
                    <input type="text" placeholder="National ID / Passport" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {kycFields.address && (
                <motion.div variants={smoothCollapse} initial="initial" animate="animate" exit="exit" className="overflow-hidden">
                  <div className="flex flex-col gap-4">
                    <div className="relative">
                      <select className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 appearance-none bg-slate-50/50 hover:bg-white transition-all cursor-pointer">
                        <option value="">Select Country</option>
                        <option value="us">United States</option>
                        <option value="uk">United Kingdom</option>
                        <option value="ca">Canada</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-3.5 text-slate-400 pointer-events-none"/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="State / Province" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                      <input type="text" placeholder="City" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                    </div>
                    <input type="text" placeholder="Address Line 1" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Address Line 2 (Optional)" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                      <input type="text" placeholder="Zip Code" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {kycFields.document && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, marginBottom: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, height: "auto", marginBottom: 16, scale: 1 }} 
                  exit={{ opacity: 0, height: 0, marginBottom: 0, scale: 0.95 }} 
                  transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                  className="overflow-hidden origin-top"
                >
                  <input type="file" ref={fileInputRef} className="hidden" />
                  <div 
                    className="border-2 border-dashed border-blue-200 bg-blue-50/40 rounded-xl p-4 text-center hover:bg-blue-50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-3 group"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="bg-white p-3 rounded-full shadow-sm border border-blue-100 group-hover:scale-110 transition-transform duration-300">
                      <UploadCloud className="text-[#0071e3]" size={24} />
                    </div>
                    <span className="text-[14px] font-semibold text-[#0071e3]">Upload ID Document</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-auto pt-6">
              <label className="flex items-start gap-2.5 mb-6 cursor-pointer group">
                <div className="relative flex items-center justify-center mt-0.5">
                  <input type="checkbox" defaultChecked className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-md checked:bg-[#0071e3] checked:border-[#0071e3] transition-colors cursor-pointer group-hover:border-blue-400" />
                  <CheckCircle2 size={14} className="absolute text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                </div>
                <span className="text-[13px] text-slate-500 select-none leading-relaxed">
                  I agree to the <span className="text-[#0071e3] font-semibold cursor-pointer hover:underline">Terms & Conditions</span> and Privacy Policy
                </span>
              </label>

              <button 
                onClick={handleKycSubmit}
                disabled={isSimulating}
                className="cursor-pointer w-full bg-[#0071e3] hover:bg-[#005bb5] shadow-lg shadow-blue-600/20 text-white font-bold py-3.5 rounded-xl transition-all duration-300 text-[16px] disabled:opacity-80 disabled:cursor-wait flex items-center justify-center gap-2"
              >
                {isSimulating ? <Loader2 className="animate-spin" size={20} /> : "Save & Continue"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}