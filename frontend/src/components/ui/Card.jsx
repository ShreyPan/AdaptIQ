export default function Card({
  children,
  className = '',
  hover = false,
  padding = 'p-6',
  animate = false,
  ...props
}) {
  return (
    <div
      className={`bg-surface-400/40 border border-surface-200/30 rounded-xl backdrop-blur-sm ${padding} ${
        hover
          ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/5 hover:border-surface-200/50'
          : ''
      } ${animate ? 'animate-slide-up' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`text-lg font-semibold text-surface-50 ${className}`}>
      {children}
    </h3>
  );
}
