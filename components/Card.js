export function Card({ children, className = '' }) {
  return (
    <div className={`bg-surface border border-border rounded-xl shadow-lg ${className}`}>
      {children}
    </div>
  )
}
