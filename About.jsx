import { Link } from 'react-router-dom'
import useTitle from '../hooks/useTitle.js'

const paragraphs = [
  'Namaku Andini Revi Annissa Putri. Aku adalah seorang penulis yang percaya bahwa setiap kata memiliki tempat untuk menyimpan rasa, dan setiap cerita memiliki cara tersendiri untuk menemukan pembacanya.',
  'Perjalananku dalam dunia kepenulisan tumbuh dari ketertarikan pada cerita, perasaan, dan kehidupan manusia. Bagiku, menulis bukan hanya tentang menciptakan rangkaian kalimat yang indah, tetapi juga tentang mengabadikan sesuatu yang mungkin tak sempat diucapkan, sesuatu yang pernah dirasakan, atau sesuatu yang ingin dikenang.',
  'Aku telah menerbitkan karya dalam buku antologi dan mengikuti berbagai seleksi kepenulisan, termasuk Jejak Pena. Dari setiap proses itu, aku belajar bahwa menulis adalah perjalanan yang tidak selalu mudah, tetapi selalu memiliki sesuatu untuk diajarkan.',
  'Melalui puisi dan cerita pendek, aku banyak menuliskan tentang kehilangan, kerinduan, kasih sayang, perjuangan, penerimaan diri, serta harapan yang tetap tumbuh di tengah keadaan yang tidak selalu berpihak.',
  'Aku mungkin tidak selalu mampu menjelaskan segala sesuatu melalui percakapan, tetapi melalui tulisan, aku menemukan ruang untuk menyampaikan lebih banyak hal.',
  'Website ini adalah ruang kecil yang kubangun untuk menyimpan perjalanan itu. Sebuah rumah bagi kata-kata yang pernah kutulis, perasaan yang pernah kutitipkan, dan cerita-cerita yang ingin kubiarkan tetap hidup.',
  'Sebab, barangkali tubuh manusia akan melupakan banyak hal, tetapi kata-kata memiliki caranya sendiri untuk tetap abadi.',
]

function Portrait() {
  return (
    <svg viewBox="0 0 260 340" className="about__svg" role="img" aria-label="Ilustrasi buku terbuka, pena, dan ranting bunga kering sebagai pengganti foto penulis">
      <rect x="6" y="6" width="248" height="328" rx="120" ry="120" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".5" />
      <path d="M40 220c30-14 62-14 90 0c28-14 60-14 90 0v62c-30-14-62-14-90 0c-28-14-60-14-90 0z" fill="#FFFCF8" stroke="#4B302B" strokeWidth="2" />
      <path d="M130 220v62" stroke="#4B302B" strokeWidth="1.5" />
      <g stroke="#C8A6A0" strokeWidth="1.5" strokeLinecap="round">
        <path d="M58 238h56M58 250h50M58 262h54M146 238h56M146 250h48M146 262h54" />
      </g>
      <g stroke="#722F37" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M130 212C128 170 136 130 130 80" />
        <path d="M130 180c-18-8-24-24-20-40M130 150c16-8 22-22 18-36M130 120c-12-6-16-18-12-30" />
      </g>
      <circle cx="130" cy="76" r="7" fill="#C8A6A0" />
      <circle cx="110" cy="138" r="5" fill="#C8A6A0" />
      <circle cx="148" cy="112" r="5" fill="#C8A6A0" />
      <path d="M196 70l-34 70" stroke="#4B302B" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  )
}

export default function About() {
  useTitle('Tentang Penulis')
  return (
    <div className="page about">
      <header className="about__head">
        <div className="about__portrait"><Portrait /></div>
        <div>
          <h1>Andini Revi Annissa Putri</h1>
          <p className="about__role">Penulis puisi dan cerita pendek</p>
        </div>
      </header>
      <section className="about__body" aria-labelledby="journey">
        <h2 id="journey">Tentang Perjalanan Menulis</h2>
        {paragraphs.map((p, i) => (
          <p key={i} className={i === paragraphs.length - 1 ? 'about__last' : i === 0 ? 'about__first' : ''}>{p}</p>
        ))}
      </section>
      <div className="about__cta">
        <Link to="/arsip" className="btn btn--primary">Baca Karya</Link>
      </div>
    </div>
  )
}
