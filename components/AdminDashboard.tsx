"use client";

import React, { useState } from "react";
import { Users, Settings, MessageSquare } from "lucide-react";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users");

  return (
    <section className="py-24 bg-white relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16 h-28">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-4xl font-bold text-[#0071e3] mb-4">
              {activeTab === "users" ? "Native WordPress Integration" : "Plug & Play Configuration."}
            </h2>
            <p className="text-slate-500 text-lg max-w-3xl mx-auto">
              {activeTab === "users" 
                ? "Manage user authentications, track verified phone numbers, and review KYC statuses directly inside your native WordPress Users list."
                : "Link your Twilio account in seconds. Our minimal settings panel gets you up and running without touching a single line of code."}
            </p>
          </div>
        </div>

        <div className="rounded-md overflow-hidden shadow-2xl shadow-slate-300/50 flex border border-slate-300 bg-[#f0f0f1] min-h-[500px]">
          
          <div className="hidden md:flex flex-col w-48 bg-[#1d2327] text-white shrink-0 py-4 transition-all">
            <div className="px-4 mb-6 font-semibold text-sm">Dashboard</div>
            
            <div 
              onClick={() => setActiveTab("users")}
              className={`px-4 py-2 text-sm font-semibold cursor-pointer transition-colors border-l-4 ${activeTab === "users" ? "text-[#72aee6] border-[#72aee6] bg-[#2c3338]" : "text-slate-300 border-transparent hover:text-white hover:bg-[#2c3338]"}`}
            >
              <Users size={16} className="inline mr-2" /> Users
            </div>
            
            <div className="px-8 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer">All Users</div>
            <div className="px-8 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer">Add New</div>
            <div className="px-8 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer">Profile</div>
            
            <div 
              onClick={() => setActiveTab("settings")}
              className={`px-4 py-2 text-sm font-semibold cursor-pointer mt-4 transition-colors border-l-4 ${activeTab === "settings" ? "text-[#72aee6] border-[#72aee6] bg-[#2c3338]" : "text-slate-300 border-transparent hover:text-white hover:bg-[#2c3338]"}`}
            >
              <Settings size={16} className="inline mr-2" /> KYC Settings
            </div>
          </div>

          <div className="flex-1 p-6 overflow-x-auto relative">
            
            {activeTab === "users" && (
              <div className="animate-in fade-in duration-500">
                <h1 className="text-[23px] font-normal text-[#1d2327] mb-4">Users</h1>
                
                <div className="flex justify-between items-center mb-2">
                  <div className="text-[13px] text-[#2271b1] cursor-pointer">
                    All <span className="text-slate-500">(1,204)</span> | <span className="font-semibold text-[#1d2327]">Pending KYC</span> <span className="text-slate-500">(3)</span>
                  </div>
                  <div className="flex gap-2">
                    <input type="text" className="border border-[#8c8f94] rounded-[3px] px-2 py-1 text-[13px] bg-white" placeholder="Search users..." />
                    <button className="border border-[#2271b1] bg-[#f6f7f7] text-[#2271b1] rounded-[3px] px-3 py-1 text-[13px] font-semibold hover:bg-[#f0f0f1]">Search</button>
                  </div>
                </div>

                <div className="bg-white border border-[#c3c4c7] shadow-sm rounded-sm">
                  <table className="w-full text-left text-[13px] text-[#2c3338] whitespace-nowrap">
                    <thead>
                      <tr className="border-b border-[#c3c4c7]">
                        <th className="p-2 font-semibold w-8"><input type="checkbox" className="rounded-sm border-[#8c8f94]" /></th>
                        <th className="p-2 font-semibold text-[#2271b1]">Username</th>
                        <th className="p-2 font-semibold">Name</th>
                        <th className="p-2 font-semibold">Email</th>
                        <th className="p-2 font-semibold">Phone Number</th>
                        <th className="p-2 font-semibold">Role</th>
                        <th className="p-2 font-semibold">KYC Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#c3c4c7]">
                      
                      <tr className="bg-[#f6f7f7] hover:bg-slate-50">
                        <td className="p-2"><input type="checkbox" className="rounded-sm border-[#8c8f94]" /></td>
                        <td className="p-2">
                          <div className="font-bold text-[#2271b1] flex items-center gap-2">
                            <div className="w-8 h-8 rounded-sm bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-400"><Users size={16} /></div>
                            david_miller
                          </div>
                        </td>
                        <td className="p-2">David Miller</td>
                        <td className="p-2 text-[#2271b1]">david.m@example.com</td>
                        <td className="p-2">+1 (555) 019-8372</td>
                        <td className="p-2">Subscriber</td>
                        <td className="p-2"><span className="inline-block bg-[#f0f9f0] text-[#1e8a3a] px-3 py-1 rounded-full text-xs font-medium border border-[#c3e6cb]">Verified</span></td>
                      </tr>

                      <tr className="hover:bg-slate-50">
                        <td className="p-2"><input type="checkbox" className="rounded-sm border-[#8c8f94]" /></td>
                        <td className="p-2">
                          <div className="font-bold text-[#2271b1] flex items-center gap-2">
                            <div className="w-8 h-8 rounded-sm bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-400"><Users size={16} /></div>
                            sarah_smith
                          </div>
                        </td>
                        <td className="p-2">Sarah Smith</td>
                        <td className="p-2 text-[#2271b1]">sarah@example.com</td>
                        <td className="p-2">+44 7911 123456</td>
                        <td className="p-2">Subscriber</td>
                        <td className="p-2"><span className="inline-block bg-[#fff8e5] text-[#d97a00] px-3 py-1 rounded-full text-xs font-medium border border-[#ffe5b4]">Pending Review</span></td>
                      </tr>

                      <tr className="bg-[#f6f7f7] hover:bg-slate-50">
                        <td className="p-2"><input type="checkbox" className="rounded-sm border-[#8c8f94]" /></td>
                        <td className="p-2">
                          <div className="font-bold text-[#2271b1] flex items-center gap-2">
                            <div className="w-8 h-8 rounded-sm bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-400"><Users size={16} /></div>
                            mike_design
                          </div>
                        </td>
                        <td className="p-2">—</td>
                        <td className="p-2 text-[#2271b1]">mike.d@example.com</td>
                        <td className="p-2">+1 987 654 3210</td>
                        <td className="p-2">Subscriber</td>
                        <td className="p-2"><span className="inline-block bg-[#fdf2f2] text-[#d63638] px-3 py-1 rounded-full text-xs font-medium border border-[#f5c6cb]">Rejected</span></td>
                      </tr>

                      <tr className="hover:bg-slate-50">
                        <td className="p-2"><input type="checkbox" className="rounded-sm border-[#8c8f94]" /></td>
                        <td className="p-2">
                          <div className="font-bold text-[#2271b1] flex items-center gap-2">
                            <div className="w-8 h-8 rounded-sm bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-400"><Users size={16} /></div>
                            emma_wilson
                          </div>
                        </td>
                        <td className="p-2">Emma Wilson</td>
                        <td className="p-2 text-[#2271b1]">emma.w@domain.com</td>
                        <td className="p-2">+61 400 123 456</td>
                        <td className="p-2">Subscriber</td>
                        <td className="p-2"><span className="inline-block bg-[#f0f9f0] text-[#1e8a3a] px-3 py-1 rounded-full text-xs font-medium border border-[#c3e6cb]">Verified</span></td>
                      </tr>

                      <tr className="bg-[#f6f7f7] hover:bg-slate-50">
                        <td className="p-2"><input type="checkbox" className="rounded-sm border-[#8c8f94]" /></td>
                        <td className="p-2">
                          <div className="font-bold text-[#2271b1] flex items-center gap-2">
                            <div className="w-8 h-8 rounded-sm bg-slate-200 flex-shrink-0 flex items-center justify-center text-slate-400"><Users size={16} /></div>
                            guest_8902
                          </div>
                        </td>
                        <td className="p-2">—</td>
                        <td className="p-2 text-[#2271b1]">guest8902@domain.local</td>
                        <td className="p-2">—</td>
                        <td className="p-2">Subscriber</td>
                        <td className="p-2"><span className="inline-block bg-[#f6f7f7] text-[#646970] px-3 py-1 rounded-full text-xs font-medium border border-[#c3c4c7]">Not Submitted</span></td>
                      </tr>

                    </tbody>
                  </table>
                </div>
              </div>
            )}

          
            {activeTab === "settings" && (
              <div className="animate-in fade-in duration-500 relative h-full">
                
                <p className="text-[13px] text-[#646970] mb-4">
                  Enter your Twilio API credentials to enable SMS delivery. Leave fields blank to run the plugin in local Developer Mode.
                </p>

                <div className="bg-white border border-[#c3c4c7] shadow-sm p-6 max-w-3xl relative">
                  
                  {/* بخش Credentials */}
                  <h2 className="text-[14px] font-semibold text-[#1d2327] mb-2">API Credentials</h2>
                  <table className="w-full text-left text-[14px] text-[#2c3338] mb-6">
                    <tbody>
                      <tr className="border-b border-transparent">
                        <th className="py-3 font-semibold w-[35%] align-top">Twilio Account SID</th>
                        <td className="py-3">
                          <input type="text" disabled className="w-full max-w-md bg-white border border-[#8c8f94] rounded-[3px] px-2 py-1 text-[13px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.07)] tracking-widest text-slate-400" value="ACXXXXXXXXXXXXXXXXXXXXXXX" />
                        </td>
                      </tr>
                      <tr className="border-b border-transparent">
                        <th className="py-3 font-semibold w-[35%] align-top">Twilio Auth Token</th>
                        <td className="py-3">
                          <input type="password" disabled className="w-full max-w-md bg-white border border-[#8c8f94] rounded-[3px] px-2 py-1 text-[13px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.07)] tracking-widest text-slate-400" value="•••••••••••••••••••••••••" />
                        </td>
                      </tr>
                      <tr className="border-b border-transparent">
                        <th className="py-3 font-semibold w-[35%] align-top">Twilio Sender Number</th>
                        <td className="py-3">
                          <input type="text" disabled className="w-full max-w-md bg-white border border-[#8c8f94] rounded-[3px] px-2 py-1 text-[13px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.07)] text-slate-400" value="+1 (234) 567-8900" />
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* بخش Message */}
                  <h2 className="text-[14px] font-semibold text-[#1d2327] mb-2">Message Customization</h2>
                  <table className="w-full text-left text-[14px] text-[#2c3338]">
                    <tbody>
                      <tr className="border-b border-transparent">
                        <th className="py-3 font-semibold w-[35%] align-top">
                          SMS Template
                          <p className="text-[12px] text-[#646970] font-normal mt-1 leading-relaxed">
                            Use <code className="bg-[#f0f0f1] px-1 py-0.5 rounded text-[12px]">{`{otp}`}</code> where you want the 6-digit code to appear.
                          </p>
                        </th>
                        <td className="py-3">
                          <textarea disabled className="w-full max-w-md bg-white border border-[#8c8f94] rounded-[3px] p-2 text-[13px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.07)] text-slate-600 font-mono h-20 resize-none" value="Your KYC verification code is: {otp}"></textarea>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="mt-6">
                    <button className="bg-[#2271b1] hover:bg-[#135e96] text-white text-[13px] px-4 py-1.5 rounded-[3px] cursor-pointer">
                      Save Settings
                    </button>
                  </div>
                </div>

              </div>
            )}
            
          </div>
        </div>
      </div>
    </section>
  );
}