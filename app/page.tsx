"use client";

import { HeroSection } from "../components/HeroSection";
import { InteractiveForm } from "../components/InteractiveForm";
import { CoreLogicSection } from "../components/CoreLogicSection";
import { KycBuilder } from "../components/KycBuilder";
import { AdminDashboard } from "../components/AdminDashboard";
import { TwilioSettings } from "../components/TwilioSettings";
import { TerminalConsole } from "../components/TerminalConsole";
import { FeatureChecklist } from "../components/FeatureChecklist";
import { useAuthDemo } from "../hooks/useAuthDemo"; 
import { ShieldCheck, HelpCircle } from "lucide-react";
import { FaWordpress } from "react-icons/fa";
import { SiTwilio, SiElementor, SiWordpress, SiPhp } from "react-icons/si";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export default function Home() {
  const authLogic = useAuthDemo();

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-slate-900 font-['Poppins',sans-serif] selection:bg-blue-200 overflow-hidden relative">
      
      {/* Navigation */}
      <Header />
      <div className="h-24 w-full relative z-10"></div>

      {/* Layer 1: Hero & Simulator */}
      <main className="max-w-7xl mx-auto px-6 pt-10 lg:pt-16 pb-24 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        <HeroSection />
        <div className="relative flex justify-center lg:justify-end w-full mt-8 lg:mt-0 lg:col-span-5">
           <InteractiveForm auth={authLogic} />
        </div>
      </main>

      {/* Trust Badges */}
      <section className="w-full pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="border-t border-slate-200/60 pt-10">
            <p className="text-slate-400 text-xs font-bold tracking-widest uppercase mb-10 select-none">Built with Industry Standards</p>
            
            <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-10">
               
               {/* Twilio - Official Logo */}
               <div className="group flex items-center gap-3 text-xl font-extrabold text-slate-800 select-none">
                 <div className="w-12 h-12 rounded-2xl bg-[#F22F46]/10 flex items-center justify-center text-[#F22F46] group-hover:scale-105 transition-transform duration-300">
                   <SiTwilio className="w-6 h-6" />
                 </div>
                 Twilio
               </div>

               {/* Elementor - Official Logo */}
               <div className="group flex items-center gap-3 text-xl font-extrabold text-slate-800 select-none">
                 <div className="w-12 h-12 rounded-2xl bg-[#92003B]/10 flex items-center justify-center text-[#92003B] group-hover:scale-105 transition-transform duration-300">
                   <SiElementor className="w-6 h-6" />
                 </div>
                 Elementor
               </div>

               {/* WordPress - Official Logo */}
               <div className="group flex items-center gap-3 text-xl font-extrabold text-slate-800 select-none">
                 <div className="w-12 h-12 rounded-2xl bg-[#21759b]/10 flex items-center justify-center text-[#21759b] group-hover:scale-105 transition-transform duration-300">
                   <SiWordpress className="w-6 h-6" />
                 </div>
                 WordPress
               </div>

               {/* PHP 8+ - Official Logo */}
               <div className="group flex items-center gap-3 text-xl font-extrabold text-slate-800 select-none">
                 <div className="w-12 h-12 rounded-2xl bg-[#777BB4]/10 flex items-center justify-center text-[#777BB4] group-hover:scale-105 transition-transform duration-300">
                   <SiPhp className="w-8 h-8" />
                 </div>
                 PHP 8+
               </div>

            </div>
          </div>
        </div>
      </section>

      {/* Layer 2: Core Logic */}
      <section id="workflow" className="relative z-10 scroll-mt-24">
        <CoreLogicSection auth={authLogic} />
      </section>

      {/* Layer 3: Dynamic KYC Builder*/}
      <section id="builder" className="py-24 bg-white border-y border-slate-200 relative z-10 overflow-hidden scroll-mt-24">
        <KycBuilder auth={authLogic} />
      </section>

      {/* Layer 4: Admin Control */}
      <section id="integrations" className="relative z-10 scroll-mt-24">
        <AdminDashboard />
      </section>

      {/* Layer 4.5: API Settings */}
      <TwilioSettings />

      {/* FEATURE CHECKLIST */}
      <section id="features" className="scroll-mt-24 relative z-10">
        <FeatureChecklist />
      </section>


      {/* ==========================================
          FAQ SECTION
          ========================================== */}
      <section id="faq" className="py-24 bg-slate-50 border-t border-slate-200 relative z-10 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <HelpCircle className="mx-auto text-[#0071e3] mb-4 w-12 h-12 opacity-80" />
            <h2 className="text-4xl font-bold text-[#0071e3] mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600">Everything you need to know before going live.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* FAQ 1 */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-slate-900 font-bold mb-3 text-lg">Does this work with my current theme?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yes! As long as you have Elementor installed, our widgets seamlessly integrate with any WordPress theme without breaking your layout or styles.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-slate-900 font-bold mb-3 text-lg">Do I need a paid Twilio account?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                You can use a free Twilio trial for testing the sandbox. For live production and real SMS delivery, you will need to link your active Twilio API credentials.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-slate-900 font-bold mb-3 text-lg">Where are the uploaded ID documents stored?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Documents are securely uploaded directly to your native WordPress media library and privately linked to the user's meta data. We don't store your sensitive data on external servers.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-slate-900 font-bold mb-3 text-lg">Is coding knowledge required to set up the routing?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Absolutely not. The "Force KYC" logic and form builder are 100% visual. If you can click a toggle switch, you can build a bank-grade onboarding flow.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-slate-900 font-bold mb-3 text-lg">What happens if a user tries to bypass the KYC form?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                If "Force KYC" is enabled, the system acts as an impenetrable bouncer. Unverified users attempting to access any backend URL are instantly redirected back to the identity form.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-slate-900 font-bold mb-3 text-lg">Can I translate the plugin to my language?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yes. The plugin is completely translation-ready (.pot file included) and fully supports RTL (Right-to-Left) languages and layouts out of the box.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Layer 5: Developer Console & CTA */}
      <section id="pricing" className="py-32 relative z-10 bg-[#0B0E14] flex flex-col items-center scroll-mt-24">
        <TerminalConsole auth={authLogic} />
      </section>

      <Footer />

    </div>
  );
}