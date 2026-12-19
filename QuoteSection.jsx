import { Link } from 'react-router-dom'
import { quotes } from '../data/quotes.js'
import { getWork } from '../data/works.js'
import Reveal from './Reveal.jsx'

export default function QuoteSection() {
  return (
    <section className="quotes" aria-labelledby="quotes-title">
      <h2 id="quotes-title" className="section-title">Potongan Kata</h2>
      <div className="quotes__grid">
        {quotes.slice(0, 4).map((q, i) => {
          const w = getWork(q.workId)
          return (
            <Reveal key={q.workId} delay={i * 80}>
              <figure className="quote">
                <blockquote>{q.text}</blockquote>
                <figcaption><Link to={`/karya/${w.id}`}>— {w.title}</Link></figcaption>
              </figure>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
