"use client";

import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

// Custom, robust SVG representations of Icons for self-contained, high-performance compilation
const Icons = {
  Doctor: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.8 16.2A12 12 0 0 1 8.1 12h7.8a12 12 0 0 1 3.3 4.2" />
      <circle cx="12" cy="7" r="4" />
      <path d="M12 15v6M9 18h6" />
    </svg>
  ),
  Code: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Stethoscope: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.5 16.5c-1.5 1.26-2.5 3.19-2.5 5.5h20c0-2.31-1-4.24-2.5-5.5" />
      <path d="M12 2v10" />
      <path d="M16 8H8" />
      <path d="M12 12a4 4 0 0 0 4-4H8a4 4 0 0 0 4 4z" />
      <circle cx="12" cy="12" r="1" />
    </svg>
  ),
  Database: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
    </svg>
  ),
  Brain: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M12 6v12M8 10h8M9 14h6" />
    </svg>
  ),
  Briefcase: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  GraduationCap: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M6 12.5v5a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-5" />
    </svg>
  ),
  Mail: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  Terminal: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  ),
  Download: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  ),
  FileText: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8M16 13H8M16 17H8" />
    </svg>
  ),
  Search: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  ),
  ZoomIn: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
      <line x1="11" x2="11" y1="8" y2="14" />
      <line x1="8" x2="14" y1="11" y2="11" />
    </svg>
  ),
  ZoomOut: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
      <line x1="8" x2="14" y1="11" y2="11" />
    </svg>
  ),
  ArrowRight: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  ),
  Check: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  X: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ),
  Activity: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  ExternalLink: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" x2="21" y1="14" y2="3" />
    </svg>
  ),
  Menu: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  ),
  Sparkles: (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5.5Z" />
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" />
    </svg>
  )
};

// Global Confetti Trigger defined at module level for complete safety
const fireConfetti = () => {
  try {
    if (typeof window !== 'undefined' && window.confetti) {
      window.confetti({
        particleCount: 160,
        spread: 90,
        origin: { y: 0.65 }
      });
    } else if (typeof document !== 'undefined') {
      const el = document.createElement('div');
      el.className = 'fixed inset-0 pointer-events-none z-50 flex items-center justify-center';
      el.innerHTML = '<div class="text-4xl sm:text-6xl animate-pulse font-black text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">⚡ DISPATCHED SECURELY ⚡</div>';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1500);
    }
  } catch (err) {
    console.log("Confetti trigger fallback");
  }
};

// Global Data Constants for Compilation Safety
const clinicalRotations = [
  {
    period: "2019 – 2026",
    title: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
    institution: "Obafemi Awolowo University (OAU), Ile-Ife",
    description: "Comprehensive medical degree focused on clinical therapeutics, surgical assisting, emergency procedures, pediatrics, and healthcare systems planning.",
    icon: "GraduationCap"
  },
  {
    period: "2022 – 2026",
    title: "Clinical Trainee / Intern",
    institution: "Obafemi Awolowo University Teaching Hospitals Complex (OAUTHC)",
    description: "Direct patient triage, clinical examinations, surgical theater assisting, and optimization of ward documentation workflows to reduce data retrieval errors.",
    icon: "Activity"
  },
  {
    period: "2024 – 2026",
    title: "The General Secretary (IFUMSA)",
    institution: "Obafemi Awolowo University Medical Students' Association",
    description: "Managed stakeholder strategy with the Provost and Dean. Planned large-scale medical seminars and navigated complex student policy structures.",
    icon: "Briefcase"
  },
  {
    period: "2025 – 2026",
    title: "Clinical Research Assistant & Methodologist",
    institution: "Academic Clinical Trials & Reviews",
    description: "Designed rigorous research protocols, systematic reviews, and clinical audit metrics following GCP ethical compliance.",
    icon: "Brain"
  }
];

const skillMatrix = {
  clinical: [
    { name: "Emergency Patient Triage & Diagnostics", level: 95 },
    { name: "Clinical Research & GCP Methodology", level: 90 },
    { name: "Medical Documentation & HIPAA Security", level: 95 },
    { name: "Pharmacology & Treatment Management", level: 88 },
    { name: "Healthcare Informatics Integration", level: 92 }
  ],
  engineering: [
    { name: "React.js / Next.js / Vue.js Frameworks", level: 94 },
    { name: "Node.js / Express.js / Django (Python)", level: 90 },
    { name: "Database Design (MySQL, PostgreSQL)", level: 88 },
    { name: "RESTful API Security & Microservices", level: 92 },
    { name: "Docker & Kubernetes Orchestration", level: 85 },
    { name: "CI/CD & Cloud Infrastructures (AWS, GCP)", level: 82 }
  ]
};

