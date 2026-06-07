import React, { useState } from "react";
import { Icons } from "./Icons";

export default function Hero({ focusMode, setResumeModalOpen }) {
  const [imageLoadError, setImageLoadError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 z-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
              Bridging Medicine, Clinical Research & Advanced Architectures
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
            Dr. Chinonso Oken <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-indigo-400 to-purple-400 font-black">
              Clinical Systems Architect
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
            Obafemi Awolowo University trained physician (MBBS Ife) and senior
            full-stack engineer with 6+ years of experience designing secure,
            compliant systems, clinical data models, and database systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md pt-2">
            <button
              onClick={() => setResumeModalOpen(true)}
              className="px-6 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-emerald-500 to-indigo-500 text-slate-950 hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Icons.FileText className="w-4 h-4 text-slate-950" /> View
              Specialized Resumes
            </button>
            <a
              href="#engineering"
              className="px-6 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 text-center transition-all flex items-center justify-center gap-1.5"
            >
              Interact With Projects <Icons.ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-[360px] aspect-[4/5] rounded-3xl p-3 border border-slate-800 bg-slate-900/40 shadow-2xl overflow-hidden group/frame">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] font-mono font-bold text-slate-300 tracking-widest z-30 border border-slate-800">
              PHYSICIAN PROFILE
            </div>
            <div className="w-full h-full bg-[#030611] rounded-2xl overflow-hidden flex flex-col justify-between relative">
              <div className="absolute inset-0 z-0">
                {!imageLoadError ? (
                  <img
                    src="/Dr_CHINONSO_OKEN.jpg"
                    alt="Dr. Chinonso Oken"
                    onError={() => setImageLoadError(true)}
                    className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[1.01] transition-transform duration-700 group-hover/frame:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center p-6 text-center space-y-3">
                    <Icons.Doctor className="w-12 h-12 text-slate-700" />
                    <p className="text-xs text-slate-500 font-mono">
                      Portrait Asset: /Dr OKEN CHINONSO 2.jpg
                    </p>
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
                  <span>DR. C. L. OKEN</span>
                  <span className="text-emerald-400 font-bold uppercase tracking-wider">
                    Active Triage
                  </span>
                </div>
                <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[95%] rounded-full" />
                </div>
                <div className="flex justify-between items-center text-[9px] text-slate-500">
                  <span>OAU MBBS (Ife) Clinical Graduate</span>
                  <span>100% HIPAA compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
