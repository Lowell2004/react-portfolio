export default function Window({ title, tone = 'pink', className = '', children }) {
  return (
    <div className={`win ${className}`}>
      <div className={`win-bar win-bar--${tone}`}>
        <div className="win-dots" aria-hidden="true"><span /><span /><span /></div>
        <span className="win-title">{title}</span>
      </div>
      {children}
    </div>
  )
}