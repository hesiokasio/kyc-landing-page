import { useState, useRef, useEffect } from "react";

export function useAuthDemo() {
  const [isForceKyc, setIsForceKyc] = useState(true);
  const [demoStep, setDemoStep] = useState<'phone' | 'otp' | 'kyc'>('phone');
  const [isSimulating, setIsSimulating] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [kycFields, setKycFields] = useState({
    phone: true, dob_gender: true, nationality: true, address: false, document: true,
  });
  const fileInputRef = useRef<HTMLInputElement>(null);


  const [terminalInput, setTerminalInput] = useState("");
  const [showPromo, setShowPromo] = useState(false);
  const [terminalHistory, setTerminalHistory] = useState([
    "> Initializing local Twilio simulator... OK",
    "> Generating secure token... OK",
    "> DEVELOPER MODE: Your code is 304952",
    "> Type 'help' to see available commands."
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);


  const toggleKycField = (field: keyof typeof kycFields) => {
    setKycFields(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSendOtp = () => {
    if(!phoneNumber) setPhoneNumber("(555) 019-8372"); 
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setDemoStep('otp');
      setTimeout(() => otpRefs.current[0]?.focus(), 50);
    }, 500); 
  };

  const handleVerifyOtp = () => {
    setIsSimulating(true);
    setTimeout(() => { setIsSimulating(false); setDemoStep('kyc'); }, 600); 
  };

  const handleResetDemo = () => {
    setDemoStep('phone'); setPhoneNumber(""); setOtpValues(["", "", "", "", "", ""]);
  };

  const handleKycSubmit = () => {
    setIsSimulating(true);
    setTimeout(() => { setIsSimulating(false); handleResetDemo(); }, 800); 
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; 
    const newOtp = [...otpValues];
    newOtp[index] = value.substring(value.length - 1); 
    setOtpValues(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) otpRefs.current[index - 1]?.focus();
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).replace(/\D/g, ''); 
    if (pastedData) {
      const newOtp = [...otpValues];
      for (let i = 0; i < pastedData.length; i++) newOtp[i] = pastedData[i];
      setOtpValues(newOtp);
      const focusIndex = Math.min(pastedData.length, 5);
      otpRefs.current[focusIndex]?.focus();
    }
  };


  const handleTerminalSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = terminalInput.trim().toLowerCase();
      const newHistory = [...terminalHistory, `$ ${cmd}`];
      
      if (cmd === 'help') {
        newHistory.push("  Available commands:");
        newHistory.push("  - status : Check plugin gateway status");
        newHistory.push("  - clear  : Clear console");
      } else if (cmd === 'status') {
        newHistory.push("  [OK] Twilio Gateway connected.");
        newHistory.push("  [OK] KYC database synced.");
      } else if (cmd === 'clear') {
        setTerminalHistory([]);
        setTerminalInput("");
        return;
      } else if (cmd !== '') {
        newHistory.push(`  Command not found: ${cmd}`);
      }
      
      setTerminalHistory(newHistory);
      setTerminalInput("");
    }
  };

  useEffect(() => {
    if (terminalHistory.length > 4) {
      terminalEndRef.current?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'nearest' 
      });
    }
  }, [terminalHistory]);
  const activeFieldsCount = Object.values(kycFields).filter(Boolean).length;
  const trustScore = (activeFieldsCount / 5) * 100;
  
  let trustLabel = "Basic (High Risk)"; let barColor = "bg-red-500 shadow-red-500/50"; let labelColor = "text-red-600";
  if (trustScore > 40 && trustScore < 100) { trustLabel = "Standard (Moderate)"; barColor = "bg-amber-500 shadow-amber-500/50"; labelColor = "text-amber-600"; } 
  else if (trustScore === 100) { trustLabel = "Bank-Grade 🏦"; barColor = "bg-emerald-500 shadow-emerald-500/50"; labelColor = "text-emerald-600"; }

  return {
    isForceKyc, setIsForceKyc, demoStep, setDemoStep, isSimulating, setIsSimulating,
    phoneNumber, setPhoneNumber, otpValues, otpRefs, kycFields, fileInputRef,
    terminalInput, setTerminalInput, showPromo, setShowPromo, terminalHistory, terminalEndRef,
    trustScore, trustLabel, barColor, labelColor, toggleKycField, handleSendOtp, 
    handleVerifyOtp, handleResetDemo, handleKycSubmit, handleOtpChange, handleOtpKeyDown, handleOtpPaste, handleTerminalSubmit
  };
}