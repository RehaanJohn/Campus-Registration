"use client";

import { EventItem } from "../types";

type EventsProps = {
  events: EventItem[];
  onRegister: (event: EventItem) => void;
  onDescription: (event: EventItem) => void;
};

export default function Events({ events, onRegister, onDescription }: EventsProps) {
  return (
    <section id="events" className="w-full min-h-screen py-24 px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Upcoming Events</h2>
          </div>
        </div>

        {/* REFERENCE IMAGE STYLED CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-[#041318] border-2 border-cyan-500/40 rounded-none overflow-hidden flex flex-col justify-between shadow-[0_0_20px_rgba(0,155,158,0.15)] hover:shadow-[0_0_30px_rgba(0,155,158,0.35)] hover:border-cyan-400 transition-all duration-300 group"
            >
              {/* Top Teal Header Bar */}
              <div className="bg-[#009b9e] text-black px-4 py-2 flex justify-between items-center border-b-2 border-black font-extrabold tracking-widest text-xs uppercase">
                <span>{event.dimension}</span>
                <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center p-0.5">
                  <svg className="w-3.5 h-3.5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                  </svg>
                </div>
              </div>

              {/* Main Picture Frame */}
              <div className="p-3 bg-[#030e12] flex-1 flex flex-col justify-between">
                <div className="relative border-2 border-cyan-500/30 overflow-hidden h-[340px]">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Comic Style Tilted Sticker Title (Bottom Left) */}
                  <div className="absolute bottom-3 left-3 -rotate-2 transform transition-transform group-hover:rotate-0">
                    <div className="bg-[#fff9e6] text-black border-2 border-black px-3 py-1.5 shadow-[3px_3px_0px_#000]">
                      <span className="font-black text-lg md:text-xl uppercase tracking-wider text-black block leading-none">
                        {event.stickerTitle}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons (Below Picture) */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {/* REGISTER BUTTON */}
                  <button
                    onClick={() => onRegister(event)}
                    className="bg-[#009b9e] hover:bg-[#00b3b6] text-black font-extrabold py-3 px-2 text-xs uppercase tracking-wider border-2 border-black shadow-[2px_2px_0px_#fff] transition-all transform active:translate-x-0.5 active:translate-y-0.5 text-center cursor-pointer"
                  >
                    Register
                  </button>

                  {/* DESCRIPTION BUTTON */}
                  <button
                    onClick={() => onDescription(event)}
                    className="bg-[#071922] hover:bg-[#0c2431] text-white border-2 border-white font-extrabold py-3 px-2 text-xs uppercase tracking-wider transition-all transform active:translate-x-0.5 active:translate-y-0.5 text-center cursor-pointer"
                  >
                    Description
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
