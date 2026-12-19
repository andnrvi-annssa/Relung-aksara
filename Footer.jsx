import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__brand">RELUNG AKSARA</p>
          <p className="footer__tag">Tempat perasaan menemukan bahasa, kenangan menemukan rumah, dan cerita tetap hidup di antara kata-kata.</p>
        </div>
        <nav aria-label="Navigasi footer" className="footer__nav">
          <Link to="/">Home</Link>
          <Link to="/tentang">Tentang Penulis</Link>
          <Link to="/puisi">Puisi</Link>
          <Link to="/cerita-pendek">Cerita Pendek</Link>
          <Link to="/arsip">Arsip Karya</Link>
        </nav>
      </div>
      <p className="footer__line">Relung Aksara — Sebuah rumah bagi kata-kata yang ingin tetap hidup.</p>
      <p className="footer__copy">© 2026 Relung Aksara. All rights reserved.</p>
    </footer>
  )
}
