export function ChatWelcome() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8">
      {/* Big Orb */}
      <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-cyan-300 via-white to-pink-300 shadow-[inset_-6px_-8px_16px_rgba(0,0,0,0.06),inset_6px_8px_16px_rgba(255,255,255,0.9),0_16px_32px_-4px_rgba(59,130,246,0.15)] animate-[spin_15s_linear_infinite] mb-10">
        <div className="absolute top-4 left-6 w-8 h-4 bg-white/90 rounded-full blur-[1px] rotate-[-25deg]"></div>
        <div className="absolute bottom-3 right-5 w-6 h-3 bg-blue-200/40 rounded-full blur-[2px] rotate-[15deg]"></div>
      </div>
      
      <h2 className="text-3xl font-bold text-slate-800 mb-2">Welcome</h2>
      <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
        How Can I Assist You Today?
      </h3>
    </div>
  )
}