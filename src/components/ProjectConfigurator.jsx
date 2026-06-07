import React from "react";
import { Icons } from "./Icons";

export default function ProjectConfigurator({
  configurator,
  setConfigurator,
  applyConfiguratorToForm,
}) {
  return (
    <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="bg-gradient-to-br from-[#0c1225] to-[#040814] border border-indigo-500/20 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full filter blur-xl" />
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 font-mono uppercase bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
            <Icons.Sparkles className="w-3.5 h-3.5" /> Direct Conversion Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Configure Your Target System Requirements
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold font-mono text-slate-400 uppercase">
              Primary Goal
            </label>
            <select
              value={configurator.objective}
              onChange={(e) =>
                setConfigurator((prev) => ({
                  ...prev,
                  objective: e.target.value,
                }))
              }
              className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500"
            >
              <option>Hiring Senior Full-Stack Engineer</option>
              <option>Deploying Patient Triage System</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold font-mono text-slate-400 uppercase">
              Preferred Architecture
            </label>
            <select
              value={configurator.stack}
              onChange={(e) =>
                setConfigurator((prev) => ({ ...prev, stack: e.target.value }))
              }
              className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500"
            >
              <option>React.js / Next.js Stack</option>
              <option>Python ML / Django Pipeline</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold font-mono text-slate-400 uppercase">
              Compliance Standard
            </label>
            <select
              value={configurator.standard}
              onChange={(e) =>
                setConfigurator((prev) => ({
                  ...prev,
                  standard: e.target.value,
                }))
              }
              className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2.5 text-xs font-semibold text-slate-200 outline-none focus:border-indigo-500"
            >
              <option>HIPAA & GCP Security Core</option>
              <option>High Concurrent User Scaling</option>
            </select>
          </div>
        </div>
        <button
          onClick={applyConfiguratorToForm}
          className="w-full py-4 rounded-xl font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow"
        >
          <Icons.Sparkles className="w-4 h-4 text-white" /> Triage Requirements
          & Populate Form Below
        </button>
      </div>
    </section>
  );
}
