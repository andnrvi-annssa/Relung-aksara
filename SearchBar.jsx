import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <label className="search">
      <Search size={17} aria-hidden="true" />
      <span className="sr-only">Cari karya berdasarkan judul</span>
      <input type="search" placeholder="Cari judul karya…" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}
