import { Link } from 'react-router-dom'
import { Feather, BookOpen } from 'lucide-react'
import { isPoem } from '../data/works.js'
import BookmarkButton from './BookmarkButton.jsx'

export default function WorkCard({ work, index = 0 }) {
  const poem = isPoem(work)
  const Icon = poem ? Feather : BookOpen
  return (
    <article className={`card ${poem ? 'card--poem' : 'card--story'}`}>
      <Link to={`/karya/${work.id}`} className="card__cover" aria-hidden="true" tabIndex={-1}>
        <Icon size={30} strokeWidth={1.2} />
        <span className="card__no">{String(index + 1).padStart(2, '0')}</span>
      </Link>
      <div className="card__body">
        <p className="card__type">{work.category}</p>
        <h3 className="card__title"><Link to={`/karya/${work.id}`}>{work.title}</Link></h3>
        <p className="card__desc">{work.description}</p>
        <div className="card__foot">
          <Link to={`/karya/${work.id}`} className="card__read">Baca Karya →</Link>
          <BookmarkButton id={work.id} compact />
        </div>
      </div>
    </article>
  )
}
