interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export function Button({
  children,
  className='',
  ...props
}: ButtonProps) {
  return (
    <button className={`w-full bg-gradient-to-r from-blue-400 to-cyan-300 hover:opacity-90 text-white font-medium py-2.5 rounded-lg transition-all duration-200 active:scale-[0.98] shadow-md shadow-blue-500/20 ${className}`} {...props}>
      {children}
    </button>
  )
}