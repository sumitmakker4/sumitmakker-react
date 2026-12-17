import React from 'react'
import { experience, journeyStart } from '../../data'
import Reveal from './Reveal'

function Focus({ items }) {
  return (
    <div className='mt-5 flex flex-wrap gap-2'>
      {items.map(item => (
        <span key={item} className='rounded-full border border-line bg-bg/60 px-3 py-1 text-xs font-medium text-muted'>{item}</span>
      ))}
    </div>
  )
}

export default function ExperienceList() {
  return (
    <ol className='relative'>
      {/* Timeline rail */}
      <span aria-hidden className='absolute left-[19px] top-3 bottom-10 w-px bg-gradient-to-b from-accent via-line to-transparent' />

      {experience.map((job, i) => (
        <Reveal as='li' key={job.company} delay={i * 100} className='relative pb-6 pl-14'>
          <span aria-hidden className='absolute left-[11px] top-7 grid h-[17px] w-[17px] place-items-center rounded-full border border-line bg-bg'>
            <span className={`h-[7px] w-[7px] rounded-full ${job.current ? 'pulse-dot bg-accent-2' : 'bg-subtle'}`} />
          </span>

          <article className={`rounded-2xl border bg-surface p-5 md:p-7 transition-colors duration-300 ${job.current ? 'border-accent/35' : 'border-line hover:border-subtle/60'}`}>
            <header className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
              <div className='flex items-center gap-4'>
                <div className='grid h-12 w-28 shrink-0 place-items-center overflow-hidden rounded-xl border border-line p-2.5' style={{ background: job.logoBg }}>
                  <img src={job.logo} alt={`${job.company} logo`} className='max-h-full max-w-full object-contain' />
                </div>
                <div>
                  <h3 className='text-lg font-bold leading-tight'>{job.role}</h3>
                  <p className='text-sm font-medium text-accent'>{job.company}</p>
                </div>
              </div>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${job.current ? 'bg-accent-2/15 text-accent-2' : 'bg-surface-2 text-subtle'}`}>
                {job.current && <span className='mr-1.5 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-accent-2' />}
                {job.period}
              </span>
            </header>

            <p className='mt-5 text-[15px] leading-relaxed text-muted'>{job.summary}</p>

            <ul className='mt-4 flex flex-col gap-2.5'>
              {job.highlights.map(point => (
                <li key={point} className='flex gap-3 text-[15px] leading-relaxed text-muted'>
                  <i className='pi pi-check mt-1 text-[11px] text-accent' />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Focus items={job.focus} />
          </article>
        </Reveal>
      ))}

      <Reveal as='li' delay={experience.length * 100} className='relative pl-14'>
        <span aria-hidden className='absolute left-[11px] top-5 grid h-[17px] w-[17px] place-items-center rounded-full border border-line bg-bg'>
          <span className='h-[7px] w-[7px] rounded-full bg-line' />
        </span>
        <div className='rounded-2xl border border-dashed border-line p-5 md:p-6'>
          <p className='font-mono text-xs uppercase tracking-[0.18em] text-subtle'>{journeyStart.title}</p>
          <p className='mt-2 text-[15px] leading-relaxed text-muted'>{journeyStart.summary}</p>
          <Focus items={journeyStart.focus} />
        </div>
      </Reveal>
    </ol>
  )
}
