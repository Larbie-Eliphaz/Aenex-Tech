import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './Layout.css'

export default function Layout() {
  const { pathname } = useLocation()

  // Scroll to top on every page change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="layout">
      <a href="#main" className="layout__skip">Skip to content</a>
      <Navbar />
      <main id="main" className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}