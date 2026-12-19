// Satu sumber data untuk seluruh karya.
// Naskah asli disimpan apa adanya di folder ./texts (satu berkas .txt per karya)
// dan dimuat sebagai teks mentah, sehingga baris, bait, dan paragraf tidak berubah.
import abadi from './texts/abadi-dalam-derasnya-rintik.txt?raw'
import pelukLara from './texts/ku-peluk-lara.txt?raw'
import hening from './texts/hening.txt?raw'
import rahasia from './texts/rahasia-semesta.txt?raw'
import gema from './texts/gema-dari-palung-sukma.txt?raw'
import relungRasa from './texts/relung-rasa.txt?raw'
import sepatuRoda from './texts/sepatu-roda-di-tengah-hujan.txt?raw'
import takPerluSempurna from './texts/tak-perlu-sempurna.txt?raw'
import langkah from './texts/langkah-di-bumi-parahyangan.txt?raw'

// Hanya karakter penanda arah tulisan (U+200E) yang disaring; kata dan tanda baca tidak diubah.
const clean = (t) => t.replace(/\u200e/g, '').replace(/\r\n/g, '\n').replace(/\s+$/, '')

export const works = [
  { id: 'abadi-dalam-derasnya-rintik', title: 'Abadi dalam Derasnya Rintik', category: 'Puisi',
    description: 'Puisi tentang hujan, pertemuan, kenangan, dan kehilangan.', featured: true, content: clean(abadi) },
  { id: 'ku-peluk-lara', title: 'Ku Peluk Lara', category: 'Puisi',
    description: 'Puisi tentang duka yang dipeluk dan perih yang tak dihindari.', featured: false, content: clean(pelukLara) },
  { id: 'hening', title: 'Hening', category: 'Puisi',
    description: 'Puisi tentang hujan, keheningan, dan perjalanan pulang.', featured: true, content: clean(hening) },
  { id: 'rahasia-semesta', title: 'Rahasia Semesta', category: 'Puisi',
    description: 'Puisi tentang memuja dalam sunyi dan rindu yang tak reda.', featured: false, content: clean(rahasia) },
  { id: 'gema-dari-palung-sukma', title: 'Gema dari Palung Sukma', category: 'Puisi',
    description: 'Puisi tentang tatap, aksara, dan segala yang tak terucap.', featured: false, content: clean(gema) },
  { id: 'relung-rasa', title: 'Relung Rasa', category: 'Puisi',
    description: 'Puisi tentang rindu yang tumbuh menjadi keberanian.', featured: false, content: clean(relungRasa) },
  { id: 'sepatu-roda-di-tengah-hujan', title: 'Sepatu Roda di Tengah Hujan', category: 'Cerita Pendek',
    description: 'Cerita tentang hujan, sepatu roda, dan kenangan masa kecil bersama Ayah dan Mama.', featured: true, content: clean(sepatuRoda) },
  { id: 'tak-perlu-sempurna', title: 'Tak Perlu Sempurna', category: 'Cerita Pendek',
    description: 'Cerita tentang Nayra dan Fano, luka, penerimaan diri, dan harapan.', featured: true, content: clean(takPerluSempurna) },
  { id: 'langkah-di-bumi-parahyangan', title: 'Langkah di Bumi Parahyangan', category: 'Cerita Pendek',
    description: 'Cerita tentang Luna, mimpi menjadi dokter, kehilangan, dan tekad yang tak padam.', featured: false, content: clean(langkah) },
]

export const getWork = (id) => works.find((w) => w.id === id)
export const isPoem = (w) => w.category === 'Puisi'
