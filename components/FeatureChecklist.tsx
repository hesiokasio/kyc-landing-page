import React from "react";
import { Layout, Code2, ShieldCheck, Languages, AlignRight, Zap } from "lucide-react";

export function FeatureChecklist() {
  const features = [
    {
      title: "Elementor Native",
      desc: "Drag & drop widgets flawlessly",
      icon: <Layout className="w-6 h-6 text-[#0071e3]" />,
      iconBg: "bg-blue-50 text-[#0071e3]"
    },
    {
      title: "Zero Coding Required",
      desc: "Visual setup in just minutes",
      icon: <Code2 className="w-6 h-6 text-emerald-600" />,
      iconBg: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "GDPR Compliant",
      desc: "Respects user data privacy",
      icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
      iconBg: "bg-indigo-50 text-indigo-600"
    },
    {
      title: "Translation Ready",
      desc: ".pot file included out of the box",
      icon: <Languages className="w-6 h-6 text-amber-600" />,
      iconBg: "bg-amber-50 text-amber-600"
    },
    {
      title: "Full RTL Support",
      desc: "Perfect for Arabic & Hebrew",
      icon: <AlignRight className="w-6 h-6 text-rose-600" />,
      iconBg: "bg-rose-50 text-rose-600"
    },
    {
      title: "PHP 8+ & WP 6.x",
      desc: "Optimized for extreme speed",
      icon: <Zap className="w-6 h-6 text-teal-600" />,
      iconBg: "bg-teal-50 text-teal-600"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#0071e3] mb-4">Core Capabilities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 hover:-translate-y-1 cursor-default flex items-start gap-4"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${feature.iconBg}`}>
                {feature.icon}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-[16px] mb-1 group-hover:text-[#0071e3] transition-colors">{feature.title}</h3>
                <p className="text-sm text-slate-500">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}