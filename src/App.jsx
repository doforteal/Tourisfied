import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Homepage from './components/Homepage'
import CityPage from './components/CityPage'
import Admin from './admin/Admin'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/city/:city" element={<CityPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Homepage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
