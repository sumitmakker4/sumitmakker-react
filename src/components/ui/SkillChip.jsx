import React from 'react'

export default function SkillChip({ item }) {
  return (
    <div className='flex items-center gap-2 rounded-lg border border-line bg-bg/60 px-3 py-2 text-sm font-medium text-muted transition-colors duration-300 hover:border-accent/50 hover:text-fg'>
      {item.icon && <img src={item.icon} alt='' className={`h-4 w-4 object-contain ${item.invert ? 'invert' : ''}`} />}
      {item.pi && <i className={`${item.pi} text-[13px] text-accent`} />}
      {!item.icon && !item.pi && <span className='h-1.5 w-1.5 rounded-full bg-accent' />}
      {item.label}
    </div>
  )
}
