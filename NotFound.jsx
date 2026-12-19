import { Link } from 'react-router-dom'
import useTitle from '../hooks/useTitle.js'

export default function NotFound() {
  useTitle('Halaman Tidak Ditemukan')
  return (
    <div className="page empty empty--page">
      <h1>Halaman tidak ditemukan</h1>
      <p>Seperti kata yang belum sempat ditulis, halaman ini belum ada.</p>
      <Link to="/" className="btn btn--primary">Kembali ke Beranda</Link>
    </div>
  )
}
