const links = [
  ['About', '#about'],
  ['Featured', '#featured'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Links', '#links'],
]

export default function AppNavbar() {
  return (
    <header className="rt-nav">
      <div className="rt-nav-inner">
        <a href="#hero" className="rt-logo" aria-label="Back to top">JLP</a>
        <nav aria-label="Main">
          <ul>
            {links.map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}