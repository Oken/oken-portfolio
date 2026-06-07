import React from "react";
import { Icons } from "./Icons";

export default function ContactForm({
  formData,
  setFormData,
  handleSendMessage,
  formState,
  formProgressMsg,
}) {
  return (
    <section
      id="contact"
      className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="bg-slate-950 border border-slate-900 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500" />
        {formState === "idle" && (
          <form onSubmit={handleSendMessage} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500"
                  placeholder="Jordan Mitchell"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500"
                  placeholder="name@institution.com"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">
                Message Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500"
                placeholder="Clinical Systems Integration"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase font-mono">
                Message Payload
              </label>
              <textarea
                rows="7"
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 text-xs text-slate-100 outline-none focus:border-indigo-500 leading-relaxed"
                placeholder="Detail your requirements here..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-xl font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-emerald-500 to-indigo-500 text-slate-950 hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              <Icons.Mail className="w-4 h-4 text-slate-950" /> Send encrypted
              message
            </button>
          </form>
        )}
        {formState === "sending" && (
          <div className="py-12 flex flex-col items-center justify-center space-y-4">
            <p className="text-xs font-mono text-indigo-400 bg-indigo-950/50 px-4 py-2 border border-indigo-900 rounded-lg max-w-sm text-center">
              {formProgressMsg}
            </p>
          </div>
        )}
        {formState === "success" && (
          <div className="py-8 text-center space-y-6 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-full border border-emerald-500 bg-emerald-500/10 flex items-center justify-center text-emerald-400 mx-auto shadow animate-bounce">
              <Icons.Check className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">
                Transmission Successful
              </h3>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
