import React from 'react'
import { skills } from '../../data'
import Reveal from './Reveal'
import SkillChip from './SkillChip'

export default function SkillGroups() {
  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
      {skills.map((group, i) => (
        <Reveal
          key={group.group}
          delay={(i % 3) * 80}
          className={`relative overflow-hidden rounded-2xl border p-6 md:p-7 ${
            group.highlight ? 'border-accent/40 bg-surface md:col-span-2 lg:col-span-3' : 'border-line bg-surface'
          }`}
        >
          {group.highlight && (
            <div className='pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/25 blur-3xl' />
          )}
          <div className='relative flex items-start gap-4'>
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${group.highlight ? 'bg-gradient-to-br from-accent to-accent-2 text-bg' : 'bg-surface-2 text-accent'}`}>
              <i className={group.icon} />
            </span>
            <div>
              <div className='flex flex-wrap items-center gap-2'>
                <h3 className='text-lg font-bold'>{group.group}</h3>
                {group.highlight && (
                  <span className='rounded-full bg-accent-2/15 px-2.5 py-0.5 text-xs font-medium text-accent-2'>Current focus</span>
                )}
              </div>
              <p className='mt-1 text-sm text-muted'>{group.description}</p>
            </div>
          </div>
          <div className='relative mt-5 flex flex-wrap gap-2'>
            {group.items.map(item => <SkillChip key={item.label} item={item} />)}
          </div>
        </Reveal>
      ))}
    </div>
  )
}
