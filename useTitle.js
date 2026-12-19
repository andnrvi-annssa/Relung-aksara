import { useEffect } from 'react'

export const SITE_TITLE = 'Relung Aksara | Puisi, Cerita, dan Ruang Sastra Andini Revi Annissa Putri'

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Relung Aksara` : SITE_TITLE
  }, [title])
}
