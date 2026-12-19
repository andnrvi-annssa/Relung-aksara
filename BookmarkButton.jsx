import { Bookmark, BookmarkCheck } from 'lucide-react'
import { useBookmarks } from '../hooks/useBookmarks.jsx'

export default function BookmarkButton({ id, compact = false }) {
  const { has, toggle } = useBookmarks()
  const saved = has(id)
  const Icon = saved ? BookmarkCheck : Bookmark
  return (
    <button
      type="button"
      className={compact ? 'icon-btn' : 'btn btn--ghost btn--sm'}
      onClick={() => toggle(id)}
      aria-pressed={saved}
      aria-label={saved ? 'Hapus dari simpanan' : 'Simpan karya'}
      title={saved ? 'Hapus dari simpanan' : 'Simpan karya'}
    >
      <Icon size={compact ? 18 : 16} />
      {!compact && <span>{saved ? 'Tersimpan' : 'Simpan'}</span>}
    </button>
  )
}
