function About() {
  return (
    <section id="o-nas" className="section">
      <div className="container">
        <div className="about-grid">
          <div>
            <div className="eyebrow reveal">— O nás</div>
            <div className="divider reveal"></div>
            <h2 className="about-title reveal">
              Instalatérský servis,<br />
              <span style={{ color: 'var(--accent)' }}>na kterého se spolehnete.</span>
            </h2>
            <p className="about-lead reveal">
              Pokud hledáte kvalitní instalatérské služby v Olomouci a celém
              Olomouckém kraji, rádi vám pomůžeme.
            </p>
            <div className="about-body">
              <p className="reveal">
                Naši instalatéři provádějí veškeré instalatérské práce, jako např.
                drobné bytové nebo domovní opravy, výměny, ale také rozsáhlé
                montáže a rekonstrukce.
              </p>
              <p className="reveal">
                Provádíme kompletní rekonstrukce vodovodních, odpadních nebo
                topných rozvodů s následnou kompletací radiátorů a zařizovacích
                předmětů v koupelně — vany, sprchové kouty, umyvadla, dřezy,
                myčky, pračky, WC, poličky, skříňky, zrcadla a mnoho dalších.
              </p>
            </div>
            <div className="about-pull reveal">
              „Levně, kvalitně, rychle v Olomouci a po celém Olomouckém kraji.“
            </div>
          </div>

          <aside className="about-card reveal">
            <div className="badge">
              <span className="dot"></span> Provozovatel
            </div>
            <div>
              <div className="owner-name">Matouš Hrdlička</div>
              <div className="owner-role">Instalatérský servis Olomouc</div>
            </div>
            <div className="stats">
              <div className="stat">
                <div className="label">Region</div>
                <div className="value">Olomouc + kraj</div>
              </div>
              <div className="stat">
                <div className="label">Otevírací doba</div>
                <div className="value">Po–Pá 7:00–17:00</div>
              </div>
              <div className="stat">
                <div className="label">Telefon</div>
                <div className="value">
                  <a href="tel:+420736629001">+420 736 629 001</a>
                </div>
              </div>
              <div className="stat">
                <div className="label">E-mail</div>
                <div className="value">
                  <a href="mailto:info@hrdlainstalservis.cz">info@hrdlainstalservis.cz</a>
                </div>
              </div>
            </div>
            <div className="ico-grid">
              <span className="chip">Voda</span>
              <span className="chip">Topení</span>
              <span className="chip">Plyn</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default About
