import ArchiveView from '../components/ArchiveView.jsx'
import useTitle from '../hooks/useTitle.js'

export default function Stories() {
  useTitle('Cerita Pendek')
  return <ArchiveView fixedCategory="Cerita Pendek" heading="Cerita Pendek" intro="Tiga cerita tentang keluarga, kehilangan, dan harapan yang tetap tumbuh." />
}
