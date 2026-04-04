import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import MovieDetail from './component/MovieDetail.jsx'
import WatchlistPage from './component/WatchlistPage.jsx'

import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GlobalProvider } from './context/GlobalContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GlobalProvider>
      <BrowserRouter>
        <Routes>
          {/* The Home Page */}
          <Route path="/" element={<App />} />
          
          {/* The Detail Page (Dynamic ID) */}
          <Route path="/movie/:id" element={<MovieDetail />} />
          
          {/* The Watchlist Page */}
          <Route path="/watchlist" element={<WatchlistPage />} />
        </Routes>
      </BrowserRouter>
    </GlobalProvider>
  </React.StrictMode>,
)