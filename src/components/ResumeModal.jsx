import React, { useState } from "react";
import { Icons } from "./Icons";

export default function ResumeModal({ resumeModalOpen, setResumeModalOpen }) {
  const [activeResume, setActiveResume] = useState("software");
  const [pdfZoom, setPdfZoom] = useState(100);
  const [pdfSearchQuery, setPdfSearchQuery] = useState("");
  const [pdfReaderOpen, setPdfReaderOpen] = useState(false);

  if (!resumeModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#030611]/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#070a13] border border-slate-800 rounded-3xl w-full max-w-4xl shadow-2xl flex flex-col max-h-[95vh] sm:max-h-[90vh] overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-extrabold text-white">
              Chinonso Oken Specializations
            </h3>
          </div>
          <button
            onClick={() => {
              setResumeModalOpen(false);
              setPdfReaderOpen(false);
            }}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition-all"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {!pdfReaderOpen ? (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-900 flex flex-col justify-between space-y-4 hover:border-emerald-500/30 transition-all">
              <div className="space-y-3">
                <span className="text-[9px] font-bold font-mono uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Health & Medicine
                </span>
                <h4 className="text-base font-bold text-white">
                  Medical Doctor Resume
                </h4>
              </div>
              <button
                onClick={() => {
                  setActiveResume("medical");
                  setPdfReaderOpen(true);
                }}
                className="w-full py-3 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs uppercase transition-all"
              >
                View Resume
              </button>
            </div>
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-900 flex flex-col justify-between space-y-4 hover:border-indigo-500/30 transition-all">
              <div className="space-y-3">
                <span className="text-[9px] font-bold font-mono uppercase text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                  Software Engineering
                </span>
                <h4 className="text-base font-bold text-white">
                  Full-Stack SWE Resume
                </h4>
              </div>
              <button
                onClick={() => {
                  setActiveResume("software");
                  setPdfReaderOpen(true);
                }}
                className="w-full py-3 rounded-lg bg-indigo-500 text-white font-bold text-xs uppercase transition-all"
              >
                View Resume
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-0 bg-[#030611]">
            <div className="p-3 bg-slate-950 border-b border-slate-900 flex justify-between gap-3 text-xs">
              <button
                onClick={() => setActiveResume("medical")}
                className={`px-3 py-1 rounded ${activeResume === "medical" ? "bg-emerald-500 text-slate-950" : "text-slate-400"}`}
              >
                Medical Bio
              </button>
              <button
                onClick={() => setActiveResume("software")}
                className={`px-3 py-1 rounded ${activeResume === "software" ? "bg-indigo-500 text-white" : "text-slate-400"}`}
              >
                Engineering
              </button>
            </div>
            <div className="flex-1 p-3 sm:p-6 overflow-auto bg-slate-950 flex justify-center">
              <div
                style={{
                  transform: `scale(${pdfZoom / 100})`,
                  transformOrigin: "top center",
                }}
                className="w-full max-w-2xl bg-white text-slate-900 p-4 sm:p-12 shadow-2xl rounded-sm transition-transform duration-200 text-xs min-h-[500px]"
              >
                {activeResume === "medical" ? (
                  <div className="space-y-4 sm:space-y-5">
                    <h1 className="text-base font-bold uppercase text-slate-900 text-center">
                      CHINONSO OKEN
                    </h1>
                    <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider text-center">
                      Medical Doctor
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 sm:space-y-5">
                    <h1 className="text-base font-bold uppercase text-slate-900 text-center">
                      CHINONSO OKEN
                    </h1>
                    <p className="text-[10px] text-indigo-700 font-bold uppercase tracking-wider text-center">
                      Senior Full-Stack Engineer
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
