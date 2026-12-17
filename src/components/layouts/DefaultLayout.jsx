import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../common/Navbar'
import Footer from '../common/Footer'

export default function DefaultLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // wait a frame so the page has rendered before scrolling to the section
      const id = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
      return () => clearTimeout(id)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className='relative min-h-screen overflow-x-clip'>
      <div className='bg-grid pointer-events-none absolute inset-x-0 top-0 h-[720px]' />
      <div className='pointer-events-none absolute left-1/2 top-[-220px] h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]' />

      <Navbar />
      <main className='relative mx-auto max-w-6xl px-4 md:px-6 pt-32 md:pt-40 pb-20 md:pb-28'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
