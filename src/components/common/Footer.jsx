import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { profile, socials } from '../../data'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'

export default function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className='px-4 md:px-6'>
      {pathname !== '/contact' && (
        <Reveal className='relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 md:px-14 md:py-16 text-center'>
          <div className='pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl' />
          <span className='relative font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-accent'>Get in touch</span>
          <h2 className='relative mt-4 text-3xl md:text-5xl font-bold tracking-tight'>
            Have a project in mind?<br className='hidden sm:block' /> <span className='text-gradient'>Let's build it together.</span>
          </h2>
          <p className='relative mx-auto mt-4 max-w-xl text-muted md:text-lg'>
            I'm happy to talk about new projects, full stack roles, or anything you're building.
          </p>
          <div className='relative mt-8 flex flex-wrap justify-center gap-3'>
            <Button to='/contact' icon='pi pi-arrow-right'>Contact me</Button>
            <Button href={socials.find(s => s.label === 'LinkedIn').link} variant='secondary' icon='pi pi-linkedin'>Connect on LinkedIn</Button>
          </div>
        </Reveal>
      )}

      <div className='mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-line py-8 text-sm text-subtle md:flex-row'>
        <span>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.</span>
        <div className='flex items-center gap-5'>
          <Link to='/#work' className='hover:text-fg transition-colors'>Work</Link>
          <Link to='/#about' className='hover:text-fg transition-colors'>About</Link>
          <Link to='/contact' className='hover:text-fg transition-colors'>Contact</Link>
          {socials.map(item => (
            <a key={item.label} href={item.link} target='_blank' rel='noreferrer' aria-label={item.label} className='hover:text-fg transition-colors'>
              <i className={item.icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
