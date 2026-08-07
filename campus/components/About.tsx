"use client";

export default function About() {
  return (
    <section id="about" className="w-full py-24 px-6 bg-[#020b0e] border-y-4 border-cyan-500/30">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-block bg-[#009b9e] text-black px-6 py-2 border-2 border-black font-black text-xl uppercase tracking-widest shadow-[4px_4px_0px_#fff] -rotate-2 hover:rotate-0 transition-transform cursor-default">
          About The Portal
        </div>
        
        <p className="text-xl md:text-3xl font-bold text-gray-200 leading-tight">
          Your official hub for all <span className="text-cyan-400">Spider-Verse</span> Campus Events and <span className="text-red-500">Multiverse</span> Gatherings.
        </p>
        
        <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Xplore26 is the premier portal for discovering and enrolling in elite campus events. Whether you're attending a tech expo at Oscorp or an agility seminar at the Daily Bugle, our platform ensures a seamless registration experience for every aspiring hero across the multiverse.
        </p>
      </div>
    </section>
  );
}
