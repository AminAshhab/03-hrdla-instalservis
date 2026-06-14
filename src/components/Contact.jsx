function Contact() {
  return (
    <section id="kontakt" className="section">
      <div className="container">
        <div className="services-header">
          <div>
            <div className="eyebrow reveal">— Kontakt</div>
            <div className="divider reveal"></div>
            <h2 className="reveal">Olomouc + celý<br />Olomoucký kraj.</h2>
          </div>
          <p className="muted reveal" style={{ fontSize: '1rem', lineHeight: 1.7, maxWidth: '420px' }}>
            Pracujeme v Olomouci a celém Olomouckém kraji. Doprava po Olomouci
            150 Kč, mimo Olomouc 10 Kč/km.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-list reveal">
            <a href="tel:+420736629001" className="contact-row">
              <span className="ico">☎</span>
              <div>
                <div className="label">Telefon</div>
                <div className="value">+420 736 629 001</div>
              </div>
              <span className="arrow">→</span>
            </a>
            <a href="mailto:info@hrdlainstalservis.cz" className="contact-row">
              <span className="ico">@</span>
              <div>
                <div className="label">E-mail</div>
                <div className="value">info@hrdlainstalservis.cz</div>
              </div>
              <span className="arrow">→</span>
            </a>
            <div className="contact-row">
              <span className="ico">IG</span>
              <div>
                <div className="label">Instagram</div>
                <div className="value">instalatersky_servis_olomouc</div>
              </div>
              <span className="arrow">→</span>
            </div>
            <div className="contact-row">
              <span className="ico">⌖</span>
              <div>
                <div className="label">Region</div>
                <div className="value">Olomouc · Olomoucký kraj</div>
              </div>
              <span className="arrow">→</span>
            </div>
          </div>

          <aside className="contact-info reveal">
            <div className="contact-info-block">
              <div className="label">Provozovatel</div>
              <div className="value">Matouš Hrdlička</div>
              <div className="meta">
                Zápis do živnostenského rejstříku: živnostenský úřad v Olomouci,
                č.j. SMOL331259/2022/OZIVN/RGR/Mur (ze dne 23. 8. 2022).
              </div>
            </div>
            <div className="contact-info-block contact-hours">
              <div className="label">Otevírací doba</div>
              <div className="row">
                <span className="day">Pondělí – Pátek</span>
                <span className="status">7:00 – 17:00</span>
              </div>
              <div className="row closed">
                <span className="day">Sobota – Neděle</span>
                <span className="status">Pohotovost na vyžádání</span>
              </div>
            </div>
            <div className="contact-info-block">
              <div className="label">Příplatek</div>
              <div className="value">Víkendová pohotovost 900 Kč</div>
              <div className="meta">Výjezd mimo pracovní dobu po dohodě.</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Contact
