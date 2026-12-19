import ArchiveView from '../components/ArchiveView.jsx'
import useTitle from '../hooks/useTitle.js'

export default function Archive() {
  useTitle('Arsip Karya')
  return <ArchiveView heading="Arsip Karya" intro="Seluruh puisi dan cerita pendek, tersimpan di satu rumah." />
}
