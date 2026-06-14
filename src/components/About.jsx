function About() {
  return (
    <section id="o-nas" className="section">
      <div className="container">
        <div className="about-text">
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
      </div>
    </section>
  )
}

export default About
