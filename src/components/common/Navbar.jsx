import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { socials } from '../../data'

const sections = [
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const { pathname, hash } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // highlight the section currently in view
  useEffect(() => {
    if (!onHome) { setActiveId(''); return }
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    const watched = ['top', ...sections.map(s => s.id)].map(id => document.getElementById(id)).filter(Boolean)
    watched.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [onHome])

  useEffect(() => setMenuOpen(false), [pathname, hash])

  const linkClass = id =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
      activeId === id ? 'bg-surface-2 text-fg shadow-[inset_0_0_0_1px_var(--color-line)]' : 'text-muted hover:text-fg'
    }`

  return (
    <header className='fixed inset-x-0 top-0 z-50 px-4 pt-4'>
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 md:px-5 transition-all duration-500 ${
          scrolled || menuOpen
            ? 'border-line bg-bg/75 backdrop-blur-xl shadow-[0_10px_40px_-12px_rgba(0,0,0,0.7)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Link to='/#top' className='flex items-center gap-2.5' aria-label='Sumit Makker, back to top'>
          <span className='grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 font-mono text-sm font-bold text-bg'>SM</span>
          <span className='hidden sm:block font-semibold tracking-tight'>Sumit Makker</span>
        </Link>

        <div className='hidden md:flex items-center gap-1 rounded-full border border-line bg-surface/60 p-1'>
          {sections.map(s => (
            <Link key={s.id} to={`/#${s.id}`} className={linkClass(s.id)}>{s.label}</Link>
          ))}
        </div>

        <div className='hidden md:flex items-center gap-4'>
          {socials.map(item => (
            <a key={item.label} href={item.link} target='_blank' rel='noreferrer' aria-label={item.label} className='text-subtle transition-colors hover:text-fg'>
              <i className={item.icon} />
            </a>
          ))}
          <Link
            to='/contact'
            className={`ml-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${pathname === '/contact' ? 'bg-accent text-bg' : 'bg-fg text-bg hover:bg-white'}`}
          >
            Contact
          </Link>
        </div>

        <button
          className='md:hidden grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-fg'
          onClick={() => setMenuOpen(open => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <i className={`pi ${menuOpen ? 'pi-times' : 'pi-bars'}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className='md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-line bg-bg/95 p-3 backdrop-blur-xl'>
          {sections.map(s => (
            <Link key={s.id} to={`/#${s.id}`} className={`block rounded-xl px-4 py-3 text-base font-medium ${activeId === s.id ? 'bg-surface-2 text-fg' : 'text-muted'}`}>
              {s.label}
            </Link>
          ))}
          <Link to='/contact' className='mt-2 block rounded-xl bg-fg px-4 py-3 text-center font-semibold text-bg'>Contact</Link>
          <div className='mt-3 flex items-center justify-center gap-6 border-t border-line pt-4 pb-1'>
            {socials.map(item => (
              <a key={item.label} href={item.link} target='_blank' rel='noreferrer' aria-label={item.label} className='text-lg text-muted'>
                <i className={item.icon} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
