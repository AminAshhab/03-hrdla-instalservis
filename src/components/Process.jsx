const steps = [
  {
    num: '01',
    title: 'Poptávka',
    desc: 'Napište přes formulář nebo zavolejte. Stačí pár vět o tom, co potřebujete.',
  },
  {
    num: '02',
    title: 'Návštěva + cenová nabídka',
    desc: 'Dohodneme se na návštěvě, na místě posoudíme stav a zdarma vám předložíme přesnou cenovou nabídku.',
  },
  {
    num: '03',
    title: 'Realizace',
    desc: 'Domluvíme termín a práci odvedeme — levně, kvalitně, rychle.',
  },
]

function Process() {
  return (
    <section id="postup" className="section">
      <div className="container">
        <div className="services-header">
          <div>
            <div className="eyebrow reveal">— Jak to funguje</div>
            <div className="divider reveal"></div>
            <h2 className="reveal">Tři kroky od poptávky<br />k hotovému dílu.</h2>
          </div>
          <p className="muted reveal" style={{ fontSize: '1rem', lineHeight: 1.7, maxWidth: '420px' }}>
            U rozsáhlejších zakázek doporučujeme osobní návštěvu — instalatér
            posoudí konkrétní stav a předloží přesnou nabídku zdarma.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((s) => (
            <article key={s.num} className="process-step reveal">
              <div className="process-num">Krok {s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
