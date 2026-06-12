import { Sparkle } from "lucide-react";

export function Header() {
  return (
    <div className="flex flex-col items center mb-8">
      <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-3">
        <Sparkle className="text-white" size={28} />
      </div>

      <h1 className="text-2xl font-bold text-blue-600">Yeongie</h1>
    </div>
  )
}