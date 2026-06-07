import React from "react";
import { Icons } from "./Icons";

export default function ClinicalTimeline({ clinicalRotations }) {
  return (
    <section
      id="clinical"
      className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="text-center space-y-3 mb-16">
        <span className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-widest block">
          MEDICAL PROGRESS
        </span>
        <h2 className="text-3xl font-extrabold text-white">
          Clinical Milestones & Rotations
        </h2>
        <div className="h-1 w-16 bg-emerald-500 mx-auto rounded-full" />
      </div>
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2" />
        <div className="space-y-12">
          {clinicalRotations.map((rotation, idx) => (
            <div
              key={idx}
              className="relative flex flex-col md:flex-row items-stretch"
            >
              <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-[#070a13] border border-emerald-500 flex items-center justify-center text-emerald-400 -translate-x-1/2 z-20 shadow">
                {rotation.icon === "GraduationCap" && (
                  <Icons.GraduationCap className="w-5 h-5" />
                )}
                {rotation.icon === "Activity" && (
                  <Icons.Activity className="w-5 h-5" />
                )}
                {rotation.icon === "Briefcase" && (
                  <Icons.Briefcase className="w-5 h-5" />
                )}
                {rotation.icon === "Brain" && (
                  <Icons.Brain className="w-5 h-5" />
                )}
              </div>
              <div
                className={`w-full md:w-1/2 pl-12 md:pl-0 ${idx % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:order-last"}`}
              >
                <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-900 hover:border-slate-800/80 transition-all shadow">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase font-black bg-emerald-950/40 px-2 py-0.5 rounded-full">
                    {rotation.period}
                  </span>
                  <h4 className="text-base font-bold text-white mt-3">
                    {rotation.title}
                  </h4>
                  <p className="text-xs text-slate-500 italic font-medium">
                    {rotation.institution}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {rotation.description}
                  </p>
                </div>
              </div>
              <div className="hidden md:block w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
