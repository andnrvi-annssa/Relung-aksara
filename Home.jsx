import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import WorkCard from '../components/WorkCard.jsx'
import QuoteSection from '../components/QuoteSection.jsx'
import Reveal from '../components/Reveal.jsx'
import { works } from '../data/works.js'
import useTitle from '../hooks/useTitle.js'

export default function Home() {
  useTitle()
  const featured = works.map((w, i) => ({ w, i })).filter(({ w }) => w.featured)
  const poems = works.filter((w) => w.category === 'Puisi').length
  const stories = works.filter((w) => w.category === 'Cerita Pendek').length
  return (
    <>
      <Hero />
      <section className="section" aria-labelledby="featured-title">
        <h2 id="featured-title" className="section-title">Karya Pilihan</h2>
        <div className="grid">
          {featured.map(({ w, i }, k) => (
            <Reveal key={w.id} delay={k * 70}><WorkCard work={w} index={i} /></Reveal>
          ))}
        </div>
      </section>
      <section className="section" aria-labelledby="cat-title">
        <h2 id="cat-title" className="section-title">Dua Ruang untuk Dijelajahi</h2>
        <div className="cats">
          <Reveal><Link to="/puisi" className="cat">
            <span className="cat__name">Puisi</span>
            <span className="cat__meta">{poems} puisi</span>
            <span className="cat__text">Bait-bait pendek tentang hujan, rindu, dan segala yang sulit diucapkan.</span>
          </Link></Reveal>
          <Reveal delay={90}><Link to="/cerita-pendek" className="cat">
            <span className="cat__name">Cerita Pendek</span>
            <span className="cat__meta">{stories} cerita</span>
            <span className="cat__text">Kisah tentang keluarga, kehilangan, dan harapan yang tumbuh di tengah keadaan.</span>
          </Link></Reveal>
        </div>
      </section>
      <QuoteSection />
      <section className="closing">
        <Reveal>
          <p className="closing__text">Setiap kata menyimpan sesuatu yang pernah hidup.</p>
          <Link to="/arsip" className="btn btn--primary">Lihat Arsip Karya Lengkap</Link>
        </Reveal>
      </section>
    </>
  )
}
