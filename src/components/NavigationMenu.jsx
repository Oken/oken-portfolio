import React, { useState } from "react";
import { Icons } from "./Icons";

export default function NavigationMenu() {
  const [focusMode, setFocusMode] = useState("hybrid");
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [activeResume, setActiveResume] = useState("software");
  const [pdfZoom, setPdfZoom] = useState(100);
  const [pdfSearchQuery, setPdfSearchQuery] = useState("");
  const [pdfReaderOpen, setPdfReaderOpen] = useState(false);
  const [selectedSkillTag, setSelectedSkillTag] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formState, setFormState] = useState("idle");
  const [formProgressMsg, setFormProgressMsg] = useState("");
  const [formErrorMessage, setFormErrorMessage] = useState("");
  const [aiAnalysis, setAiAnalysis] = useState("");

  // Projects simulator states
  const [projectMediaMode, setProjectMediaMode] = useState({
    mbims: "live",
    fecamds: "live",
    triage: "live",
    summariser: "live",
  });
  const [mbimsActiveTenant, setMbimsActiveTenant] = useState("Tenant A");
  const [mbimsSales, setMbimsSales] = useState([450, 620, 580, 890, 720]);
  const [fecamdsSelectedSeat, setFecamdsSelectedSeat] = useState(null);
  const [triageVitals, setTriageVitals] = useState({
    hr: 88,
    bp: 128,
    temp: 37.2,
  });
  const [calculatedTriageCategory, setCalculatedTriageCategory] = useState({
    code: "YELLOW",
    label: "Urgent",
  });
  const [nlpParsing, setNlpParsing] = useState(false);
  const [nlpResult, setNlpResult] = useState(null);
  const [configurator, setConfigurator] = useState({
    objective: "Hiring Senior Full-Stack Engineer",
    stack: "React.js / Next.js Stack",
    standard: "HIPAA & GCP Security Core",
  });

  const runNlpSimulation = () => {
    setNlpParsing(true);
    setTimeout(() => {
      setNlpResult({
        icd10: "I10 (Essential Hypertension), E11 (Type 2 Diabetes)",
        drugs: "Metformin 500mg BD, Lisinopril 10mg OD",
        vitals: "BP: 138/84, HR: 76 bpm, SpO2: 98%",
        recommendation:
          "Review fasting glucose in 2 weeks. Monitor morning BP parameters regularly.",
      });
      setNlpParsing(false);
    }, 1500);
  };

  const applyConfiguratorToForm = () => {
    const customizedSubject = `Configurator Selection: ${configurator.objective}`;
    const customizedMessage = `Hi Dr. Chinonso,\n\nI review your clinical software portfolio and set target parameters:\n- Goal: ${configurator.objective}\n- Stack: ${configurator.stack}\n- Security: ${configurator.standard}\n\nLet's discuss.`;
    setFormData({
      name: "",
      email: "",
      subject: customizedSubject,
      message: customizedMessage,
    });
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };

  const resetFormToStatusQuo = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setFormState("idle");
    setFormProgressMsg("");
    setFormErrorMessage("");
    setAiAnalysis("");
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    setFormState("sending");
    setFormProgressMsg("Transmitting parameters securely...");
    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: "service_clivoken",
            template_id: "template_clivoken",
            user_id: "62680df5-f485-455b-bca2-8db4b42b1029",
            template_params: {
              from_name: formData.name,
              from_email: formData.email,
              subject: formData.subject,
              message: formData.message,
              to_email: "okenchinonsolivinus2@gmail.com",
            },
          }),
        },
      );
      if (response.ok) {
        setFormState("success");
        setAiAnalysis("Inquiry processed smoothly. Dr. Oken will contact you.");
        fireConfetti();
      } else {
        setFormState("error");
        setFormErrorMessage("SMTP endpoint authentication error.");
      }
    } catch (err) {
      setFormState("error");
      setFormErrorMessage(err.message);
    }
  };

  const highlightPDFText = (text) => {
    if (!pdfSearchQuery) return text;
    const parts = text.split(new RegExp(`(${pdfSearchQuery})`, "gi"));
    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === pdfSearchQuery.toLowerCase() ? (
            <mark key={i} className="bg-yellow-300 text-black rounded px-0.5">
              {part}
            </mark>
          ) : (
            part
          ),
        )}
      </span>
    );
  };

  return (
    <div className="relative bg-[#070a13] text-slate-100 pb-12 overflow-x-hidden font-sans">
      {/* HEADER NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#070a13]/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg border border-slate-800 bg-slate-900">
                {"C.O"}
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full animate-pulse" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-100 text-sm tracking-wide">
                  {"Dr. Chinonso Oken"}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">
                  {"Clinical Software Architect"}
                </p>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {["About", "Clinical", "Engineering", "Skills", "Contact"].map(
                (sect) => (
                  <a
                    key={sect}
                    href={`#${sect.toLowerCase()}`}
                    className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-100 transition-colors"
                  >
                    {sect}
                  </a>
                ),
              )}
            </div>

            {/* Global Focus Controller Switch */}
            <div className="hidden lg:flex items-center bg-slate-950/80 border border-slate-800 p-1 rounded-full">
              <button
                onClick={() => setFocusMode("clinical")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all ${
                  focusMode === "clinical"
                    ? "bg-emerald-500 text-slate-950 font-bold shadow"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icons.Stethoscope className="w-3.5 h-3.5" /> {"Clinical Focus"}
              </button>
              <button
                onClick={() => setFocusMode("hybrid")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all ${
                  focusMode === "hybrid"
                    ? "bg-gradient-to-r from-emerald-500 to-indigo-500 text-slate-950 font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icons.Brain className="w-3.5 h-3.5" /> {"Hybrid"}
              </button>
              <button
                onClick={() => setFocusMode("engineering")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all ${
                  focusMode === "engineering"
                    ? "bg-indigo-500 text-white font-bold shadow"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icons.Code className="w-3.5 h-3.5" /> {"SWE Focus"}
              </button>
            </div>

            {/* Action CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={() => setResumeModalOpen(true)}
                className="px-4 py-2 text-xs font-bold border border-slate-800 rounded-lg text-slate-300 hover:bg-slate-900 transition-all flex items-center gap-1.5"
              >
                <Icons.FileText className="w-4 h-4" /> {"Resumes"}
              </button>
              <a
                href="#contact"
                className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow"
              >
                {"Let's Triage"}
              </a>
            </div>

            {/* Hamburger Mobile Menu */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg border border-slate-800 text-slate-400"
              >
                <Icons.Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
