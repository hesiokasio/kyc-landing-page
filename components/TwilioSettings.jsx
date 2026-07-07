import React from "react";
import { MessageSquare, Globe, Code, Settings2, LayoutDashboard } from "lucide-react";

export function TwilioSettings() {
  return (
    <section className="py-24 bg-slate-50 relative z-10 overflow-hidden border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
              <Settings2 size={16} />
              API Configuration
            </div>
            <h2 className="text-4xl font-bold text-[#1d2327] mb-6 leading-tight">
              Seamless <span className="text-[#0071e3]">Twilio</span> Integration.
            </h2>
            <p className="text-slate-500 text-lg mb-8">
              Connect to the world’s leading SMS gateway in seconds. Configure your API credentials, craft your own OTP message, or test locally without spending a dime.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#0071e3] shrink-0 border border-slate-200">
                  <Globe size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800">Global SMS Delivery</h4>
                  <p className="text-slate-500 text-sm mt-1">Powered by Twilio API to guarantee ultra-fast, worldwide OTP delivery to any country code.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#0071e3] shrink-0 border border-slate-200">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800">Custom SMS Templates</h4>
                  <p className="text-slate-500 text-sm mt-1">Write your own message in any language. Just drop the <code className="bg-slate-100 text-pink-500 px-1.5 py-0.5 rounded text-xs">{`{otp}`}</code> tag wherever you want the code to appear.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#0071e3] shrink-0 border border-slate-200">
                  <Code size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800">Built-in Developer Mode</h4>
                  <p className="text-slate-500 text-sm mt-1">Leave the API fields blank to run the plugin locally. Perfect for staging environments and zero-cost testing.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-50 transform rounded-3xl -rotate-3 scale-105"></div>
            
            <div className="relative bg-white rounded-xl shadow-xl border border-slate-200 p-8 pt-10">
              
           
              <div className="absolute -top-4 left-6 bg-slate-900/95 backdrop-blur-sm text-white text-[10px] font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-slate-700/50 uppercase tracking-widest z-20">
                <LayoutDashboard size={14} className="text-[#0071e3]" />
                WP Admin <span className="text-slate-500 mx-0.5">➔</span> <span className="text-[#0071e3]">KYC Settings</span>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">API Credentials</h3>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Twilio Account SID</label>
                  <div className="h-10 w-full bg-slate-50 border border-slate-200 rounded-md flex items-center px-3">
                    <span className="text-slate-400 text-sm tracking-widest">ACXXXXXXXXXXXXXXXXXXXXXXX</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Twilio Auth Token</label>
                  <div className="h-10 w-full bg-slate-50 border border-slate-200 rounded-md flex items-center px-3">
                    <span className="text-slate-400 text-sm tracking-widest">•••••••••••••••••••••••••</span>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">Message Customization</h3>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">SMS Template</label>
                <div className="w-full bg-slate-50 border border-slate-200 rounded-md p-3 text-sm text-slate-600 font-mono">
                  Your KYC verification code is: {`{otp}`}
                </div>
              </div>

              <button className="mt-8 w-full bg-[#4667de] hover:bg-[#3955b8] text-white font-semibold py-3 rounded-md transition-colors shadow-md shadow-blue-500/20">
                Save Settings
              </button>
            </div>

            <div className="absolute -bottom-12 -left-8 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-4 animate-bounce hover:animate-none transition-all cursor-pointer z-30">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                <MessageSquare size={20} className="text-white fill-current" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-0.5">
                  <span className="font-bold text-sm text-slate-800">Messages</span>
                  <span className="text-xs text-slate-400 ml-4">now</span>
                </div>
                <p className="text-sm text-slate-600">Your KYC verification code is: <strong className="text-slate-800">657053</strong></p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}