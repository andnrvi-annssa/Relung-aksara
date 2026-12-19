import { Link } from 'react-router-dom'

function HeroArt() {
  const drops = Array.from({ length: 16 }, (_, i) => i)
  return (
    <div className="hero__art" aria-hidden="true">
      <svg viewBox="0 0 320 400" role="img" aria-label="Ilustrasi jendela berhujan, bunga kering, dan buku terbuka">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C8A6A0" stopOpacity=".55" />
            <stop offset="1" stopColor="#E8DCCB" stopOpacity=".9" />
          </linearGradient>
          <clipPath id="pane"><path d="M70 330V130a90 90 0 0 1 180 0v200z" /></clipPath>
        </defs>
        <path d="M60 340V130a100 100 0 0 1 200 0v210z" fill="none" stroke="currentColor" strokeWidth="5" opacity=".75" />
        <path d="M70 330V130a90 90 0 0 1 180 0v200z" fill="url(#sky)" />
        <g clipPath="url(#pane)" stroke="#722F37" strokeWidth="1.4" strokeLinecap="round" opacity=".5">
          {drops.map((i) => (
            <line key={i} className="drop" x1={85 + i * 10.5} y1={40} x2={82 + i * 10.5} y2={58}
              style={{ animationDelay: `${(i % 7) * 0.45}s`, animationDuration: `${2.4 + (i % 4) * 0.5}s` }} />
          ))}
        </g>
        <path d="M160 40v290M70 200h180" stroke="currentColor" strokeWidth="3" opacity=".6" />
        <rect x="46" y="338" width="228" height="12" rx="3" fill="currentColor" opacity=".85" />
        <g transform="translate(212 336)" stroke="#722F37" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M0 0C-2-30 4-60 0-92" />
          <path d="M0-30c-14-6-18-18-16-30M0-52c12-6 16-18 14-28M0-70c-9-5-12-14-10-22" />
          <circle cx="0" cy="-96" r="5" fill="#C8A6A0" stroke="none" />
          <circle cx="-16" cy="-64" r="4" fill="#C8A6A0" stroke="none" />
          <circle cx="14" cy="-84" r="4" fill="#C8A6A0" stroke="none" />
        </g>
        <g transform="translate(86 336)">
          <path d="M0 0c16-8 34-8 48 0c14-8 32-8 48 0v-6c-16-8-34-8-48 0c-14-8-32-8-48 0z" fill="#FFFCF8" stroke="#4B302B" strokeWidth="1.5" />
          <path d="M48 0v-6" stroke="#4B302B" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <p className="hero__logo">RELUNG AKSARA</p>
        <h1 id="hero-title">Selamat Datang di Relung Aksara</h1>
        <p className="hero__sub">Tempat perasaan menemukan bahasa, kenangan menemukan rumah, dan cerita tetap hidup di antara kata-kata.</p>
        <div className="hero__cta">
          <Link to="/arsip" className="btn btn--primary">Jelajahi Karya</Link>
          <Link to="/tentang" className="btn btn--ghost">Tentang Penulis</Link>
        </div>
        <blockquote className="hero__quote">
          <span className="hero__quote-mark" aria-hidden="true">“</span>
          Barangkali tubuh manusia akan melupakan banyak hal, tetapi kata-kata memiliki caranya sendiri untuk tetap abadi.
        </blockquote>
      </div>
      <HeroArt />
    </section>
  )
}
