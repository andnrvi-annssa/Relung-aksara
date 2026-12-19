import ArchiveView from '../components/ArchiveView.jsx'
import useTitle from '../hooks/useTitle.js'

export default function Poems() {
  useTitle('Puisi')
  return <ArchiveView fixedCategory="Puisi" heading="Puisi" intro="Enam puisi tentang hujan, rindu, luka, dan pulang." />
}