// Reusable custom Scroll-Reveal component with a bulletproof timeout fallback
function ScrollReveal({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const fallback = setTimeout(() => {
      setIsVisible(true);
    }, 150);

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return () => clearTimeout(fallback);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          clearTimeout(fallback);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-[0.99]'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// INLINED SUB-COMPONENTS TO GUARANTEE ZERO COMPILATION CONSTRAINTS IN SANDBOX PREVIEWS

function Hero({ focusMode, setResumeModalOpen }) {
  const [imageLoadError, setImageLoadError] = useState(false);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 z-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
              {"Bridging Medicine, Clinical Research & Advanced Architectures"}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
            {"Dr. Chinonso Oken"} <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-indigo-400 to-purple-400 font-black">
              {"Clinical Systems Architect"}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
            {"Obafemi Awolowo University trained physician (MBBS Ife) and senior full-stack engineer with 6+ years of experience designing secure, compliant systems, clinical data models, and database systems."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md pt-2">
            <button
              onClick={() => setResumeModalOpen(true)}
              className="px-6 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-emerald-500 to-indigo-500 text-slate-950 hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Icons.FileText className="w-4 h-4 text-slate-950" />
              {"View Specialized Resumes"}
            </button>
            <a
              href="#engineering"
              className="px-6 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 text-center transition-all flex items-center justify-center gap-1.5"
            >
              {"Interact With Projects"}
              <Icons.ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-[360px] aspect-[4/5] rounded-3xl p-3 border border-slate-800 bg-slate-900/40 shadow-2xl overflow-hidden group/frame">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-mono font-bold text-slate-300 tracking-widest z-30 border border-slate-800">
              {"PHYSICIAN PROFILE"}
            </div>

            <div className="w-full h-full bg-[#030611] rounded-2xl overflow-hidden flex flex-col justify-between relative">
              
              <div className="absolute inset-0 z-0">
                {!imageLoadError ? (
                  <img
                    src="/Dr OKEN CHINONSO 2.jpg"
                    alt="Dr. Chinonso Oken, MBBS"
                    onError={() => setImageLoadError(true)}
                    className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[1.01] transition-transform duration-700 group-hover/frame:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-3">
                    <Icons.Doctor className="w-12 h-12 text-slate-700" />
                    <p className="text-xs text-slate-500 font-mono">{"Portrait Asset: Dr OKEN CHINONSO 2.jpg"}</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030611] via-transparent to-[#030611]/20 z-10" />
              </div>

              <div className="absolute bottom-16 left-0 right-0 h-10 opacity-60 z-20 pointer-events-none">
                <svg viewBox="0 0 100 30" className="w-full h-full">
                  <path
                    d="M 0,15 L 20,15 L 25,5 L 28,25 L 32,15 L 50,15 L 55,2 L 60,28 L 65,15 L 100,15"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="1.2"
                    className="animate-[dash_3s_linear_infinite]"
                    strokeDasharray="100"
                    strokeDashoffset="100"
                  />
                </svg>
              </div>

              <div className="p-4 bg-slate-950/80 backdrop-blur-md border-t border-slate-900 z-20 mt-auto w-full space-y-1">
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                  <span>{"DR. C. L. OKEN"}</span>
                  <span className="text-emerald-400 font-bold uppercase tracking-wider">{"Active Triage"}</span>
                </div>
                <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[95%] rounded-full" />
                </div>
                <div className="flex justify-between items-center text-[9px] text-slate-500">
                  <span>{"OAU MBBS (Ife) Clinical Graduate"}</span>
                  <span>{"100% HIPAA compliant"}</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function ClinicalTimeline({ clinicalRotations }) {
  return (
    <section id="clinical" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <ScrollReveal>
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-widest block">{"MEDICAL PROGRESS"}</span>
          <h2 className="text-3xl font-extrabold text-white">{"Clinical Milestones & Rotations"}</h2>
          <div className="h-1 w-16 bg-emerald-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2" />
        
        <div className="space-y-12">
          {clinicalRotations.map((rotation, idx) => (
            <ScrollReveal key={idx} delay={idx * 150}>
              <div className="relative flex flex-col md:flex-row items-stretch">
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-[#070a13] border border-emerald-500 flex items-center justify-center text-emerald-400 -translate-x-1/2 z-20 shadow">
                  {rotation.icon === "GraduationCap" && <Icons.GraduationCap className="w-5 h-5" />}
                  {rotation.icon === "Activity" && <Icons.Activity className="w-5 h-5" />}
                  {rotation.icon === "Briefcase" && <Icons.Briefcase className="w-5 h-5" />}
                  {rotation.icon === "Brain" && <Icons.Brain className="w-5 h-5" />}
                </div>
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:order-last'}`}>
                  <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-900 hover:border-slate-800/80 transition-all shadow">
                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-black bg-emerald-950/40 px-2 py-0.5 rounded-full">
                      {rotation.period}
                    </span>
                    <h4 className="text-base font-bold text-white mt-3">{rotation.title}</h4>
                    <p className="text-xs text-slate-500 italic font-medium">{rotation.institution}</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{rotation.description}</p>
                  </div>
                </div>
                <div className="hidden md:block w-1/2" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EngineeringProjects({
  projectMediaMode,
  setProjectMediaMode,
  mbimsActiveTenant,
  setMbimsActiveTenant,
  mbimsSales,
  setMbimsSales,
  fecamdsSelectedSeat,
  setFecamdsSelectedSeat,
  triageVitals,
  setTriageVitals,
  calculatedTriageCategory,
  nlpResult,
  runNlpSimulation,
  nlpParsing,
  setNlpResult,
  setSelectedSkillTag
}) {
  return (
    <section id="engineering" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <ScrollReveal>
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-widest block">{"TECHNICAL DECK"}</span>
          <h2 className="text-3xl font-extrabold text-white">{"Featured Full-Stack & Interactive Simulations"}</h2>
          <div className="h-1 w-16 bg-indigo-500 mx-auto rounded-full" />
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            {"Choose between the \"Live Simulator\" and \"Autoplay Video\" toggles on each project card below to test the code's responsive logic in real-time."}
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* PROJECT 1: MBIMS MULTITENANT POS */}
        <ScrollReveal>
          <div className="rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-all shadow-xl group">
            
            <div className="aspect-video relative overflow-hidden bg-slate-950 border-b border-slate-900">
              {projectMediaMode.mbims === 'live' ? (
                /* Live POS Dashboard Simulator */
                <div className="absolute inset-0 bg-[#040814] p-4 flex flex-col justify-between font-mono text-[10px] text-slate-300">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                    <span className="text-indigo-400 font-bold">{"MBIMS CLOUD (v4.2)"}</span>
                    <div className="flex gap-1">
                      {['Tenant A', 'Tenant B', 'Tenant C'].map(tenant => (
                        <button
                          key={tenant}
                          onClick={() => {
                            setMbimsActiveTenant(tenant);
                            setMbimsSales(prev => prev.map(s => s + (Math.random() > 0.5 ? 100 : -100)));
                          }}
                          className={`px-1.5 py-0.5 rounded text-[8px] ${mbimsActiveTenant === tenant ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-500'}`}
                        >
                          {tenant}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5 my-auto">
                    <div className="flex justify-between text-[8px] text-slate-500">
                      <span>{"Real-Time Sales Track (Multi-tenant Instance)"}</span>
                      <span className="text-emerald-400 font-bold">{"Active"}</span>
                    </div>
                    {/* Dynamic SVG chart bar representing real sales values */}
                    <div className="h-20 flex items-end gap-3 pt-2 px-4 border-b border-l border-slate-800">
                      {mbimsSales.map((val, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-indigo-500/80 rounded-t" style={{ height: `${(val / 1200) * 100}%` }} />
                          <span className="text-[7px] text-slate-500">${val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between text-[8px] text-slate-600 pt-1 border-t border-slate-900">
                    <span>{"Server Latency: "}<strong className="text-emerald-400">{"14ms"}</strong></span>
                    <span>{"Total Volume: "}<strong className="text-indigo-400">{"$24,940"}</strong></span>
                  </div>
                </div>
              ) : (
                /* Autoplay Video Mode */
                <video
                  className="w-full h-full object-cover"
                  src="https://assets.mixkit.co/videos/preview/mixkit-server-room-with-blue-and-red-lights-42232-large.mp4"
                  autoPlay loop muted playsInline
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
              
              {/* Media Toggle Controllers */}
              <div className="absolute bottom-3 right-3 z-20 flex gap-1 bg-slate-950/90 p-0.5 rounded border border-slate-800">
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, mbims: 'live' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.mbims === 'live' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Live UI"}
                </button>
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, mbims: 'video' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.mbims === 'video' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Video"}
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white">{"Multitenant Point-of-Sale System (MBIMS)"}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {"A secure multi-tenant POS application optimized for database efficiency, high security, and concurrent inventory/sales auditing pipelines."}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {["React.js", "Node.js", "Express.js", "MySQL", "Git Workflow", "Docker"].map((t, i) => (
                    <button
                      key={i}
                      onClick={() => { setSelectedSkillTag(t); document.getElementById('skills').scrollIntoView({ behavior: 'smooth' }); }}
                      className="text-[9px] font-mono px-2 py-0.5 rounded font-bold border bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                  <Icons.Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[10px] font-bold text-slate-200">{"Boosted client transaction speeds by 35%"}</span>
                </div>

                <div className="flex items-center gap-4 text-xs border-t border-slate-900 pt-4">
                  <a href="https://github.com/Oken/mbims-fe" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-slate-100 font-semibold">
                    <Icons.Code className="w-4 h-4" /> {"View Codebase"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* PROJECT 2: DINNER TICKETING PLATFORM */}
        <ScrollReveal>
          <div className="rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-all shadow-xl group">
            
            <div className="aspect-video relative overflow-hidden bg-slate-950 border-b border-slate-900">
              {projectMediaMode.fecamds === 'live' ? (
                /* Ticket seat selector simulator */
                <div className="absolute inset-0 bg-[#040814] p-4 flex flex-col justify-between font-mono text-[10px] text-slate-300">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
                    <span className="text-emerald-400 font-bold">{"FECAMDS TICKETING PORTAL"}</span>
                    <span className="text-[8px] text-slate-500">{"Interactive Seat Registry"}</span>
                  </div>
                  <div className="grid grid-cols-6 gap-2 my-auto px-4 max-w-sm mx-auto">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((seatNum) => (
                      <button
                        key={seatNum}
                        onClick={() => {
                          setFecamdsSelectedSeat(seatNum);
                          fireConfetti();
                        }}
                        className={`w-6 h-6 rounded flex items-center justify-center text-[9px] font-bold border transition-all ${
                          fecamdsSelectedSeat === seatNum
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 animate-pulse'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        S{seatNum}
                      </button>
                    ))}
                  </div>
                  {fecamdsSelectedSeat ? (
                    <div className="p-2 bg-emerald-950/20 border border-emerald-500/30 rounded flex items-center justify-between text-[8px]">
                      <div>
                        <p className="font-bold text-white">{"Ticket S"}{fecamdsSelectedSeat}{" Generated"}</p>
                        <p className="text-[7px] text-slate-500">{"ID: OAU-FECAMDS-2026-940A"}</p>
                      </div>
                      {/* Inline QR representation */}
                      <div className="w-8 h-8 bg-white p-0.5 rounded">
                        <svg viewBox="0 0 10 10" className="w-full h-full fill-slate-950">
                          <path d="M0 0h3v3H0zm7 0h3v3H7zm0 7h3v3H7zM3 3h4v4H3z" />
                        </svg>
                      </div>
                    </div>
                  ) : (
                    <p className="text-center text-[8px] text-slate-500 italic">{"Click on any seat code to generate your verified digital ticket."}</p>
                  )}
                </div>
              ) : (
                <video
                  className="w-full h-full object-cover"
                  src="https://assets.mixkit.co/videos/preview/mixkit-glowing-digital-network-lines-background-42790-large.mp4"
                  autoPlay loop muted playsInline
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
              
              {/* Media Toggle Controllers */}
              <div className="absolute bottom-3 right-3 z-20 flex gap-1 bg-slate-950/90 p-0.5 rounded border border-slate-800">
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, fecamds: 'live' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.fecamds === 'live' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Live UI"}
                </button>
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, fecamds: 'video' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.fecamds === 'video' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Video"}
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white">{"Online Dinner Ticketing Platform"}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {"A secure ticketing reservation portal built for university student associations, delivering cost-efficient seat allocations and instant QR validation."}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {["React.js", "Firebase Auth", "Tailwind CSS", "Firestore", "RESTful API"].map((t, i) => (
                    <button
                      key={i}
                      onClick={() => { setSelectedSkillTag(t); document.getElementById('skills').scrollIntoView({ behavior: 'smooth' }); }}
                      className="text-[9px] font-mono px-2 py-0.5 rounded font-bold border bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                  <Icons.Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[10px] font-bold text-slate-200">{"Reduced planning expenditures by 50%"}</span>
                </div>

                <div className="flex items-center gap-4 text-xs border-t border-slate-900 pt-4">
                  <a href="https://github.com/Oken" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-slate-100 font-semibold">
                    <Icons.Code className="w-4 h-4" /> {"View Codebase"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* PROJECT 3: CLINICAL PATIENT Triage SYSTEM */}
        <ScrollReveal>
          <div className="rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-all shadow-xl group">
            
            <div className="aspect-video relative overflow-hidden bg-slate-950 border-b border-slate-900">
              {projectMediaMode.triage === 'live' ? (
                /* Emergency Vitals Risk Simulator */
                <div className="absolute inset-0 bg-[#040814] p-4 flex flex-col justify-between font-mono text-[10px] text-slate-300">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-1">
                    <span className="text-emerald-400 font-bold">{"EMERGENCY ROOM TRIAGE SIM"}</span>
                    <span className="text-[8px] text-slate-500">{"Live Vitals Input"}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 my-auto">
                    <div className="space-y-1">
                      <label className="text-[7px] text-slate-500 uppercase">{"Heart Rate"}</label>
                      <input
                        type="range" min="40" max="150" value={triageVitals.hr}
                        onChange={(e) => setTriageVitals(prev => ({ ...prev, hr: parseInt(e.target.value) }))}
                        className="w-full accent-emerald-500"
                      />
                      <span className="text-[8px] font-bold text-slate-200 block text-center">{triageVitals.hr} {"BPM"}</span>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[7px] text-slate-500 uppercase">{"Systolic BP"}</label>
                      <input
                        type="range" min="70" max="180" value={triageVitals.bp}
                        onChange={(e) => setTriageVitals(prev => ({ ...prev, bp: parseInt(e.target.value) }))}
                        className="w-full accent-emerald-500"
                      />
                      <span className="text-[8px] font-bold text-slate-200 block text-center">{triageVitals.bp} {"mmHg"}</span>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[7px] text-slate-500 uppercase">{"Temp (°C)"}</label>
                      <input
                        type="range" min="35" max="41" step="0.1" value={triageVitals.temp}
                        onChange={(e) => setTriageVitals(prev => ({ ...prev, temp: parseFloat(e.target.value) }))}
                        className="w-full accent-emerald-500"
                      />
                      <span className="text-[8px] font-bold text-slate-200 block text-center">{triageVitals.temp} {"°C"}</span>
                    </div>
                  </div>
                  <div className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                    <span className="text-[8px] text-slate-400 font-bold">{"DIAGNOSTIC TARGET SEVERITY"}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest ${
                      calculatedTriageCategory.code === 'RED' ? 'bg-red-500 text-white animate-pulse' :
                      calculatedTriageCategory.code === 'ORANGE' ? 'bg-orange-500 text-slate-950' :
                      calculatedTriageCategory.code === 'BLUE' ? 'bg-blue-500 text-white' :
                      'bg-emerald-500 text-slate-950'
                    }`}>
                      {calculatedTriageCategory.code}
                    </span>
                  </div>
                </div>
              ) : (
                <video
                  className="w-full h-full object-cover"
                  src="https://assets.mixkit.co/videos/preview/mixkit-animation-of-a-futuristic-holographic-brain-41584-large.mp4"
                  autoPlay loop muted playsInline
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
              
              {/* Media Toggle Controllers */}
              <div className="absolute bottom-3 right-3 z-20 flex gap-1 bg-slate-950/90 p-0.5 rounded border border-slate-800">
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, triage: 'live' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.triage === 'live' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Live UI"}
                </button>
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, triage: 'video' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.triage === 'video' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Video"}
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white">{"Clinical Patient Triage System"}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {"A medical web terminal designed to prioritize emergency cases dynamically under senior physician guidelines, improving compliance and patient flow."}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {["Node.js", "React.js", "PostgreSQL", "Tailwind CSS", "API Security"].map((t, i) => (
                    <button
                      key={i}
                      onClick={() => { setSelectedSkillTag(t); document.getElementById('skills').scrollIntoView({ behavior: 'smooth' }); }}
                      className="text-[9px] font-mono px-2 py-0.5 rounded font-bold border bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-lg bg-[#10b981]/10 border border-[#10b981]/20 flex items-center gap-2">
                  <Icons.Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[10px] font-bold text-slate-200">{"Significantly reduced charting wait times"}</span>
                </div>

                <div className="flex items-center gap-4 text-xs border-t border-slate-900 pt-4">
                  <a href="https://github.com/Oken" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-slate-100 font-semibold">
                    <Icons.Code className="w-4 h-4" /> {"View Codebase"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* PROJECT 4: CLINICAL NOTE NLP SUMMARISER */}
        <ScrollReveal>
          <div className="rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-all shadow-xl group">
            
            <div className="aspect-video relative overflow-hidden bg-slate-950 border-b border-slate-900">
              {projectMediaMode.summariser === 'live' ? (
                /* Clinical Text Summarizer NLP Simulator */
                <div className="absolute inset-0 bg-[#040814] p-4 flex flex-col justify-between font-mono text-[10px] text-slate-300">
                  <div className="flex justify-between items-center border-b border-slate-850 pb-1">
                    <span className="text-purple-400 font-bold">{"NLP PIPELINE ANALYSER"}</span>
                    <span className="text-[8px] text-slate-500">{"FastAPI ML endpoint"}</span>
                  </div>
                  {nlpResult ? (
                    <div className="space-y-1 my-auto p-2 bg-purple-950/20 border border-purple-500/30 rounded text-[8px] max-h-[110px] overflow-y-auto">
                      <p><strong className="text-purple-400">{"ICD-10 Matches:"}</strong> {nlpResult.icd10}</p>
                      <p><strong className="text-purple-400">{"Medications Parsed:"}</strong> {nlpResult.drugs}</p>
                      <p><strong className="text-purple-400">{"Vitals Logged:"}</strong> {nlpResult.vitals}</p>
                      <p><strong className="text-purple-400">{"Follow-up:"}</strong> {nlpResult.recommendation}</p>
                    </div>
                  ) : (
                    <div className="my-auto text-center space-y-2">
                      <div className="text-[8px] bg-slate-900 p-2 rounded text-slate-500 leading-normal border border-slate-800 max-w-[280px] mx-auto">
                        &quot;Pt presents with elevated arterial pressure and elevated blood glucose. Rx Lisinopril 10mg daily and Metformin twice a day...&quot;
                      </div>
                      <button
                        onClick={runNlpSimulation}
                        disabled={nlpParsing}
                        className="px-3 py-1 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 text-white font-bold rounded text-[8px] transition-all"
                      >
                        {nlpParsing ? 'Extracting Medical Weights...' : 'Execute NLP Parser'}
                      </button>
                    </div>
                  )}
                  <div className="flex justify-between text-[7px] text-slate-600">
                    <span>{"Inference: "}<strong className="text-emerald-400">{"0.08s"}</strong></span>
                    <button onClick={() => setNlpResult(null)} className="text-slate-500 underline">{"Reset Source"}</button>
                  </div>
                </div>
              ) : (
                <video
                  className="w-full h-full object-cover"
                  src="https://assets.mixkit.co/videos/preview/mixkit-science-formulas-on-a-blackboard-background-40097-large.mp4"
                  autoPlay loop muted playsInline
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
              
              {/* Media Toggle Controllers */}
              <div className="absolute bottom-3 right-3 z-20 flex gap-1 bg-slate-950/90 p-0.5 rounded border border-slate-800">
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, summariser: 'live' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.summariser === 'live' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Live UI"}
                </button>
                <button
                  onClick={() => setProjectMediaMode(prev => ({ ...prev, summariser: 'video' }))}
                  className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.summariser === 'video' ? 'bg-indigo-600 text-white' : 'text-slate-500'}`}
                >
                  {"Video"}
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white">{"Clinical Note NLP Summariser"}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {"An intelligence pipeline processing unstructured clinical records to extract structured pharmaceutical and ICD-10 data fields seamlessly."}
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {["Python", "FastAPI", "OpenAI API", "Pandas", "Docker"].map((t, i) => (
                    <button
                      key={i}
                      onClick={() => { setSelectedSkillTag(t); document.getElementById('skills').scrollIntoView({ behavior: 'smooth' }); }}
                      className="text-[9px] font-mono px-2 py-0.5 rounded font-bold border bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                  <Icons.Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[10px] font-bold text-slate-200">{"Slashed summary preparation overhead substantially"}</span>
                </div>

                <div className="flex items-center gap-4 text-xs border-t border-slate-900 pt-4">
                  <a href="https://github.com/Oken" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-400 hover:text-slate-100 font-semibold">
                    <Icons.Code className="w-4 h-4" /> {"View Codebase"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}

function Skills({ skillMatrix, selectedSkillTag, setSelectedSkillTag }) {
  return (
    <section id="skills" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <ScrollReveal>
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-widest block">{"COMPETENCY MATRIX"}</span>
          <h2 className="text-3xl font-extrabold text-white">{"Full-Stack & Clinical Proficiencies"}</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-indigo-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Clinical */}
        <ScrollReveal>
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-900 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-900 pb-3">
              <Icons.Stethoscope className="w-5 h-5 text-emerald-400" /> {"Clinical Informatics Core"}
            </h3>
            <div className="space-y-4">
              {skillMatrix.clinical.map((skill, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs text-slate-300">
                    <span>{skill.name}</span>
                    <span className="text-emerald-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Technical */}
        <ScrollReveal>
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-900 space-y-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-900 pb-3">
              <Icons.Code className="w-5 h-5 text-indigo-400" /> {"Software Architecture & DevOps"}
            </h3>
            <div className="space-y-4">
              {skillMatrix.engineering.map((skill, idx) => {
                const highlighted = selectedSkillTag && skill.name.toLowerCase().includes(selectedSkillTag.toLowerCase());
                return (
                  <div key={idx} className={`space-y-1 transition-all ${highlighted ? 'bg-indigo-950/30 p-1.5 rounded border border-indigo-500/20 shadow' : ''}`}>
                    <div className="flex justify-between items-center text-xs text-slate-300">
                      <span className={highlighted ? 'text-indigo-400 font-bold' : ''}>{skill.name}</span>
                      <span className="text-indigo-400 font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}

function ProjectConfigurator({ configurator, setConfigurator, applyConfiguratorToForm }) {
  return (
    <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <ScrollReveal>
        <div className="bg-gradient-to-br from-[#0c1225] to-[#040814] border border-indigo-500/20 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full filter blur-xl" />
          
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 font-mono uppercase bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
              <Icons.Sparkles className="w-3.5 h-3.5" /> {"Direct Conversion Engine"}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{"Configure Your Target System Requirements"}</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {"Are you looking to onboard a clinical senior engineer or architect a secure health database? Choose your configuration parameters below to generate a tailored communication payload."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold font-mono text-slate-400 uppercase">{"Primary Goal"}</label>
              <select
                value={configurator.objective}
                onChange={(e) => setConfigurator(prev => ({ ...prev, objective: e.target.value }))}
                className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500"
              >
                <option>{"Hiring Senior Full-Stack Engineer"}</option>
                <option>{"Deploying Patient Triage System"}</option>
                <option>{"Consulting on Healthcare Informatics"}</option>
                <option>{"Medical Research Audit Coordination"}</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold font-mono text-slate-400 uppercase">{"Preferred Architecture"}</label>
              <select
                value={configurator.stack}
                onChange={(e) => setConfigurator(prev => ({ ...prev, stack: e.target.value }))}
                className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500"
              >
                <option>{"React.js / Next.js Stack"}</option>
                <option>{"Python ML / Django Pipeline"}</option>
                <option>{"FastAPI microservices architecture"}</option>
                <option>{"Secure SQL Database schema structure"}</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold font-mono text-slate-400 uppercase">{"Compliance Standard"}</label>
              <select
                value={configurator.standard}
                onChange={(e) => setConfigurator(prev => ({ ...prev, standard: e.target.value }))}
                className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500"
              >
                <option>{"HIPAA & GCP Security Core"}</option>
                <option>{"High Concurrent User Scaling"}</option>
                <option>{"Offline-first Local Web Caching"}</option>
                <option>{"Academic Research Ethics standard"}</option>
              </select>
            </div>

          </div>

          <button
            onClick={applyConfiguratorToForm}
            className="w-full py-4 rounded-xl font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow"
          >
            <Icons.Sparkles className="w-4 h-4 text-white" />
            {"Triage Requirements & Populate Form Below"}
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}

function ContactForm({
  formData,
  setFormData,
  handleSendMessage,
  formState,
  formProgressMsg,
  aiAnalysis,
  formErrorMessage,
  resetFormToStatusQuo
}) {
  return (
    <section id="contact" className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <ScrollReveal>
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-widest block">{"COMMUNICATION BLOCK"}</span>
          <h2 className="text-3xl font-extrabold text-white">{"Direct secure in-app message dispatcher"}</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-indigo-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500" />
          
          {formState === 'idle' && (
            <form onSubmit={handleSendMessage} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">{"Full Name"}</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500"
                    placeholder="Jordan Mitchell"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">{"Email Address"}</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500"
                    placeholder="name@institution.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">{"Message Subject"}</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500"
                  placeholder="Clinical Systems Integration"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">{"Message Payload"}</label>
                <textarea
                  rows="7"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500 leading-relaxed"
                  placeholder="Detail your requirements here..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-emerald-500 to-indigo-500 text-slate-950 hover:opacity-90 transition-all flex items-center justify-center gap-2"
              >
                <Icons.Mail className="w-4 h-4 text-slate-950" /> {"Send encrypted message"}
              </button>
            </form>
          )}

          {formState === 'sending' && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
              </div>
              <p className="text-xs font-mono text-indigo-400 bg-indigo-950/50 px-4 py-2 border border-indigo-900 rounded-lg max-w-sm text-center">
                {formProgressMsg}
              </p>
            </div>
          )}

          {formState === 'success' && (
            <div className="py-8 text-center space-y-6 max-w-lg mx-auto">
              <div className="w-12 h-12 rounded-full border border-emerald-500 bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto shadow animate-bounce">
                <Icons.Check className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">{"Transmission Successful"}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-2">
                  {"Your parameters have been securely delivered directly in the background without launching external mail tools."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left space-y-2">
                <h5 className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-500">{"Triage bot diagnostic"}</h5>
                <p className="text-xs text-slate-300 italic">{"\"" + aiAnalysis + "\""}</p>
              </div>

              <button
                onClick={resetFormToStatusQuo}
                className="px-5 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-lg text-xs font-bold text-slate-300 uppercase font-mono flex items-center gap-1.5 mx-auto transition-all"
              >
                <Icons.ArrowRight className="w-4 h-4 rotate-180" /> {"Return to dispatch form"}
              </button>
            </div>
          )}

          {formState === 'error' && (
            <div className="py-8 text-center space-y-6 max-w-lg mx-auto">
              <div className="w-12 h-12 rounded-full border border-red-500 bg-red-500/10 flex items-center justify-center text-red-400 mx-auto shadow">
                <Icons.X className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">{"Transmission Failed"}</h3>
                <p className="text-xs text-red-400 leading-relaxed mt-2">
                  {formErrorMessage}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left space-y-2">
                <h5 className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-500">{"Suggested Action Protocol"}</h5>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {"Ensure your Next.js environment has a valid NEXT_PUBLIC_EMAILJS_PUBLIC_KEY, NEXT_PUBLIC_EMAILJS_SERVICE_ID, and NEXT_PUBLIC_EMAILJS_TEMPLATE_ID mapped inside your local .env.local or Vercel dashboard variables."}
                </p>
              </div>

              <button
                onClick={resetFormToStatusQuo}
                className="px-5 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-lg text-xs font-bold text-slate-300 uppercase font-mono flex items-center gap-1.5 mx-auto transition-all"
              >
                {"Try Resubmitting"}
              </button>
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}

function ResumeModal({
  resumeModalOpen,
  setResumeModalOpen,
  pdfReaderOpen,
  setPdfReaderOpen,
  activeResume,
  setActiveResume,
  pdfZoom,
  setPdfZoom,
  pdfSearchQuery,
  setPdfSearchQuery,
  highlightPDFText
}) {
  if (!resumeModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#030611]/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#070a13] border border-slate-800 rounded-3xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[95vh] sm:max-h-[90vh] overflow-hidden">
        
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-white">{"Chinonso Oken Specializations"}</h3>
            <p className="hidden sm:block text-xs text-slate-500">{"Directly evaluate either clinical medical files or full stack development credentials"}</p>
          </div>
          <button
            onClick={() => { setResumeModalOpen(false); setPdfReaderOpen(false); }}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition-all"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {!pdfReaderOpen ? (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto">
            
            {/* Health/Clinical Card */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-900 flex flex-col justify-between space-y-4 hover:border-emerald-500/30 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold font-mono tracking-wider uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    {"Health & Medicine"}
                  </span>
                  <Icons.Stethoscope className="w-4 h-4 text-emerald-400" />
                </div>
                <h4 className="text-base font-bold text-white">{"Medical Doctor Resume (Health.pdf)"}</h4>
                <p className="text-xs text-slate-400">
                  {"OAU MBBS clinical training highlights, OAUTHC ward internship, healthcare informatics, systematic reviews, and leadership records as IFUMSA General Secretary."}
                </p>
                <div className="p-3 bg-[#030611] rounded border border-slate-900 font-mono text-[8px] text-slate-500 space-y-1 select-none">
                  <p className="font-bold text-slate-400">{"CHINONSO OKEN — MEDICAL DEGREE (OAU)"}</p>
                  <hr className="border-slate-900" />
                  <p>{"• General Secretary (IFUMSA Liaison 2024-2026)"}</p>
                  <p>{"• Clinical Intern Trainee (OAUTHC Hospital 2022-2026)"}</p>
                  <p>{"• Clinical Research Methodology & Clinical Data Analytics"}</p>
                </div>
              </div>
              <button
                onClick={() => { setActiveResume('medical'); setPdfReaderOpen(true); }}
                className="w-full py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs font-mono uppercase transition-all"
              >
                {"View & Verify Medical Resume"}
              </button>
            </div>

            {/* Software SWE Card */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-900 flex flex-col justify-between space-y-4 hover:border-indigo-500/30 transition-all">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold font-mono tracking-wider uppercase text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                    {"Software Engineering"}
                  </span>
                  <Icons.Code className="w-4 h-4 text-indigo-400" />
                </div>
                <h4 className="text-base font-bold text-white">{"Full-Stack SWE Resume (Software Engineering.pdf)"}</h4>
                <p className="text-xs text-slate-400">
                  {"6+ Years experience. Tech stacks including React, Node, FastAPI, Python/Django, Spring Boot, MySQL. Scaled web systems, led tech operations, and deployed secure pipelines."}
                </p>
                <div className="p-3 bg-[#030611] rounded border border-slate-900 font-mono text-[8px] text-slate-500 space-y-1 select-none">
                  <p className="font-bold text-slate-400">{"CHINONSO OKEN — SENIOR FULL STACK SWE"}</p>
                  <hr className="border-slate-900" />
                  <p>{"• Founder & CEO (Clivoken Systems LTD - Present)"}</p>
                  <p>{"• Senior Developer (Mahshell Soft Inc 2023-2025)"}</p>
                  <p>{"• Scalable Multitenant POS, Ticketing Apps, & Cloud"}</p>
                </div>
              </div>
              <button
                onClick={() => { setActiveResume('software'); setPdfReaderOpen(true); }}
                className="w-full py-3 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs font-mono uppercase transition-all"
              >
                {"View & Verify Software Resume"}
              </button>
            </div>

          </div>
        ) : (
          
          /* PDF READER SANDBOX (NOW 100% RESPONSIVE FLUID ARTICLE ON MOBILE VIEWS) */
          <div className="flex-1 flex flex-col min-h-0 bg-[#030611]">
            
            <div className="p-3 bg-slate-950 border-b border-slate-900 flex flex-wrap items-center justify-between gap-3">
              
              {/* Zoom Controls (Desktop only) */}
              <div className="hidden sm:flex items-center gap-1 bg-slate-900 rounded p-0.5 border border-slate-800">
                <button
                  disabled={pdfZoom <= 70}
                  onClick={() => setPdfZoom(pdfZoom - 10)}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
                >
                  <Icons.ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-[9px] font-mono px-2 text-slate-400">{pdfZoom}%</span>
                <button
                  disabled={pdfZoom >= 130}
                  onClick={() => setPdfZoom(pdfZoom + 10)}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30"
                >
                  <Icons.ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Selector tabs */}
              <div className="flex bg-slate-900 rounded p-0.5 border border-slate-800">
                <button
                  onClick={() => setActiveResume('medical')}
                  className={`px-3 py-1 text-[9px] font-bold rounded uppercase tracking-wider ${
                    activeResume === 'medical' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
                  }`}
                >
                  {"Medical Bio"}
                </button>
                <button
                  onClick={() => setActiveResume('software')}
                  className={`px-3 py-1 text-[9px] font-bold rounded uppercase tracking-wider ${
                    activeResume === 'software' ? 'bg-indigo-500 text-white' : 'text-slate-400'
                  }`}
                >
                  {"Engineering"}
                </button>
              </div>

              {/* Realtime Search Query */}
              <div className="relative flex-1 sm:flex-initial">
                <Icons.Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-600" />
                <input
                  type="text"
                  placeholder="Search parameters..."
                  value={pdfSearchQuery}
                  onChange={(e) => setPdfSearchQuery(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-lg text-[10px] pl-8 pr-4 py-1.5 w-full sm:w-40 text-slate-100 outline-none focus:border-indigo-500 placeholder-slate-600"
                />
              </div>

              {/* Download Trigger */}
              <button
                onClick={() => {
                  fireConfetti();
                  const fileTitle = activeResume === 'medical' ? 'Dr_Chinonso_Oken_Medical_Resume.txt' : 'Chinonso_Oken_SWE_Resume.txt';
                  const content = activeResume === 'medical'
                    ? `CHINONSO OKEN\nMedical Doctor\n+2348162750411 | okenchinonsolivinus2@gmail.com\n\nPROFESSIONAL SUMMARY\nResults-driven medical doctor and software developer with a strong foundation in clinical medicine, research methodology, and healthcare technology.\n\nEDUCATION\n- Bachelor of Medicine, Bachelor of Surgery (MBBS)\n  Obafemi Awolowo University | April, 2026\n\nWORK EXPERIENCE\n- General Secretary (IFUMSA) | 2024-2026\n- Clinical Trainee (OAUTHC) | 2022-2026\n- Research Assistant | 2025-2026\n- Health Informatics security projects | 2021-2026`
                    : `CHINONSO OKEN\nSenior Full-Stack Engineer\n+2348162750411 | okenchinonsolivinus2@gmail.com\n\nPROFESSIONAL SUMMARY\nA dynamic full stack software engineer with over 6 years of experience. Proficient in React, Django, Spring Boot, Node.js.\n\nEXPERIENCE\n- Senior Developer (Mahshell Soft Inc) | 2023-2025\n- Software Engineer (Fiverr & Upwork) | 2017-2023\n- Founder (Clivoken Systems LTD) | 2017-Present\n\nPROJECTS\n- POS cloud platform: github.com/Oken/mbims-fe\n- Dinner Ticketing: fecamds-dinner.web.app`;
                  
                  const element = document.createElement("a");
                  const fileBlob = new Blob([content], { type: 'text/plain' });
                  element.href = URL.createObjectURL(fileBlob);
                  element.download = fileTitle;
                  document.body.appendChild(element);
                  element.click();
                  document.body.removeChild(element);
                }}
                className="p-1.5 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-[9px] font-bold text-slate-300 flex items-center gap-1"
              >
                <Icons.Download className="w-3.5 h-3.5" /> <span className="hidden sm:inline">{"Download"}</span>
              </button>
            </div>

            <div className="flex-1 p-3 sm:p-6 overflow-auto bg-slate-950 flex justify-center">
              <div
                style={{ transform: typeof window !== 'undefined' && window.innerWidth > 640 ? `scale(${pdfZoom / 100})` : 'none', transformOrigin: 'top center' }}
                className="w-full max-w-2xl bg-white text-slate-900 p-4 sm:p-12 shadow-2xl rounded-sm transition-transform duration-200 text-xs leading-relaxed select-text min-h-[500px] sm:min-h-[750px]"
              >
                
                {activeResume === 'medical' ? (
                  /* HEALTH.PDF EXACT DETAILS */
                  <div className="space-y-4 sm:space-y-5">
                    <div className="text-center border-b pb-4 border-slate-200">
                      <h1 className="text-sm sm:text-base font-bold uppercase text-slate-900">{highlightPDFText("CHINONSO OKEN")}</h1>
                      <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">{"Medical Doctor"}</p>
                      <p className="text-[9px] text-slate-500 mt-1">{"+2348162750411 | okenchinonsolivinus2@gmail.com | Ife Central, Osun"}</p>
                      <p className="text-[8px] text-slate-400 mt-0.5">{"https://linkedin.com/in/oken • https://github.com/Oken"}</p>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-emerald-700 tracking-wider border-b pb-0.5">{"Professional Summary"}</h3>
                      <p className="text-[10px] text-slate-700 leading-relaxed">
                        {"Results-driven medical doctor and software developer with a strong foundation in clinical medicine, research methodology, and healthcare technology. Proven leader with experience representing large student bodies and engaging with executive institutional leadership. Adept at bridging the gap between medicine, health informatics, and organizational strategy to improve patient outcomes and system efficiency."}
                      </p>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-emerald-700 tracking-wider border-b pb-0.5">{"Education"}</h3>
                      <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-1">
                        <div>
                          <h4 className="font-bold text-[10px] text-slate-800">{highlightPDFText("Bachelor of Medicine, Bachelor of Surgery (MBBS)")}</h4>
                          <p className="text-[9px] text-slate-500 font-semibold">{"Obafemi Awolowo University"}</p>
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono sm:text-right">{"Graduation: April, 2026"}</span>
                      </div>
                      <ul className="list-disc list-inside text-[9px] text-slate-600 space-y-1 pl-1">
                        <li><strong>{"Clinical Rotations:"}</strong> {"Internal Medicine, Surgery, Pediatrics, Obstetrics & Gynecology, and Community Health."}</li>
                        <li><strong>{"Patient Care:"}</strong> {"Developed diagnosis reasoning while managing diverse patient cohorts."}</li>
                        <li><strong>{"Medical Documentation:"}</strong> {"Maintained patient records, adhering to ethics and privacy protocols."}</li>
                      </ul>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-emerald-700 tracking-wider border-b pb-0.5">{"Work Experience"}</h3>
                      
                      <div className="space-y-1">
                        <div className="flex justify-between font-bold text-[10px] text-slate-800">
                          <span>{"The General Secretary"}</span>
                          <span className="font-mono text-[9px] text-slate-500">{"2024 - 2026"}</span>
                        </div>
                        <p className="text-[9px] text-emerald-600 font-medium">{"Obafemi Awolowo University Medical Students' Association (IFUMSA)"}</p>
                        <p className="text-[9px] text-slate-600 leading-relaxed">{"Represented the student body with deans, provosts, and university leadership."}</p>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between font-bold text-[10px] text-slate-800">
                          <span>{highlightPDFText("Clinical Trainee / Intern")}</span>
                          <span className="font-mono text-[9px] text-slate-500">{"2022 - 2026"}</span>
                        </div>
                        <p className="text-[9px] text-slate-500 font-medium">{"Obafemi Awolowo University Teaching Hospital (OAUTHC)"}</p>
                        <p className="text-[9px] text-slate-600 leading-relaxed">{"Conducted patient triage, physical examinations, and optimized clinical charting layouts for superior data retrieval."}</p>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between font-bold text-[10px] text-slate-800">
                          <span>{"Clinical Research Assistant & Methodologist"}</span>
                          <span className="font-mono text-[9px] text-slate-500">{"2025 - 2026"}</span>
                        </div>
                        <p className="text-[9px] text-slate-600 leading-relaxed">{"Evaluated research clinical study designs and summaries in compliance with Good Clinical Practice (GCP)."}</p>
                      </div>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-emerald-700 tracking-wider border-b pb-0.5">{"Core Competence"}</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[9px] text-slate-600">
                        <div><strong>{"Clinical:"}</strong> {"Emergency Triage, Pharmacology, Public Health."}</div>
                        <div><strong>{"Leadership:"}</strong> {"Stakeholder Relations, Strategy."}</div>
                        <div><strong>{"Research & Tech:"}</strong> {"GCP, Python/Java, API Security."}</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* SOFTWARE ENGINEERING.PDF EXACT DETAILS */
                  <div className="space-y-4 sm:space-y-5">
                    <div className="text-center border-b pb-4 border-slate-200">
                      <h1 className="text-sm sm:text-base font-bold uppercase text-slate-900">{highlightPDFText("CHINONSO OKEN")}</h1>
                      <p className="text-[10px] text-indigo-700 font-bold uppercase tracking-wider">{"Senior Full-Stack Engineer (6+ Years Experience)"}</p>
                      <p className="text-[9px] text-slate-500 mt-1">{"+2348162750411 | okenchinonsolivinus2@gmail.com | github.com/Oken"}</p>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-indigo-700 tracking-wider border-b pb-0.5">{"Professional Summary"}</h3>
                      <p className="text-[10px] text-slate-700 leading-relaxed">
                        {"Dynamic full stack software engineer with over 6 years of a proven track record of delivering robust scalable software solutions. Proficient in React.js, Next.js, Vue.js, Node.js, MERN, Java/Spring Boot, Python/Django, PHP, and cloud technologies (AWS, GCP, Azure). Consistently optimizing code for performance and security, resulting in reduced operational costs."}
                      </p>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-indigo-700 tracking-wider border-b pb-0.5">{"Work Experience"}</h3>

                      <div className="space-y-1">
                        <div className="flex justify-between font-bold text-[10px] text-slate-800">
                          <span>{"Senior Software Developer"}</span>
                          <span className="font-mono text-[9px] text-slate-500">{"11/2023 - 01/2025"}</span>
                        </div>
                        <p className="text-[9px] text-indigo-600 font-medium">{"Mahshell Soft Inc — Kano, Nigeria"}</p>
                        <p className="text-[9px] text-slate-600 leading-relaxed">{"Led 4 developers. Designed python/django microservices architectures, improving scalability by 20% and reducing manual deploy errors by 60% with Jenkins CI/CD."}</p>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between font-bold text-[10px] text-slate-800">
                          <span>{"Founder & CEO"}</span>
                          <span className="font-mono text-[9px] text-slate-500">{"11/2017 - Present"}</span>
                        </div>
                        <p className="text-[9px] text-indigo-600 font-medium">{"Clivoken Systems LTD — Ife Central, Osun"}</p>
                        <p className="text-[9px] text-slate-655 leading-relaxed">{"Streamlined Docker container packaging reducing setup delays by 50%. Built REST APIs increasing secure operational system response speed by 15%."}</p>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between font-bold text-[10px] text-slate-800">
                          <span>{"Software Engineer"}</span>
                          <span className="font-mono text-[9px] text-slate-500">{"11/2017 - 01/2023"}</span>
                        </div>
                        <p className="text-[9px] text-slate-500 font-medium">{"Fiverr & Upwork — Remote"}</p>
                        <p className="text-[9px] text-slate-600 leading-relaxed">{"Delivered complex third-party API integrations, saving 35% code maintainability costs."}</p>
                      </div>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-indigo-700 tracking-wider border-b pb-0.5">{"Featured Projects"}</h3>
                      <div className="space-y-2 text-[9px] sm:text-[10px] text-slate-700 leading-relaxed">
                        <p><strong>{"Multitenant Point-of-Sale System (https://github.com/Oken/mbims-fe):"}</strong> {"Platform increasing transaction speeds by 35% and reducing client event planning expenditure by 50%."}</p>
                        <p><strong>{"Online Dinner Ticketing (https://fecamds-dinner.web.app/):"}</strong> {"Enabled secure online association seat checkouts."}</p>
                      </div>
                    </div>

                    <div className="space-y-2 sm:space-y-3">
                      <h3 className="text-[9px] sm:text-[10px] font-black uppercase text-indigo-700 tracking-wider border-b pb-0.5">{"Hard Skills"}</h3>
                      <p className="text-[9px] text-slate-655 leading-relaxed">{"React.js, Next.js, Django, Node.js, Spring Boot, MySQL, Git Workflow, Docker, Kubernetes, WebSockets, API Security."}</p>
                    </div>
                  </div>
                )}

              </div>
            </div>

            <div className="p-3 sm:p-4 bg-slate-950 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-500">
              <button onClick={() => setPdfReaderOpen(false)} className="hover:text-white flex items-center gap-1">
                <Icons.ArrowRight className="w-4 h-4 rotate-180" /> {"Back to Resumes Selection"}
              </button>
              <span>{"Interactive PDF Reader Engine"}</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default function Home() {
  const [focusMode, setFocusMode] = useState('hybrid');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [activeResume, setActiveResume] = useState('software');
  const [pdfZoom, setPdfZoom] = useState(100);
  const [pdfSearchQuery, setPdfSearchQuery] = useState('');
  const [pdfReaderOpen, setPdfReaderOpen] = useState(false);
  const [selectedSkillTag, setSelectedSkillTag] = useState(null);

  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formState, setFormState] = useState('idle');
  const [formProgressMsg, setFormProgressMsg] = useState('');
  const [formErrorMessage, setFormErrorMessage] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState('');

  // Projects simulator states
  const [projectMediaMode, setProjectMediaMode] = useState({
    mbims: 'live',
    fecamds: 'live',
    triage: 'live',
    summariser: 'live'
  });
  const [mbimsActiveTenant, setMbimsActiveTenant] = useState('Tenant A');
  const [mbimsSales, setMbimsSales] = useState([450, 620, 580, 890, 720]);
  const [fecamdsSelectedSeat, setFecamdsSelectedSeat] = useState(null);
  const [triageVitals, setTriageVitals] = useState({ hr: 88, bp: 128, temp: 37.2 });
  const [calculatedTriageCategory, setCalculatedTriageCategory] = useState({ code: 'YELLOW', label: 'Urgent' });
  const [nlpParsing, setNlpParsing] = useState(false);
  const [nlpResult, setNlpResult] = useState(null);
  const [configurator, setConfigurator] = useState({
    objective: 'Hiring Senior Full-Stack Engineer',
    stack: 'React.js / Next.js Stack',
    standard: 'HIPAA & GCP Security Core'
  });

  const runNlpSimulation = () => {
    setNlpParsing(true);
    setTimeout(() => {
      setNlpResult({
        icd10: "I10 (Essential Hypertension), E11 (Type 2 Diabetes)",
        drugs: "Metformin 500mg BD, Lisinopril 10mg OD",
        vitals: "BP: 138/84, HR: 76 bpm, SpO2: 98%",
        recommendation: "Review fasting glucose in 2 weeks. Monitor morning BP parameters regularly."
      });
      setNlpParsing(false);
    }, 1500);
  };

  const applyConfiguratorToForm = () => {
    const customizedSubject = `Configurator Selection: ${configurator.objective}`;
    const customizedMessage = `Hi Dr. Chinonso,\n\nI review your clinical software portfolio and set target parameters:\n- Goal: ${configurator.objective}\n- Stack: ${configurator.stack}\n- Security: ${configurator.standard}\n\nLet's discuss.`;
    setFormData({ name: '', email: '', subject: customizedSubject, message: customizedMessage });
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  const resetFormToStatusQuo = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setFormState('idle');
    setFormProgressMsg('');
    setFormErrorMessage('');
    setAiAnalysis('');
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    setFormState('sending');
    setFormProgressMsg("Transmitting parameters securely...");
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: "service_clivoken",
          template_id: "template_clivoken",
          user_id: "62680df5-f485-455b-bca2-8db4b42b1029",
          template_params: {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_email: "okenchinonsolivinus2@gmail.com"
          }
        })
      });
      if (response.ok) {
        setFormState('success');
        setAiAnalysis("Inquiry processed smoothly. Dr. Oken will contact you.");
        fireConfetti();
      } else {
        setFormState('error');
        setFormErrorMessage("SMTP endpoint authentication error.");
      }
    } catch (err) {
      setFormState('error');
      setFormErrorMessage(err.message);
    }
  };

  const highlightPDFText = (text) => {
    if (!pdfSearchQuery) return text;
    const parts = text.split(new RegExp(`(${pdfSearchQuery})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => (
          part.toLowerCase() === pdfSearchQuery.toLowerCase() ? (
            <mark key={i} className="bg-yellow-300 text-black rounded px-0.5">{part}</mark>
          ) : part
        ))}
      </span>
    );
  };

  return (
    <div className="relative min-h-screen bg-[#070a13] text-slate-100 pb-12 overflow-x-hidden font-sans">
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
                <h3 className="font-extrabold text-slate-100 text-sm tracking-wide">{"Dr. Chinonso Oken"}</h3>
                <p className="text-[10px] text-slate-400 font-mono">{"Clinical Software Architect"}</p>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {['About', 'Clinical', 'Engineering', 'Skills', 'Contact'].map((sect) => (
                <a
                  key={sect}
                  href={`#${sect.toLowerCase()}`}
                  className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-100 transition-colors"
                >
                  {sect}
                </a>
              ))}
            </div>

            {/* Global Focus Controller Switch */}
            <div className="hidden lg:flex items-center bg-slate-950/80 border border-slate-800 p-1 rounded-full">
              <button
                onClick={() => setFocusMode('clinical')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all ${
                  focusMode === 'clinical' ? 'bg-emerald-500 text-slate-950 font-bold shadow' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icons.Stethoscope className="w-3.5 h-3.5" /> {"Clinical Focus"}
              </button>
              <button
                onClick={() => setFocusMode('hybrid')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all ${
                  focusMode === 'hybrid' ? 'bg-gradient-to-r from-emerald-500 to-indigo-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icons.Brain className="w-3.5 h-3.5" /> {"Hybrid"}
              </button>
              <button
                onClick={() => setFocusMode('engineering')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wide transition-all ${
                  focusMode === 'engineering' ? 'bg-indigo-500 text-white font-bold shadow' : 'text-slate-400 hover:text-slate-200'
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

      <Hero focusMode={focusMode} setResumeModalOpen={setResumeModalOpen} />
      
      <ClinicalTimeline clinicalRotations={clinicalRotations} />
      
      <EngineeringProjects
        projectMediaMode={projectMediaMode}
        setProjectMediaMode={setProjectMediaMode}
        mbimsActiveTenant={mbimsActiveTenant}
        setMbimsActiveTenant={setMbimsActiveTenant}
        mbimsSales={mbimsSales}
        setMbimsSales={setMbimsSales}
        fecamdsSelectedSeat={fecamdsSelectedSeat}
        setFecamdsSelectedSeat={setFecamdsSelectedSeat}
        triageVitals={triageVitals}
        setTriageVitals={setTriageVitals}
        calculatedTriageCategory={calculatedTriageCategory}
        nlpResult={nlpResult}
        runNlpSimulation={runNlpSimulation}
        nlpParsing={nlpParsing}
        setNlpResult={setNlpResult}
        setSelectedSkillTag={setSelectedSkillTag}
      />

      <Skills
        skillMatrix={skillMatrix}
        selectedSkillTag={selectedSkillTag}
        setSelectedSkillTag={setSelectedSkillTag}
      />

      <ProjectConfigurator
        configurator={configurator}
        setConfigurator={setConfigurator}
        applyConfiguratorToForm={applyConfiguratorToForm}
      />

      <ContactForm
        formData={formData}
        setFormData={setFormData}
        handleSendMessage={handleSendMessage}
        formState={formState}
        formProgressMsg={formProgressMsg}
        aiAnalysis={aiAnalysis}
        formErrorMessage={formErrorMessage}
        resetFormToStatusQuo={resetFormToStatusQuo}
      />

      <ResumeModal
        resumeModalOpen={resumeModalOpen}
        setResumeModalOpen={setResumeModalOpen}
        pdfReaderOpen={pdfReaderOpen}
        setPdfReaderOpen={setPdfReaderOpen}
        activeResume={activeResume}
        setActiveResume={setActiveResume}
        pdfZoom={pdfZoom}
        setPdfZoom={setPdfZoom}
        pdfSearchQuery={pdfSearchQuery}
        setPdfSearchQuery={setPdfSearchQuery}
        highlightPDFText={highlightPDFText}
        fireConfetti={fireConfetti}
      />
    </div>
  );
}