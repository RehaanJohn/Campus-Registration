"use client";

import { EventItem } from "../types";

type DescriptionModalProps = {
  event: EventItem;
  onClose: () => void;
  onRegister: () => void;
};

export default function DescriptionModal({ event, onClose, onRegister }: DescriptionModalProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md">
      {/* Backdrop click handler */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Centering wrapper */}
      <div className="min-h-screen w-full flex items-center justify-center p-4 relative z-10 pointer-events-none">
        <div
          onClick={(e) => e.stopPropagation()}
          className="pointer-events-auto relative w-full max-w-lg bg-[#06181e] border-4 border-white p-6 shadow-[8px_8px_0px_#fff] text-left transform transition-all my-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white font-bold text-xl cursor-pointer"
          >
            ✕
          </button>

          <div className="border-b-2 border-white/20 pb-4 mb-4">
            <span className="text-xs font-bold text-[#009b9e] uppercase tracking-widest block mb-1">
              {event.dimension} • {event.category}
            </span>
            <h3 className="text-2xl font-black text-white">{event.title}</h3>
          </div>

          <div className="space-y-4 text-xs">
            <p className="text-gray-300 leading-relaxed text-sm">{event.description}</p>

            <div className="bg-[#030e12] p-4 border-2 border-cyan-500/20 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400 uppercase font-semibold">Date & Time</span>
                <span className="text-white font-medium">
                  {event.date} ({event.time})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 uppercase font-semibold">Location</span>
                <span className="text-white font-medium">{event.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 uppercase font-semibold">Lead Instructor</span>
                <span className="text-[#009b9e] font-bold">{event.instructor}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-[#009b9e] font-bold uppercase tracking-wider block text-[10px]">
                  Prerequisites
                </span>
                <p className="text-gray-300">{event.prereqs}</p>
              </div>
              <div>
                <span className="text-[#009b9e] font-bold uppercase tracking-wider block text-[10px]">
                  Workshop Agenda
                </span>
                <p className="text-gray-300">{event.agenda}</p>
              </div>
              <div>
                <span className="text-[#009b9e] font-bold uppercase tracking-wider block text-[10px]">
                  Exclusive Perk
                </span>
                <p className="text-cyan-300 font-medium">{event.perks}</p>
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                onClick={onRegister}
                className="flex-1 bg-[#009b9e] hover:bg-[#00b3b6] text-black font-extrabold py-3 text-xs uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_#fff] cursor-pointer"
              >
                Register Now
              </button>
              <button
                onClick={onClose}
                className="px-6 bg-transparent border-2 border-white text-white font-extrabold text-xs uppercase tracking-wider cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
