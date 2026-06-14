function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-text">
            <div className="hero-eyebrow reveal-instant">
              <span className="dot"></span>
              <span className="eyebrow">Olomouc · Olomoucký kraj</span>
            </div>
            <h1>
              <span className="line line-1">Voda. Topení. Plyn.</span>
              <span className="line line-2 accent-block">Bytový servis bez starostí.</span>
            </h1>
            <p className="hero-sub reveal-instant">
              Drobné bytové opravy i celkové rekonstrukce, výměny radiátorů,
              montáže plynových kotlů a podlahového topení. Levně, kvalitně, rychle
              v Olomouci a celém Olomouckém kraji.
            </p>
            <div className="hero-actions reveal-instant">
              <a href="#poptavka" className="btn btn-primary">
                Poptat práci <span className="arrow">→</span>
              </a>
              <a href="#cenik" className="btn btn-ghost">
                Zobrazit ceník
              </a>
            </div>
            <div className="hero-meta reveal-instant">
              <div className="hero-meta-item">
                <div className="label">Telefon</div>
                <div className="value">
                  <a href="tel:+420736629001">+420 736 629 001</a>
                </div>
              </div>
              <div className="hero-meta-item">
                <div className="label">Provozní doba</div>
                <div className="value">Po–Pá 7:00–17:00</div>
              </div>
            </div>
          </div>

          <figure className="hero-visual reveal-instant">
            <div className="hero-visual-frame">
              <div className="hero-visual-tags">
                <span className="hero-visual-tag">Voda</span>
                <span className="hero-visual-tag">Topení</span>
                <span className="hero-visual-tag">Plyn</span>
              </div>
              <div className="hero-visual-graphic">
                <div className="badge">
                  <span className="label-up">Servis</span>
                  <span className="big">Hrdla</span>
                  <span className="sub">Olomouc · od 2022</span>
                </div>
              </div>
              <div className="hero-visual-badge">
                <div className="label">Region</div>
                <div className="value">Olomouc + okolí</div>
              </div>
            </div>
          </figure>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <span className="line"></span>
      </div>
    </section>
  )
}

export default Hero
