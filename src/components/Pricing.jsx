const groups = [
  {
    label: 'Hodinová sazba a doprava',
    ico: 'A',
    items: [
      { name: 'Hodinová sazba technika', detail: 'Mimo práce vypsané níže', price: '390 Kč / hod' },
      { name: 'Víkendový příplatek / pohotovost', detail: 'Výjezd mimo pracovní dobu', price: '900 Kč' },
      { name: 'Doprava po Olomouci', price: '150 Kč' },
      { name: 'Doprava mimo Olomouc', price: '10 Kč / km' },
    ],
  },
  {
    label: 'Voda — baterie, umyvadla, WC',
    ico: 'V',
    items: [
      { name: 'Montáž / výměna vodovodní baterie', price: '500 Kč' },
      { name: 'Montáž / výměna umyvadla', price: '600 Kč' },
      { name: 'Montáž / výměna odpadního sifonu', detail: 'Dřez / umyvadlo', price: '350 Kč' },
      { name: 'Výměna WC', price: '700 Kč' },
      { name: 'Výměna ventilu a kohoutu', price: '200 – 500 Kč' },
    ],
  },
  {
    label: 'Topení',
    ico: 'T',
    items: [
      { name: 'Montáž / výměna deskového radiátoru', price: '1 990 Kč' },
      { name: 'Montáž / výměna závěsného kotle', detail: 'Dle situace a rozsahu', price: 'individuálně' },
      { name: 'Podlahové topení', detail: 'Dle situace a rozsahu', price: 'individuálně' },
      {
        name: 'Čištění a proplach topných rozvodů, podlahového topení a radiátorů',
        detail: 'Proplachovací kompresor — dle počtu okruhů a metrů',
        price: 'individuálně',
      },
    ],
  },
  {
    label: 'Kanalizace a odpady',
    ico: 'K',
    items: [
      { name: 'Čištění odpadního sifonu', detail: 'Dřez / umyvadlo / sprchový kout', price: '300 Kč' },
      { name: 'Čištění domovních odpadů', price: '150 Kč / m' },
      {
        name: 'Čištění kanalizace, ležatých odpadů, frézování, proplach tlakovou vodou',
        price: '200 Kč / m',
      },
      { name: 'Revize kanalizace kamerou', price: '100 Kč / m' },
      { name: 'Výměna čerpadla pro tlakovou kanalizaci', price: '5 000 – 10 000 Kč' },
    ],
  },
  {
    label: 'Větší zakázky',
    ico: 'R',
    items: [
      {
        name: 'Bytové domovní jádro — kompletní rozvody vody a odpadu',
        detail: 'Dle rozsahu a náročnosti montáže',
        price: '15 000 – 25 000 Kč',
      },
      { name: 'Zavlažovací systém', detail: 'Návrh + realizace', price: 'individuálně' },
      { name: 'Rekonstrukce koupelny na klíč', price: 'individuálně' },
    ],
  },
]

function Pricing() {
  return (
    <section id="cenik" className="section">
      <div className="container">
        <div className="pricing-header">
          <div>
            <div className="eyebrow reveal">— Ceník</div>
            <div className="divider reveal"></div>
            <h2 className="reveal">
              Transparentní ceny<br />za standardní úkony.
            </h2>
          </div>
          <p className="muted reveal" style={{ fontSize: '1rem', lineHeight: 1.7, maxWidth: '420px' }}>
            Ceny jsou orientační — u rozsáhlejších zakázek vždy vypracujeme
            přesné nacenění zdarma a v ceně není zahrnut materiál.
          </p>
        </div>

        {groups.map((g) => (
          <div key={g.label} className="pricing-group reveal">
            <div className="pricing-group-label">
              <span className="ico">{g.ico}</span>
              <span className="text">{g.label}</span>
            </div>
            <div className="pricing-list">
              {g.items.map((it) => (
                <div key={it.name} className="pricing-row">
                  <div className="pricing-row-main">
                    <span className="pricing-name">{it.name}</span>
                    {it.detail && <span className="pricing-detail">{it.detail}</span>}
                  </div>
                  <span className="pricing-dots"></span>
                  <span className="pricing-price">{it.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="pricing-notes reveal">
          <ul>
            <li>V cenách není zahrnut materiál.</li>
            <li>Ceník je orientační — u většiny zakázek vypracujeme přesné nacenění.</li>
            <li>U rozsáhlejších zakázek poskytujeme slevu 10–20 %.</li>
            <li>
              Doporučujeme se dohodnout na návštěvě instalatéra, který na místě
              posoudí konkrétní stav a předloží přesnou cenovou nabídku zdarma.
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Pricing
