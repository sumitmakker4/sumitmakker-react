import React from 'react'
import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <Reveal className='flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12'>
      <div className='max-w-2xl'>
        {eyebrow && (
          <span className='font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-accent'>{eyebrow}</span>
        )}
        <h2 className='mt-3 text-3xl md:text-4xl font-bold tracking-tight'>{title}</h2>
        {description && <p className='mt-3 text-muted md:text-lg leading-relaxed'>{description}</p>}
      </div>
      {action}
    </Reveal>
  )
}
