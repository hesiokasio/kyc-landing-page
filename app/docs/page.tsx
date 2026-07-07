import React from "react";
import { BookOpen, ShieldCheck, Settings, Layout, Users, Globe, Terminal } from "lucide-react";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
export default function Documentation() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-['Poppins',sans-serif] flex flex-col selection:bg-blue-200">
      
      <div className="flex-1 flex flex-col md:flex-row w-full">
        <Header />
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-72 bg-slate-50 border-r border-slate-200 md:sticky top-0 md:h-screen overflow-y-auto p-6 md:p-8 shrink-0">
          <a href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tighter mb-10 text-slate-900 hover:opacity-80 transition-opacity">
            <ShieldCheck className="text-[#0071e3] w-6 h-6" />
            KYC Auth<span className="text-[#0071e3]">.</span> Docs
          </a>
          
          <nav className="space-y-1.5 text-[14px] font-medium text-slate-600">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 mt-8">Getting Started</p>
            <a href="#intro" className="block py-2 px-3 rounded-lg hover:bg-white hover:text-[#0071e3] hover:shadow-sm transition-all">Introduction</a>
            <a href="#installation" className="block py-2 px-3 rounded-lg hover:bg-white hover:text-[#0071e3] hover:shadow-sm transition-all">1. Installation Guide</a>
            
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 mt-8">Configuration</p>
            <a href="#sms-gateway" className="block py-2 px-3 rounded-lg hover:bg-white hover:text-[#0071e3] hover:shadow-sm transition-all">2. SMS Gateway (Twilio)</a>
            <a href="#widgets" className="block py-2 px-3 rounded-lg hover:bg-white hover:text-[#0071e3] hover:shadow-sm transition-all">3. Elementor Widgets</a>
            
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 mt-8">Management</p>
            <a href="#admin" className="block py-2 px-3 rounded-lg hover:bg-white hover:text-[#0071e3] hover:shadow-sm transition-all">4. Admin Management</a>
            <a href="#localization" className="block py-2 px-3 rounded-lg hover:bg-white hover:text-[#0071e3] hover:shadow-sm transition-all">5. Localization</a>
            <a href="#support" className="block py-2 px-3 rounded-lg hover:bg-white hover:text-[#0071e3] hover:shadow-sm transition-all">6. Support & Contact</a>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 bg-white scroll-smooth flex justify-center w-full">
          <div className="w-full max-w-4xl p-6 md:p-16 lg:p-24">
            
            {/* Header */}
            <div id="intro" className="mb-16 scroll-mt-24">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Advanced KYC & Auth for Elementor</h1>
              <div className="flex gap-4 text-sm text-slate-500 font-medium">
                <span className="bg-blue-50 text-[#0071e3] px-3 py-1 rounded-full border border-blue-100">Version 1.0.0</span>
                <span className="flex items-center gap-1"><BookOpen className="w-4 h-4"/> Documentation</span>
              </div>
              <p className="mt-8 text-lg text-slate-600 leading-relaxed">
                Thank you for purchasing our plugin. This documentation covers installation, configuration, and widget setup instructions.
              </p>
            </div>

            {/* Section 1 */}
            <section id="installation" className="mb-16 scroll-mt-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200"><Settings className="w-5 h-5 text-slate-700"/></div>
                <h2 className="text-2xl font-bold">1. Installation Guide</h2>
              </div>
              <p className="text-slate-600 mb-4">To install the plugin, follow these simple steps:</p>
              <ol className="list-decimal pl-5 space-y-3 text-slate-600 mb-6">
                <li>Log into your WordPress Dashboard.</li>
                <li>Navigate to <strong>Plugins &gt; Add New Plugin</strong>.</li>
                <li>Click <strong>Upload Plugin</strong> at the top and select the <code className="bg-slate-100 text-rose-500 px-2 py-0.5 rounded text-sm">elementor-kyc-addon.zip</code> file.</li>
                <li>Click <strong>Install Now</strong> and then click <strong>Activate</strong>.</li>
              </ol>
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
                <p className="text-sm text-amber-800"><strong>Requirements:</strong> This plugin requires the core Elementor plugin to be installed and active on your website.</p>
              </div>
            </section>

            <hr className="border-slate-200 mb-16" />

            {/* Section 2 */}
            <section id="sms-gateway" className="mb-16 scroll-mt-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200"><Terminal className="w-5 h-5 text-slate-700"/></div>
                <h2 className="text-2xl font-bold">2. SMS Gateway Configuration (Twilio)</h2>
              </div>
              
              <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl mb-6">
                <h4 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">Built-in Developer Mode</h4>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  By default, the plugin runs in Developer Mode. In this mode, verification codes are safely displayed in a green notice block directly on the screen for easy UI testing without spending SMS credits.
                </p>
              </div>

              <p className="text-slate-600 mb-4">To switch to <strong>Live Production Mode</strong> and send real international text messages:</p>
              <ul className="list-disc pl-5 space-y-3 text-slate-600 mb-6">
                <li>Go to <strong>KYC Settings</strong> in your WordPress main sidebar menu.</li>
                <li>Enter your Twilio credentials: Account SID, Auth Token, and your Twilio Sender Phone Number.</li>
                <li>Customize your message template if desired (use the <code className="bg-slate-100 text-rose-500 px-1 py-0.5 rounded text-sm">{'{otp}'}</code> placeholder).</li>
                <li>Click <strong>Save Changes</strong>.</li>
              </ul>
              <p className="text-slate-600 italic text-sm">Once saved, the Developer Mode banner will automatically disappear, and real SMS authentication will handle all live user logins.</p>
            </section>

            <hr className="border-slate-200 mb-16" />

            {/* Section 3 */}
            <section id="widgets" className="mb-16 scroll-mt-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200"><Layout className="w-5 h-5 text-slate-700"/></div>
                <h2 className="text-2xl font-bold">3. Setting up the Widgets in Elementor</h2>
              </div>
              
              <h3 className="text-lg font-bold mb-3 text-[#0071e3]">A. OTP Login Widget</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 mb-8">
                <li>Open any page with Elementor and search for <strong>OTP Login</strong>.</li>
                <li>Drag the widget into your section.</li>
                <li>Under Content, customize your form headings, descriptions, and button text.</li>
                <li>Set up the <strong>Redirection Rules</strong>: select where users should land after login and choose whether new users should be strictly forced to fill out the KYC form first.</li>
              </ul>

              <h3 className="text-lg font-bold mb-3 text-[#0071e3]">B. KYC Profile Form Widget</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 mb-4">
                <li>Search for <strong>KYC Profile Form</strong> and drag it onto your verification page.</li>
                <li>Toggle the visibility switchers to show or hide fields (Name, DOB, Nationality, Address, ID Upload, etc.).</li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-[#0071e3] p-4 rounded-r-xl">
                <p className="text-sm text-blue-800"><strong>GDPR Compliance:</strong> Enable the Terms Checkbox, type your text, and paste your dedicated Privacy Policy URL in the provided input link. No raw HTML required!</p>
              </div>
            </section>

            <hr className="border-slate-200 mb-16" />

            {/* Section 4 */}
            <section id="admin" className="mb-16 scroll-mt-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200"><Users className="w-5 h-5 text-slate-700"/></div>
                <h2 className="text-2xl font-bold">4. Admin Management</h2>
              </div>
              <p className="text-slate-600 mb-4">To manage user identities, navigate to <strong>Users &gt; All Users</strong>. You will notice a smart, native column called KYC Status:</p>
              
              <div className="space-y-4 mb-6">
                <div className="flex gap-3 items-start border border-slate-200 p-4 rounded-xl">
                  <div className="mt-0.5 w-3 h-3 rounded-full bg-emerald-500 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                  <div><strong className="text-slate-900 block mb-1">KYC Submitted</strong><p className="text-sm text-slate-500">User successfully completed phone verification and uploaded their document.</p></div>
                </div>
                <div className="flex gap-3 items-start border border-slate-200 p-4 rounded-xl">
                  <div className="mt-0.5 w-3 h-3 rounded-full bg-amber-500 shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                  <div><strong className="text-slate-900 block mb-1">Phone Verified Only</strong><p className="text-sm text-slate-500">User logged in via SMS but hasn't filled out the identity document form yet.</p></div>
                </div>
                <div className="flex gap-3 items-start border border-slate-200 p-4 rounded-xl">
                  <div className="mt-0.5 w-3 h-3 rounded-full bg-slate-300 shrink-0"></div>
                  <div><strong className="text-slate-900 block mb-1">No Submission</strong><p className="text-sm text-slate-500">Standard users with no verification records.</p></div>
                </div>
              </div>
              <p className="text-slate-600 text-sm">To review a user's address data or download their passport/ID document file, simply click <strong>Edit User</strong> and scroll down to the bottom section.</p>
            </section>

            <hr className="border-slate-200 mb-16" />

            {/* Section 5 & 6 */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <section id="localization" className="scroll-mt-12">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Globe className="w-5 h-5 text-slate-400"/> 5. Localization</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The plugin is fully translation-ready. A standard <code className="bg-slate-100 text-rose-500 px-1 py-0.5 rounded">.pot</code> file is included in the <code>/languages/</code> directory. You can use plugins like Loco Translate or software like Poedit to translate all strings into your native language.
                </p>
              </section>

              <section id="support" className="scroll-mt-12 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h2 className="text-xl font-bold mb-4">6. Support & Contact</h2>
                <p className="text-sm text-slate-600 mb-3">If you have any questions or need assistance, we are here to help!</p>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li><strong className="text-slate-900">Support via Envato:</strong> Reach out through our CodeCanyon profile contact form.</li>
                  <li><strong className="text-slate-900">Response Time:</strong> We aim to respond within 24-48 hours.</li>
                </ul>
                <p className="text-xs text-slate-400 mt-4 italic">Note: Customizations and third-party theme compatibility issues are not covered under standard support.</p>
              </section>
            </div>

          </div>
        </main>
      </div>

      <Footer />
      
    </div>
  );
}