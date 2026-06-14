function Navigation({ scrolled }) {
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">
          <span className="brand-mark">H</span>
          <span className="brand-text">
            <span>Hrdla</span>
            <span className="brand-sub">Instalatérský servis</span>
          </span>
        </a>
        <div className="nav-links">
          <a href="#o-nas">O nás</a>
          <a href="#sluzby">Služby</a>
          <a href="#postup">Postup</a>
          <a href="#cenik">Ceník</a>
          <a href="#poptavka">Poptávka</a>
          <a href="#kontakt">Kontakt</a>
        </div>
        <a href="tel:+420736629001" className="nav-cta">
          <span className="dot"></span>
          <span className="label-full">+420 736 629 001</span>
          <span className="label-mob">Volat</span>
        </a>
      </div>
    </nav>
  )
}

export default Navigation
