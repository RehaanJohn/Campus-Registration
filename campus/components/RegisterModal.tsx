"use client";

import React from "react";
import { EventItem } from "../types";

type RegisterModalProps = {
  event: EventItem;
  formData: {
    name: string;
    college: string;
    mobile: string;
    email: string;
    year: string;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      name: string;
      college: string;
      mobile: string;
      email: string;
      year: string;
    }>
  >;
  isSubmitted: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
};

export default function RegisterModal({
  event,
  formData,
  setFormData,
  isSubmitted,
  onSubmit,
  onClose,
}: RegisterModalProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md">
      {/* Backdrop click handler */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Centering wrapper */}
      <div className="min-h-screen w-full flex items-center justify-center p-4 relative z-10 pointer-events-none">
        <div
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-auto relative w-full max-w-lg bg-[#06181e] border-4 border-black p-6 shadow-[8px_8px_0px_#009b9e] text-left transform transition-all my-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white font-bold text-xl cursor-pointer"
          >
            ✕
          </button>

          {!isSubmitted ? (
            <div>
              <div className="border-b-2 border-cyan-500/30 pb-4 mb-6">
                <span className="text-xs font-bold text-[#009b9e] uppercase tracking-widest block mb-1">
                  Workshop Registration
                </span>
                <h3 className="text-2xl font-black text-white">{event.title}</h3>
                <p className="text-xs text-gray-400 mt-1">
                  {event.date} • {event.location}
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Peter Parker"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#030e12] border-2 border-cyan-500/40 px-3 py-2.5 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-1 uppercase tracking-wider">
                    College / University
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Empire State University"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="w-full bg-[#030e12] border-2 border-cyan-500/40 px-3 py-2.5 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 font-semibold mb-1 uppercase tracking-wider">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 234 567 890"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full bg-[#030e12] border-2 border-cyan-500/40 px-3 py-2.5 text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-semibold mb-1 uppercase tracking-wider">
                      Year of Study
                    </label>
                    <select
                      value={formData.year}
                      onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                      className="w-full bg-[#030e12] border-2 border-cyan-500/40 px-3 py-2.5 text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-1 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="peter.parker@esu.edu"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#030e12] border-2 border-cyan-500/40 px-3 py-2.5 text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-[#009b9e] hover:bg-[#00b3b6] text-black font-extrabold py-3 uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_#fff] transition-all cursor-pointer"
                  >
                    Confirm Registration
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#009b9e]/20 border-2 border-[#009b9e] rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-[#009b9e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-white">Registration Confirmed!</h3>
              <p className="text-xs text-gray-300 max-w-sm mx-auto">
                Thanks <span className="text-[#009b9e] font-bold">{formData.name}</span>! We sent confirmation details for <span className="font-bold text-white">{event.title}</span> to {formData.email}.
              </p>
              <button
                onClick={onClose}
                className="mt-6 bg-[#009b9e] text-black font-extrabold px-6 py-2.5 text-xs uppercase tracking-wider border-2 border-black cursor-pointer shadow-[3px_3px_0px_#fff]"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
