export function Button({ children, className = '', variant = 'default' }) {
  const variants = {
    default: 'bg-sky-700 text-white hover:bg-sky-800',
    outline: 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
  }

  return (
    <button className={`transition-all duration-200 px-4 py-2 font-medium ${variants[variant]} ${className}`}>
      {children}
    </button>
  )
}