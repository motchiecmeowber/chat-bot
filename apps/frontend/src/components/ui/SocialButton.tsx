interface SocialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode
  children: React.ReactNode
}

export function SocialButton({
  icon,
  children,
  className='',
  ...props
}: SocialButtonProps) {
  return (
    <button className={`flex items-center justify-center gap-2 w-full border border-slate-200 rounded-lg py-2.5 hover:bg-slate-50 active:bg-slate-100 active:scale-[0.98] transition-all duration-200 font-medium text-slate-600 bg-white ${className}`} {...props}>
      {icon}
      {children}
    </button>
  )
}