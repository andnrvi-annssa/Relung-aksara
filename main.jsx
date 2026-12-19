import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ThemeProvider } from './hooks/useTheme.jsx'
import { BookmarkProvider } from './hooks/useBookmarks.jsx'
import './styles/global.css'
import './styles/home.css'
import './styles/archive.css'
import './styles/reading.css'
import './styles/about.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <BookmarkProvider>
          <App />
        </BookmarkProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
)
