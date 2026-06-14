function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span>Hrdla <span className="accent-mark">·</span> Instalatérský servis</span>
          <span className="mark">Olomouc / Olomoucký kraj</span>
          <span className="desc">
            Voda, topení, plyn. Drobné bytové opravy i celkové rekonstrukce
            koupelen a topení.
          </span>
        </div>

        <div className="footer-col">
          <h4>Služby</h4>
          <ul>
            <li><a href="#sluzby">Rekonstrukce koupelny</a></li>
            <li><a href="#sluzby">Drobné bytové opravy</a></li>
            <li><a href="#sluzby">Topení a kotle</a></li>
            <li><a href="#sluzby">Podlahové topení</a></li>
            <li><a href="#sluzby">Zahradní zavlažování</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Kontakt</h4>
          <ul>
            <li><a href="tel:+420736629001">+420 736 629 001</a></li>
            <li><a href="mailto:info@hrdlainstalservis.cz">info@hrdlainstalservis.cz</a></li>
            <li><span>Po–Pá 7:00–17:00</span></li>
            <li><a href="#poptavka">Poptat práci</a></li>
          </ul>
        </div>
      </div>

      <div className="container">
        <div className="footer-bottom">
          <span className="legal">
            © {new Date().getFullYear()} Matouš Hrdlička — Instalatérský servis
            Olomouc · IČO via živnostenský rejstřík SMOL331259/2022.
          </span>
          <span className="legal">Levně, kvalitně, rychle.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
