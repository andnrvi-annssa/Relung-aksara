import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Archive from './pages/Archive.jsx'
import Poems from './pages/Poems.jsx'
import Stories from './pages/Stories.jsx'
import WorkDetail from './pages/WorkDetail.jsx'
import Bookmarks from './pages/Bookmarks.jsx'
import NotFound from './pages/NotFound.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten</a>
      <ScrollToTop />
      <Navbar />
      <main id="konten">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/arsip" element={<Archive />} />
          <Route path="/puisi" element={<Poems />} />
          <Route path="/cerita-pendek" element={<Stories />} />
          <Route path="/karya/:id" element={<WorkDetail />} />
          <Route path="/simpan" element={<Bookmarks />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
