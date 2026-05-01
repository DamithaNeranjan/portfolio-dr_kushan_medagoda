export function Badge({ children, className = '', variant = 'default' }) {
  const variants = {
    default: 'bg-sky-700 text-white',
    secondary: 'bg-slate-100 text-slate-700',
  }

  return (
    <span className={`inline-flex items-center ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}