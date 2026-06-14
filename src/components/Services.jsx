const services = [
  {
    num: '01',
    icon: '/images/ico-rekonstrukce-koupelny.png',
    title: 'Rekonstrukce koupelny na klíč',
    desc: 'Kompletní realizace od demolice po dokončení — rozvody, obklady, zařizovací předměty.',
    tag: 'Voda',
  },
  {
    num: '02',
    icon: '/images/ico-drobne-bytove-opravy.png',
    title: 'Drobné bytové opravy',
    desc: 'Výměna baterií, sifonů, ventilů, oprava netěsností a běžných havárií.',
    tag: 'Voda',
  },
  {
    num: '03',
    glyph: '↻',
    title: 'Výměna radiátorů a příslušenství',
    desc: 'Montáž a výměna deskových i článkových radiátorů, hlavic a regulačních ventilů.',
    tag: 'Topení',
  },
  {
    num: '04',
    glyph: '⚙',
    title: 'Instalace myčky a pračky',
    desc: 'Napojení spotřebičů na vodu a odpad včetně úpravy přívodů a osazení uzávěrů.',
    tag: 'Voda',
  },
  {
    num: '05',
    glyph: '⌂',
    title: 'Celkové rekonstrukce bytů a domů',
    desc: 'Rozsáhlé montáže a rekonstrukce vodovodních, odpadních a topných rozvodů.',
    tag: 'Voda · Topení',
  },
  {
    num: '06',
    icon: '/images/ico-plynovy-kotel.png',
    title: 'Montáž plynového kotle',
    desc: 'Instalace závěsných i stacionárních kotlů, napojení rozvodů a odtahu.',
    tag: 'Plyn',
  },
  {
    num: '07',
    icon: '/images/ico-podlahove-topeni.png',
    title: 'Podlahové topení',
    desc: 'Návrh, instalace a proplach okruhů podlahového topení.',
    tag: 'Topení',
  },
  {
    num: '08',
    icon: '/images/ico-zahradni-zavlazovani.png',
    title: 'Zahradní zavlažování',
    desc: 'Návrh a realizace zavlažovacích systémů zahrad a trávníků.',
    tag: 'Voda',
  },
]

const categories = ['Voda', 'Topení', 'Plyn']

function Services() {
  return (
    <section id="sluzby" className="section section-alt">
      <div className="container">
        <div className="services-header">
          <div>
            <div className="eyebrow reveal">— Naše služby</div>
            <div className="divider reveal"></div>
            <h2 className="reveal">
              Kompletní záběr<br />v jednom týmu.
            </h2>
            <div className="category-strip reveal">
              {categories.map((c) => (
                <span key={c} className="category-chip">
                  <span className="ico"></span> {c}
                </span>
              ))}
            </div>
          </div>
          <p className="muted reveal" style={{ fontSize: '1rem', lineHeight: 1.7, maxWidth: '420px' }}>
            Od drobné opravy doma po kompletní rekonstrukci bytového jádra —
            vodovodní a odpadní rozvody, topenářské montáže i plynová instalace
            pod jednou střechou.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <article key={s.num} className="service-card reveal">
              <div className="service-icon">
                {s.icon ? (
                  <img src={s.icon} alt="" />
                ) : (
                  <span className="glyph">{s.glyph}</span>
                )}
              </div>
              <span className="service-number">{s.num}</span>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
              <span className="service-tag">{s.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
