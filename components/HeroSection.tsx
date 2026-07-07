import React from "react";
import { motion } from "framer-motion";

export function HeroSection() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-7">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mb-6 border border-blue-200">
        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
        Live Interactive Preview
      </div>
      
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">
        Frictionless OTP <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0071e3] to-blue-600">
          Automated KYC
        </span>
      </h1>
      
      <p className="text-[16px] text-slate-500 mb-10 max-w-lg leading-relaxed font-medium">
        A smart authentication gateway that pairs instant SMS logins with conditional routing, seamlessly directing unverified users to your custom Elementor forms.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
  <a 
    href="https://codecanyon.net/user/your_username/portfolio" 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-full sm:w-[200px] bg-[#0071e3] hover:bg-[#005bb5] shadow-lg shadow-blue-500/10 text-white py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 text-[15px] cursor-pointer"
  >
    Download Plugin
  </a>
  <a 
    href="https://demo.yourdomain.com" 
    target="_blank" 
    rel="noopener noreferrer"
    className="w-full sm:w-[200px] bg-white hover:bg-slate-50 text-[#0071e3] border border-blue-200 shadow-sm py-3.5 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 text-[15px] cursor-pointer"
  >
    Live Preview
  </a>
</div>
      
      <p className="text-xs font-semibold text-slate-400 pl-1 mb-4">
        * Sandbox powered by InstaWP. Generates a temporary live WordPress backend dashboard.
      </p>
    </motion.div>
  );
}