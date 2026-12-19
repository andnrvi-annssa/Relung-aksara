const options = ['Semua', 'Puisi', 'Cerita Pendek']

export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="tabs" role="tablist" aria-label="Filter jenis karya">
      {options.map((o) => (
        <button key={o} role="tab" aria-selected={value === o} className={value === o ? 'is-active' : ''} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  )
}
