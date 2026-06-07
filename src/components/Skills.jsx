import React from "react";
import { Icons } from "./Icons";

export default function Skills({ skillMatrix, selectedSkillTag }) {
  return (
    <section
      id="skills"
      className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="text-center space-y-3 mb-16">
        <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-widest block">
          COMPETENCY MATRIX
        </span>
        <h2 className="text-3xl font-extrabold text-white">
          Full-Stack & Clinical Proficiencies
        </h2>
        <div className="h-1 w-16 bg-gradient-to-r from-emerald-500 to-indigo-500 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-900 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-900 pb-3">
            <Icons.Stethoscope className="w-5 h-5 text-emerald-400" /> Clinical
            Informatics Core
          </h3>
          <div className="space-y-4">
            {skillMatrix.clinical.map((skill, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between items-center text-xs text-slate-300">
                  <span>{skill.name}</span>
                  <span className="text-emerald-400 font-mono">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-900 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-900 pb-3">
            <Icons.Code className="w-5 h-5 text-indigo-400" /> Software
            Architecture & DevOps
          </h3>
          <div className="space-y-4">
            {skillMatrix.engineering.map((skill, idx) => {
              const highlighted =
                selectedSkillTag &&
                skill.name
                  .toLowerCase()
                  .includes(selectedSkillTag.toLowerCase());
              return (
                <div
                  key={idx}
                  className={`space-y-1 transition-all ${highlighted ? "bg-indigo-950/30 p-1.5 rounded border border-indigo-500/20 shadow" : ""}`}
                >
                  <div className="flex justify-between items-center text-xs text-slate-300">
                    <span
                      className={highlighted ? "text-indigo-400 font-bold" : ""}
                    >
                      {skill.name}
                    </span>
                    <span className="text-indigo-400 font-mono">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-500 h-full rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
