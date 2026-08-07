"use client";

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-black py-12 px-6 border-t-8 border-red-600">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-black uppercase text-white tracking-widest mb-1">Spider-Verse</h2>
          <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">Campus Event Registration</p>
        </div>
        
        <div className="flex gap-4">
          <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold hover:bg-white hover:text-black transition-colors cursor-pointer text-white">
            X
          </div>
          <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center font-bold hover:bg-white hover:text-black transition-colors cursor-pointer text-white">
            IG
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t-2 border-white/10 text-center text-xs font-bold text-gray-600 tracking-widest uppercase">
        © 2026 Spider-Verse Xplore26. Earth-616.
      </div>
    </footer>
  );
}
