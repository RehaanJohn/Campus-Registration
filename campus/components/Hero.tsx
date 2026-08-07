"use client";

import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { ComicBubble } from "../types";

type HeroProps = {
  bubbles: ComicBubble[];
  triggerThwip: () => void;
};

export default function Hero({ bubbles, triggerThwip }: HeroProps) {
  return (
    <header className="h-screen flex flex-col justify-between items-center text-center px-6 pt-24 pb-12 relative overflow-hidden">
      {/* Transparent Navbar (No logo circle) */}
      <nav className="w-full bg-transparent fixed top-0 left-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8 text-sm font-semibold tracking-wider uppercase text-gray-200">
            <a href="#" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#events" className="hover:text-cyan-400 transition-colors">Events</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
          
          <div className="flex items-center gap-4">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <button className="bg-[#009b9e] hover:bg-[#00b3b6] text-black font-extrabold px-6 py-2.5 rounded-none border-2 border-black shadow-[3px_3px_0px_#fff] transition-all transform active:translate-x-0.5 active:translate-y-0.5 text-sm uppercase tracking-wider cursor-pointer">
                  Sign In
                </button>
              </SignInButton>
            </Show>
            <Show when="signed-in">
              <UserButton appearance={{ elements: { userButtonAvatarBox: "w-10 h-10 border-2 border-cyan-400 shadow-[2px_2px_0px_#fff]" } }} />
            </Show>
          </div>
        </div>
      </nav>

      {/* Animated Floating Comic Bubbles */}
      {bubbles.map((b) => (
        <div
          key={b.id}
          style={{ top: `${b.y}%`, left: `${b.x}%`, transform: `rotate(${b.rotation}deg)` }}
          className={`absolute z-30 pointer-events-none px-4 py-2 border-4 border-black font-black text-2xl md:text-4xl shadow-[6px_6px_0px_#000] animate-bounce ${b.color}`}
        >
          {b.text}
        </div>
      ))}

      <div className="flex-1 flex flex-col justify-center items-center max-w-4xl relative z-10">
        {/* Comic Web Shooter Action Button */}
        <button
          onClick={triggerThwip}
          className="mb-8 px-6 py-2 bg-yellow-400 text-black border-4 border-black font-black text-sm uppercase tracking-widest shadow-[4px_4px_0px_#000] hover:scale-105 active:translate-x-1 active:translate-y-1 transition-all cursor-pointer flex items-center gap-2"
        >
          <span className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
          🕸️ CLICK FOR THWIP! WEB SOUND
        </button>

        <h1 className="text-6xl md:text-8xl font-black mb-8 drop-shadow-2xl tracking-tight leading-none text-white">
          Master Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-400 to-cyan-400">
            Spider-Verse
          </span> Skills
        </h1>
      </div>
    </header>
  );
}
