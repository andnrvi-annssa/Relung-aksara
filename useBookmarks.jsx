import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const KEY = 'ra-bookmarks'
const BookmarkContext = createContext({ ids: [], has: () => false, toggle: () => {} })

function read() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v : []
  } catch { return [] }
}

export function BookmarkProvider({ children }) {
  const [ids, setIds] = useState(read)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(ids)) } catch { /* abaikan */ }
  }, [ids])
  const has = useCallback((id) => ids.includes(id), [ids])
  const toggle = useCallback(
    (id) => setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])),
    []
  )
  return <BookmarkContext.Provider value={{ ids, has, toggle }}>{children}</BookmarkContext.Provider>
}

export const useBookmarks = () => useContext(BookmarkContext)
