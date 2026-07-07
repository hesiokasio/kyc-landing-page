import React from "react";
import { Terminal, ShieldCheck } from "lucide-react";

export function TerminalConsole({ auth }: { auth: any }) {
  const { terminalHistory, terminalInput, setTerminalInput, handleTerminalSubmit, terminalEndRef } = auth;

  return (
    <div className="text-center px-6 mt-12 w-full">
      <h2 className="text-4xl font-bold text-[#0071e3] mb-6">Zero-Cost Development.</h2>
      <p className="text-slate-400 mb-10 max-w-2xl mx-auto">
        Testing your flows shouldn't drain your Twilio credits. Turn on Developer Mode and the system simulates the entire SMS gateway locally. The OTP code is displayed right on your screen.
      </p>
      
      <div className="max-w-xl mx-auto bg-[#131823] border border-slate-800 rounded-2xl p-6 text-left shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-[#0071e3]"></div>
        <div className="flex items-center gap-2 mb-4 text-slate-500 border-b border-slate-800 pb-4">
          <Terminal size={16} /> <span className="text-xs font-mono">Interactive System Console</span>
        </div>
        
        <div className="font-mono text-sm space-y-2 h-48 overflow-y-auto custom-scrollbar cursor-text">
          {terminalHistory.map((line: string, idx: number) => (
            <div key={idx} className={`${line.startsWith('>') ? 'text-slate-500' : line.includes('ACCESS GRANTED') ? 'text-[#0071e3] font-bold' : 'text-slate-300'}`}>
              {line}
            </div>
          ))}
          <div className="flex items-center gap-2 text-[#0071e3]">
            <span>$</span>
            <input 
              id="terminal-input"
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              onKeyDown={handleTerminalSubmit}
              className="bg-transparent outline-none flex-1 font-mono text-[#0071e3] caret-[#0071e3]"
              autoComplete="off"
              spellCheck="false"
            />
          </div>
          <div ref={terminalEndRef} />
        </div>
      </div>

      <div className="mt-24">
        <a 
          href="https://codecanyon.net/user/your_username/portfolio" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block bg-[#0071e3] hover:bg-[#005bb5] text-white px-12 py-5 rounded-xl font-bold text-lg transition-all duration-300 shadow-[0_0_40px_rgba(0,113,227,0.3)] cursor-pointer"
        >
          Secure Your Platform Now - $29
        </a>
        <p className="text-slate-500 text-sm mt-6 flex items-center justify-center gap-2">
          <ShieldCheck size={16} /> 6 Months Premium Support Included
        </p>
      </div>
    </div>
  );
}