import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ShieldCheck, UploadCloud, CheckCircle2, ChevronDown } from "lucide-react";

export function InteractiveForm({ auth }: { auth: any }) {
  const {
    demoStep, isSimulating, phoneNumber, setPhoneNumber, handleSendOtp,
    otpValues, otpRefs, handleOtpChange, handleOtpKeyDown, handleOtpPaste,
    handleVerifyOtp, handleResetDemo, handleKycSubmit, kycFields, fileInputRef
  } = auth;

  const smoothCollapse = {
    initial: { opacity: 0, height: 0, marginBottom: 0 },
    animate: { opacity: 1, height: "auto", marginBottom: 16 },
    exit: { opacity: 0, height: 0, marginBottom: 0 },
    transition: { duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] } 
  };

  return (
    <div className="w-full max-w-[420px] relative z-10">
      <AnimatePresence mode="wait">
        
        {/* STEP 1: PHONE INPUT */}
        {demoStep === 'phone' && (
          <motion.div key="phone" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -50 }} className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8 text-center border border-slate-100 relative">
            <h3 className="text-slate-800 font-bold text-[22px] mb-2">Login to your account</h3>
            <p className="text-slate-500 text-[13px] mb-6">Enter your phone number to receive an OTP.</p>
            
            <div className="relative flex items-center border border-slate-200 rounded-xl overflow-hidden mb-5 bg-slate-50/50 focus-within:border-[#0071e3] focus-within:ring-[3px] focus-within:ring-blue-100 transition-all duration-300 hover:bg-white">
              <div className="flex items-center gap-1.5 px-3 py-3 border-r border-slate-200 text-slate-600 cursor-pointer hover:bg-slate-100 transition-colors text-sm font-semibold z-10 bg-inherit">
                <span>🇺🇸</span><span>+1</span><span className="text-[9px] ml-1 text-slate-400">▼</span>
              </div>
              <input 
                type="tel" 
                placeholder="Type a number to test..." 
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                onKeyDown={(e) => { if(e.key === 'Enter') handleSendOtp(); }}
                className="w-full p-3 pr-10 text-sm outline-none text-slate-800 bg-transparent placeholder-slate-400 z-10" 
              />
              
              {!phoneNumber && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex h-2 w-2 pointer-events-none z-20">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0071e3]"></span>
                </div>
              )}
            </div>

            <button onClick={handleSendOtp} disabled={isSimulating} className="w-full bg-[#0071e3] hover:bg-[#005bb5] shadow-lg shadow-blue-500/10 text-white font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-[15px] disabled:opacity-80">
              {isSimulating ? <Loader2 className="animate-spin" size={18} /> : "Send OTP"}
            </button>
          </motion.div>
        )}

        {/* STEP 2: OTP INPUT */}
        {demoStep === 'otp' && (
          <motion.div key="otp" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8 text-center border border-slate-100">
            <h3 className="text-slate-800 font-medium text-[22px] mb-2">Login to your account</h3>
            <p className="text-slate-500 text-[13px] mb-6">We sent a 6-digit code to your phone.</p>
            
            <div className="flex justify-center gap-2 mb-6">
              {otpValues.map((value: string, i: number) => (
                <input 
                  key={i} type="text" maxLength={1} value={value}
                  ref={(el) => { otpRefs.current[i] = el; }}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  onPaste={handleOtpPaste}
                  className={`w-12 h-12 text-center border rounded-xl text-lg font-semibold text-slate-800 outline-none transition-all duration-300 ${value ? 'border-[#0071e3] ring-[3px] ring-blue-100' : 'border-slate-200 focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 bg-slate-50/50 hover:bg-white'}`} 
                />
              ))}
            </div>

            <button onClick={handleVerifyOtp} disabled={isSimulating || otpValues.join("").length < 6} className={`w-full font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-[15px] mb-4 ${isSimulating ? 'bg-[#0071e3] text-white opacity-80' : otpValues.join("").length === 6 ? 'bg-[#0071e3] hover:bg-[#005bb5] text-white shadow-lg shadow-blue-500/10' : 'bg-[#0071e3]/50 text-white cursor-default'}`}>
              {isSimulating ? <Loader2 className="animate-spin" size={18} /> : "Verify & Login"}
            </button>
            
            <button onClick={handleResetDemo} className="cursor-pointer text-[#0071e3] text-[13px] hover:underline mb-6 outline-none font-semibold transition-colors duration-300">Change phone number</button>

            {/* Developer Mode Auto-fill Button */}
            <div className="bg-blue-50 text-[#0071e3] border border-blue-200 rounded-xl py-2.5 px-4 text-[12px] font-bold cursor-pointer hover:bg-blue-100 transition-colors duration-300"
                 onClick={() => {
                   handleOtpPaste({ preventDefault: () => {}, clipboardData: { getData: () => "304952" } } as any);
                 }}
                 title="Click to auto-fill code"
            >
              Developer Mode: Your code is 304952
            </div>
          </motion.div>
        )}

        {/* STEP 3: KYC PROFILE FORM (Hero Version) */}
        {demoStep === 'kyc' && (
          <motion.div key="kyc" initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100 relative">
            <div className="text-center mb-6">
              <h3 className="text-slate-800 font-medium text-[22px] mb-2">Complete Your Profile</h3>
              <p className="text-slate-500 text-[13px]">Please provide the following details to verify your identity.</p>
            </div>
            
            <div className="flex flex-col">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input type="text" placeholder="First Name" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
                <input type="text" placeholder="Last Name" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white" />
              </div>
              
              <input type="email" placeholder="Email Address" className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-800 outline-none focus:border-[#0071e3] focus:ring-[3px] focus:ring-blue-100 transition-all bg-slate-50/50 hover:bg-white mb-4" />
              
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

              <label className="flex items-start gap-2.5 mt-2 mb-6 cursor-pointer group">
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
          </motion.div>
        )}

      </AnimatePresence>

      {/* Floating Status Badges */}
      {demoStep === 'kyc' && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }} 
          animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
          transition={{ 
            y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
            default: { duration: 0.4 }
          }}
          className="absolute -left-12 lg:-left-24 top-1/3 bg-white border border-blue-100 p-3 rounded-xl shadow-xl shadow-blue-500/10 flex items-center gap-3 z-20"
        >
          <div className="bg-blue-100 p-1.5 rounded-lg">
            <ShieldCheck className="text-[#0071e3] w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-800 text-xs font-bold">Secure Gateway</div>
            <div className="text-[#0071e3] text-[10px] font-semibold">KYC Verification Active</div>
          </div>
        </motion.div>
      )}
    </div>
  );
}