import { useState } from 'react'

function Booking() {
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="poptavka" className="section section-deep booking">
      <div className="container">
        <div className="booking-content">
          <div className="booking-intro">
            <div className="eyebrow reveal">— Poptávka prací</div>
            <div className="divider reveal"></div>
            <h2 className="reveal">
              Napište nám,<br />ozveme se obratem.
            </h2>
            <p className="booking-lead reveal">
              Stačí pár vět o tom, co potřebujete. Domluvíme termín návštěvy a
              zdarma vám připravíme přesnou cenovou nabídku.
            </p>
            <div className="booking-meta reveal">
              <div className="booking-meta-row">
                <span className="ico">☎</span>
                <a href="tel:+420736629001">+420 736 629 001</a>
              </div>
              <div className="booking-meta-row">
                <span className="ico">@</span>
                <a href="mailto:info@hrdlainstalservis.cz">info@hrdlainstalservis.cz</a>
              </div>
              <div className="booking-meta-row">
                <span className="ico">⌚</span>
                <span>Po–Pá 7:00–17:00</span>
              </div>
              <div className="booking-meta-row">
                <span className="ico">IG</span>
                <span>instalatersky_servis_olomouc</span>
              </div>
            </div>
          </div>

          <form className="booking-form reveal" onSubmit={onSubmit}>
            <h3>Objednávka prací</h3>
            <p className="form-sub">Vyplňte krátký formulář — ozveme se obvykle do 24 hodin.</p>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="jmeno">Jméno</label>
                <input id="jmeno" name="jmeno" type="text" required placeholder="Jan Novák" />
              </div>
              <div className="form-field">
                <label htmlFor="telefon">Telefon</label>
                <input id="telefon" name="telefon" type="tel" required placeholder="+420 …" />
              </div>
              <div className="form-field">
                <label htmlFor="email">E-mail</label>
                <input id="email" name="email" type="email" required placeholder="vy@vase-domena.cz" />
              </div>
              <div className="form-field">
                <label htmlFor="adresa">Adresa</label>
                <input id="adresa" name="adresa" type="text" placeholder="Ulice, město" />
              </div>
              <div className="form-field full">
                <label htmlFor="zprava">Co potřebujete?</label>
                <textarea id="zprava" name="zprava" required placeholder="Popište práci, prostor a termín…" />
              </div>
              <label className="form-gdpr">
                <input type="checkbox" required />
                <span>
                  Souhlasím se zpracováním osobních údajů pro účely vyřízení této
                  poptávky.
                </span>
              </label>
              {submitted ? (
                <div className="form-success">
                  Děkujeme — poptávku jsme přijali. Ozveme se obratem.
                </div>
              ) : (
                <button type="submit" className="form-submit">
                  Odeslat poptávku <span className="arrow">→</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Booking
