import React, { useState, useEffect } from "react";
import { Icons } from "./Icons";

export default function EngineeringProjects({ setSelectedSkillTag }) {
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

  useEffect(() => {
    const interval = setInterval(() => {
      setMbimsSales((prev) =>
        prev.map((val) =>
          Math.max(
            200,
            Math.min(1200, val + Math.floor(Math.random() * 101) - 50),
          ),
        ),
      );
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const { hr, bp, temp } = triageVitals;
    if (hr > 120 || bp < 90 || temp > 39.5) {
      setCalculatedTriageCategory({
        code: "RED",
        label: "Resuscitation / Critical",
      });
    } else if (hr > 100 || bp > 140 || temp > 38.0) {
      setCalculatedTriageCategory({ code: "ORANGE", label: "Very Urgent" });
    } else if (hr < 55 || bp < 100) {
      setCalculatedTriageCategory({ code: "BLUE", label: "Semi-Urgent" });
    } else {
      setCalculatedTriageCategory({
        code: "GREEN",
        label: "Non-Urgent / Standard",
      });
    }
  }, [triageVitals]);

  return (
    <section
      id="engineering"
      className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="text-center space-y-3 mb-16">
        <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-widest block">
          TECHNICAL DECK
        </span>
        <h2 className="text-3xl font-extrabold text-white">
          Featured Full-Stack & Interactive Simulations
        </h2>
        <div className="h-1 w-16 bg-indigo-500 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* MBIMS POS */}
        <div className="rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-all shadow-xl group">
          <div className="aspect-video relative overflow-hidden bg-slate-950 border-b border-slate-900">
            {projectMediaMode.mbims === "live" ? (
              <div className="absolute inset-0 bg-[#040814] p-4 flex flex-col justify-between font-mono text-[10px] text-slate-300">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-indigo-400 font-bold">
                    MBIMS CLOUD (v4.2)
                  </span>
                  <div className="flex gap-1">
                    {["Tenant A", "Tenant B", "Tenant C"].map((tenant) => (
                      <button
                        key={tenant}
                        onClick={() => setMbimsActiveTenant(tenant)}
                        className={`px-1.5 py-0.5 rounded text-[8px] ${mbimsActiveTenant === tenant ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-500"}`}
                      >
                        {tenant}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5 my-auto">
                  <div className="flex justify-between text-[8px] text-slate-500">
                    <span>Real-Time Sales Track</span>
                    <span className="text-emerald-400 font-bold">Active</span>
                  </div>
                  <div className="h-20 flex items-end gap-3 pt-2 px-4 border-b border-l border-slate-800">
                    {mbimsSales.map((val, idx) => (
                      <div
                        key={idx}
                        className="flex-1 flex flex-col items-center gap-1"
                      >
                        <div
                          className="w-full bg-indigo-500/80 rounded-t"
                          style={{ height: `${(val / 1200) * 100}%` }}
                        />
                        <span className="text-[7px] text-slate-500">
                          ${val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <video
                className="w-full h-full object-cover"
                src="https://assets.mixkit.co/videos/preview/mixkit-server-room-with-blue-and-red-lights-42232-large.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            )}
            <div className="absolute bottom-3 right-3 z-20 flex gap-1 bg-slate-950/90 p-0.5 rounded border border-slate-800">
              <button
                onClick={() =>
                  setProjectMediaMode((prev) => ({ ...prev, mbims: "live" }))
                }
                className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.mbims === "live" ? "bg-indigo-600 text-white" : "text-slate-500"}`}
              >
                Live UI
              </button>
              <button
                onClick={() =>
                  setProjectMediaMode((prev) => ({ ...prev, mbims: "video" }))
                }
                className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.mbims === "video" ? "bg-indigo-600 text-white" : "text-slate-500"}`}
              >
                Video
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                Multitenant Point-of-Sale System
              </h3>
              <p className="text-xs text-slate-400">
                A secure multi-tenant POS application optimized for database
                efficiency.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["React.js", "Node.js", "MySQL", "Docker"].map((t, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedSkillTag(t);
                    document
                      .getElementById("skills")
                      .scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-[9px] font-mono px-2 py-0.5 rounded border bg-slate-900 text-slate-400 border-slate-800"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PROJECT 3: CLINICAL PATIENT TRIAGE SYSTEM */}
        <div className="rounded-2xl bg-slate-950 border border-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-all shadow-xl group">
          <div className="aspect-video relative overflow-hidden bg-slate-950 border-b border-slate-900">
            {projectMediaMode.triage === "live" ? (
              <div className="absolute inset-0 bg-[#040814] p-4 flex flex-col justify-between font-mono text-[10px] text-slate-300">
                <div className="flex justify-between items-center border-b border-slate-800 pb-1">
                  <span className="text-emerald-400 font-bold">
                    EMERGENCY ROOM TRIAGE SIM
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 my-auto">
                  <div className="space-y-1">
                    <label className="text-[7px] text-slate-500">
                      Heart Rate
                    </label>
                    <input
                      type="range"
                      min="40"
                      max="150"
                      value={triageVitals.hr}
                      onChange={(e) =>
                        setTriageVitals((prev) => ({
                          ...prev,
                          hr: parseInt(e.target.value),
                        }))
                      }
                      className="w-full accent-emerald-500"
                    />
                    <span className="text-[8px] font-bold text-slate-200 block text-center">
                      {triageVitals.hr} BPM
                    </span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[7px] text-slate-500">
                      Systolic BP
                    </label>
                    <input
                      type="range"
                      min="70"
                      max="180"
                      value={triageVitals.bp}
                      onChange={(e) =>
                        setTriageVitals((prev) => ({
                          ...prev,
                          bp: parseInt(e.target.value),
                        }))
                      }
                      className="w-full accent-emerald-500"
                    />
                    <span className="text-[8px] font-bold text-slate-200 block text-center">
                      {triageVitals.bp} mmHg
                    </span>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[7px] text-slate-500">
                      Temp (°C)
                    </label>
                    <input
                      type="range"
                      min="35"
                      max="41"
                      step="0.1"
                      value={triageVitals.temp}
                      onChange={(e) =>
                        setTriageVitals((prev) => ({
                          ...prev,
                          temp: parseFloat(e.target.value),
                        }))
                      }
                      className="w-full accent-emerald-500"
                    />
                    <span className="text-[8px] font-bold text-slate-200 block text-center">
                      {triageVitals.temp} °C
                    </span>
                  </div>
                </div>
                <div className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between">
                  <span className="text-[8px] text-slate-400 font-bold">
                    DIAGNOSTIC TARGET SEVERITY
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest ${calculatedTriageCategory.code === "RED" ? "bg-red-500 text-white animate-pulse" : "bg-emerald-500 text-slate-950"}`}
                  >
                    {calculatedTriageCategory.code}
                  </span>
                </div>
              </div>
            ) : (
              <video
                className="w-full h-full object-cover"
                src="https://assets.mixkit.co/videos/preview/mixkit-animation-of-a-futuristic-holographic-brain-41584-large.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            )}
            <div className="absolute bottom-3 right-3 z-20 flex gap-1 bg-slate-950/90 p-0.5 rounded border border-slate-800">
              <button
                onClick={() =>
                  setProjectMediaMode((prev) => ({ ...prev, triage: "live" }))
                }
                className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.triage === "live" ? "bg-indigo-600 text-white" : "text-slate-500"}`}
              >
                Live UI
              </button>
              <button
                onClick={() =>
                  setProjectMediaMode((prev) => ({ ...prev, triage: "video" }))
                }
                className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${projectMediaMode.triage === "video" ? "bg-indigo-600 text-white" : "text-slate-500"}`}
              >
                Video
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                Clinical Patient Triage System
              </h3>
              <p className="text-xs text-slate-400">
                A medical web terminal designed to prioritize emergency cases
                dynamically.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Node.js", "React.js", "PostgreSQL", "Tailwind CSS"].map(
                (t, i) => (
                  <button
                    key={i}
                    className="text-[9px] font-mono px-2 py-0.5 rounded border bg-slate-900 text-slate-400 border-slate-800"
                  >
                    {t}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
