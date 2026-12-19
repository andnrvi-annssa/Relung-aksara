import { Link } from 'react-router-dom'
import WorkCard from '../components/WorkCard.jsx'
import { works } from '../data/works.js'
import { useBookmarks } from '../hooks/useBookmarks.jsx'
import useTitle from '../hooks/useTitle.js'

export default function Bookmarks() {
  useTitle('Karya Tersimpan')
  const { ids } = useBookmarks()
  const saved = works.map((w, i) => ({ w, i })).filter(({ w }) => ids.includes(w.id))
  return (
    <div className="page archive">
      <header className="page__head">
        <h1>Karya Tersimpan</h1>
        <p>Karya yang kamu tandai disimpan di peramban ini.</p>
      </header>
      {saved.length === 0 ? (
        <div className="empty">
          <p className="empty__title">Belum ada karya yang disimpan.</p>
          <p>Tekan ikon penanda pada sebuah karya untuk menyimpannya di sini.</p>
          <Link to="/arsip" className="btn btn--primary">Jelajahi Karya</Link>
        </div>
      ) : (
        <div className="grid">{saved.map(({ w, i }) => <WorkCard key={w.id} work={w} index={i} />)}</div>
      )}
    </div>
  )
}
