import React, { useState } from 'react'
import { profile, socials } from '../data'
import CustomInput from '../components/ui/CustomInput'
import Reveal from '../components/ui/Reveal'
import usePageMeta from '../hooks/usePageMeta'

export default function Contact() {
  usePageMeta({
    title: 'Contact Sumit Makker · Full Stack Developer',
    description: 'Get in touch with Sumit Makker, full stack developer, about projects, roles or collaborations.',
    path: '/contact',
  })

  const [contactInfo, setContactInfo] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const update = field => e => setContactInfo({ ...contactInfo, [field]: e.target.value })

  const openEmailApp = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${contactInfo.name}`)
    const body = encodeURIComponent(`${contactInfo.message}\n\n${contactInfo.name}\n${contactInfo.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const form = e.currentTarget

    // no key configured yet: hand the message to the visitor's email app
    if (!profile.web3formsKey) {
      openEmailApp()
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      // FormData keeps this a "simple" request (no CORS preflight), as Web3Forms recommends
      const payload = new FormData()
      payload.append('access_key', profile.web3formsKey)
      payload.append('subject', `New portfolio message from ${contactInfo.name}`)
      payload.append('from_name', 'Portfolio contact form')
      payload.append('name', contactInfo.name)
      payload.append('email', contactInfo.email)
      payload.append('replyto', contactInfo.email)
      payload.append('message', contactInfo.message)
      if (form.botcheck.checked) payload.append('botcheck', 'on')

      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: payload })
      const data = await res.json()
      if (!res.ok || !data.success) throw new Error(data.message || 'Request failed')
      setStatus('sent')
      setContactInfo({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const channels = [
    { label: 'Email', value: profile.email, icon: 'pi pi-envelope', link: `mailto:${profile.email}` },
    ...socials.map(s => ({ label: s.label, value: s.link.replace(/^https:\/\/(www\.)?/, ''), icon: s.icon, link: s.link })),
  ]

  return (
    <div className='grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16'>
      <div>
        <Reveal>
          <span className='font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-accent'>Contact</span>
          <h1 className='mt-3 text-4xl md:text-6xl font-extrabold tracking-[-0.03em]'>Let's build <span className='text-gradient'>something great.</span></h1>
          <p className='mt-5 max-w-lg text-lg leading-relaxed text-muted'>
            Have a project, a role or just a question? Send a message and I'll get back to you as soon as I can.
          </p>
        </Reveal>

        <div className='mt-10 flex flex-col gap-3'>
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={80 + i * 60}>
              <a
                href={c.link}
                target={c.link.startsWith('mailto') ? undefined : '_blank'}
                rel='noreferrer'
                className='group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-all duration-300 hover:border-accent/40 hover:bg-surface-2'
              >
                <span className='grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-accent transition-colors group-hover:bg-accent group-hover:text-bg'>
                  <i className={c.icon} />
                </span>
                <span className='flex-1 min-w-0'>
                  <span className='block text-xs text-subtle'>{c.label}</span>
                  <span className='block truncate font-medium'>{c.value}</span>
                </span>
                <i className='pi pi-arrow-up-right text-xs text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg' />
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={150}>
        <form onSubmit={handleSubmit} className='relative overflow-hidden rounded-3xl border border-line bg-surface p-6 md:p-9'>
          <div className='pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-accent/20 blur-3xl' />
          <div className='relative flex flex-col gap-5'>
            <h2 className='text-2xl font-bold tracking-tight'>Send a message</h2>
            <div className='grid gap-5 sm:grid-cols-2'>
              <CustomInput id='name' label='Name' value={contactInfo.name} onChange={update('name')} required />
              <CustomInput id='email' label='Email' type='email' value={contactInfo.email} onChange={update('email')} required />
            </div>
            <CustomInput id='message' label='Message' boxType='textarea' value={contactInfo.message} onChange={update('message')} required />
            {/* spam trap: hidden from people, bots tick it */}
            <input type='checkbox' name='botcheck' className='hidden' tabIndex={-1} autoComplete='off' />

            {status === 'sent' && profile.web3formsKey ? (
              <div role='status' className='flex flex-col items-center gap-2 rounded-2xl border border-accent-2/30 bg-accent-2/10 px-5 py-6 text-center'>
                <span className='grid h-11 w-11 place-items-center rounded-full bg-accent-2 text-bg'><i className='pi pi-check' /></span>
                <p className='font-semibold'>Thanks, your message is on its way!</p>
                <p className='text-sm text-muted'>I'll reply to you by email soon.</p>
                <button type='button' onClick={() => setStatus('idle')} className='mt-1 text-sm font-medium text-accent hover:underline'>Send another message</button>
              </div>
            ) : (
              <>
                <button
                  type='submit'
                  disabled={status === 'sending'}
                  className='mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-fg px-6 py-3 font-semibold text-bg transition-colors hover:bg-white active:scale-[0.99] disabled:cursor-wait disabled:opacity-70'
                >
                  {status === 'sending'
                    ? <>Sending <i className='pi pi-spin pi-spinner text-sm' /></>
                    : <>Send message <i className='pi pi-send text-sm' /></>}
                </button>
                <p role='status' className={`text-center text-sm ${status === 'error' ? 'text-[#fca5a5]' : 'text-subtle'}`}>
                  {status === 'error'
                    ? <>Something went wrong. Please try again or email <a href={`mailto:${profile.email}`} className='underline'>{profile.email}</a>.</>
                    : status === 'sent'
                      ? 'Your email app should open with the message ready to send.'
                      : profile.web3formsKey ? 'I usually reply within a day or two.' : 'This opens your email app with the message filled in.'}
                </p>
              </>
            )}
          </div>
        </form>
      </Reveal>
    </div>
  )
}
