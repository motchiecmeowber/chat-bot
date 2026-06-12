import { useState } from "react"
import { Eye, EyeOff } from 'lucide-react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode
}

export function Input ({
  icon,
  type,
  className='',
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <div className={`relative flex items-center w-full bg-slate-50 border border-slate-200 rounded-lg focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all ${className}`}>
      {icon && (
        <div className="pl-3 text-slate-400 flex items-center justify-center">{icon}</div>
      )}

      <input type={inputType} className="w-full bg-transparent outline-none px-3 py-2.5 text-slate-700 placeholder:text-slate-400 [&::-ms-reveal]:hidden [&::-ms-clear]:hidden" {...props} />

      {isPassword && (
        <button type="button" onClick={() => setShowPassword(!showPassword)} className="pr-3 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none">
          {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
      )}
    </div>
  )
}