import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext({ theme: 'light', toggle: () => {} })

function readStored() {
  try {
    const saved = localStorage.getItem('ra-theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch { /* abaikan */ }
  return 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readStored)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('ra-theme', theme) } catch { /* abaikan */ }
  }, [theme])
  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
