import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight, Link2, Check } from 'lucide-react'
import { works, getWork, isPoem } from '../data/works.js'
import BookmarkButton from '../components/BookmarkButton.jsx'
import ReadingProgress from '../components/ReadingProgress.jsx'
import useTitle from '../hooks/useTitle.js'
import NotFound from './NotFound.jsx'

export default function WorkDetail() {
  const { id } = useParams()
  const work = getWork(id)
  const [copied, setCopied] = useState(false)
  useTitle(work ? work.title : 'Karya Tidak Ditemukan')
  if (!work) return <NotFound />

  const idx = works.findIndex((w) => w.id === id)
  const prev = works[idx - 1]
  const next = works[idx + 1]
  const poem = isPoem(work)
  // Bait/paragraf dipisah oleh baris kosong; baris di dalamnya dipertahankan apa adanya.
  const blocks = work.content.split(/\n[ \t]*\n/)

  const copyLink = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = url
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand('copy') } catch { /* abaikan */ }
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <ReadingProgress />
      <div className="reading">
        <Link to="/arsip" className="back"><ArrowLeft size={16} /> Kembali ke arsip</Link>
        <header className="reading__head">
          <p className="reading__type">{work.category}</p>
          <h1>{work.title}</h1>
          <div className="reading__tools">
            <BookmarkButton id={work.id} />
            <button type="button" className="btn btn--ghost btn--sm" onClick={copyLink}>
              {copied ? <Check size={16} /> : <Link2 size={16} />}
              <span>{copied ? 'Tautan disalin' : 'Salin tautan'}</span>
            </button>
          </div>
          <div className="orn" aria-hidden="true"><span /></div>
        </header>
        <article className={`reading__text ${poem ? 'is-poem' : 'is-story'}`}>
          {blocks.map((b, i) => <p key={i}>{b}</p>)}
        </article>
        <div className="orn orn--end" aria-hidden="true"><span /></div>
        <nav className="reading__nav" aria-label="Karya sebelumnya dan berikutnya">
          {prev ? (
            <Link to={`/karya/${prev.id}`} className="pn pn--prev"><ChevronLeft size={18} /><span><small>Sebelumnya</small>{prev.title}</span></Link>
          ) : <span />}
          {next ? (
            <Link to={`/karya/${next.id}`} className="pn pn--next"><span><small>Berikutnya</small>{next.title}</span><ChevronRight size={18} /></Link>
          ) : <span />}
        </nav>
      </div>
    </>
  )
}
