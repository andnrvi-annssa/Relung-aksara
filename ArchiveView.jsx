import { useMemo, useState } from 'react'
import { works } from '../data/works.js'
import SearchBar from './SearchBar.jsx'
import CategoryFilter from './CategoryFilter.jsx'
import WorkCard from './WorkCard.jsx'

export default function ArchiveView({ fixedCategory = null, heading, intro }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')
  const [sort, setSort] = useState('urutan')
  const active = fixedCategory || category

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    let out = works
      .map((w, i) => ({ w, i }))
      .filter(({ w }) => (active === 'Semua' || w.category === active) && w.title.toLowerCase().includes(q))
    if (sort === 'az') out = [...out].sort((a, b) => a.w.title.localeCompare(b.w.title, 'id'))
    if (sort === 'za') out = [...out].sort((a, b) => b.w.title.localeCompare(a.w.title, 'id'))
    return out
  }, [query, active, sort])

  return (
    <div className="page archive">
      <header className="page__head">
        <h1>{heading}</h1>
        <p>{intro}</p>
      </header>
      <div className="archive__bar">
        {!fixedCategory && <CategoryFilter value={category} onChange={setCategory} />}
        <SearchBar value={query} onChange={setQuery} />
        <label className="select">
          <span className="sr-only">Urutkan karya</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="urutan">Urutan karya</option>
            <option value="az">Judul A–Z</option>
            <option value="za">Judul Z–A</option>
          </select>
        </label>
      </div>
      <p className="archive__count" aria-live="polite">{list.length} karya</p>
      {list.length === 0 ? (
        <div className="empty">
          <p className="empty__title">Belum ada karya yang cocok.</p>
          <p>Coba kata kunci lain, atau hapus pencarian untuk melihat semua karya.</p>
        </div>
      ) : (
        <div className="grid">
          {list.map(({ w, i }) => <WorkCard key={w.id} work={w} index={i} />)}
        </div>
      )}
    </div>
  )
}
