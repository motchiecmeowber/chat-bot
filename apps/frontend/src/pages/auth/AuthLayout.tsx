import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-screen flex">
      {/* CỘT TRÁI: Branding & Orb (Được giữ nguyên không bị render lại) */}
      <div className="hidden lg:flex flex-col items-center justify-center w-1/2 bg-gradient-to-br from-blue-150 via-white to-cyan-50 relative overflow-hidden">
        <div className="relative w-48 h-48 rounded-full bg-gradient-to-tr from-cyan-300 via-white to-pink-300 shadow-[inset_-6px_-8px_16px_rgba(0,0,0,0.06),inset_6px_8px_16px_rgba(255,255,255,0.9),0_16px_32px_-4px_rgba(59,130,246,0.15)] animate-[spin_15s_linear_infinite] mb-12">
          <div className="absolute top-6 left-10 w-12 h-6 bg-white/90 rounded-full blur-[2px] rotate-[-25deg]"></div>
          <div className="absolute bottom-6 right-10 w-10 h-5 bg-blue-100/60 rounded-full blur-[3px] rotate-[15deg]"></div>
        </div>
         
        <h1 className="text-4xl font-bold text-slate-800 mb-4 tracking-tight">Yeongie</h1>
        <p className="text-slate-500 text-lg max-w-sm text-center leading-relaxed">
          Trải nghiệm sức mạnh của AI với không gian tối giản và tinh tế nhất.
        </p>

        <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl"></div>
      </div>

      {/* CỘT PHẢI: Login/Register */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 bg-white relative">
        <Outlet />
      </div>
    </div>
  )
}