export function Logo({
  className=''
}: {
  className?: string
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Orb */}
      <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-300 via-white to-pink-300 shadow-[inset_-3px_-3px_8px_rgba(0,0,0,0.06),inset_3px_3px_8px_rgba(255,255,255,0.9),0_4px_8px_-2px_rgba(59,130,246,0.15)] flex-shrink-0">
        {/* Highlight */}
        <div className="absolute top-1 left-2 w-3 h-2 bg-white/80 rounded-full blur-[0.5px] rotate-[-20deg]"></div>
      </div>

      {/* Name */}
      <h1 className="text-xl font-bold text-slate-800 tracking-tight">Yeongie</h1>
    </div>
  )
}