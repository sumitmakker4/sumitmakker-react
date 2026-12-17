import React from 'react'
import Reveal from '../ui/Reveal'

// Shows a zoomed region of a screenshot. x, y and w are fractions of the image.
function Crop({ crop, alt }) {
  return (
    <img
      src={crop.image}
      alt={alt}
      loading='lazy'
      className='absolute left-0 top-0 max-w-none'
      style={{ width: `${100 / crop.w}%`, transform: `translate(${-crop.x * 100}%, ${-crop.y * 100}%)` }}
    />
  )
}

// A desktop scene for Claude Buddy: a Claude Code session with buddies beside it
function DesktopScene({ item }) {
  const [ember, pebble] = item.preview.buddies
  const lines = [
    { t: '✻ Welcome to Claude Code', c: 'text-[#f5a97f]' },
    { t: '> fix the failing tests', c: 'text-[#e8e3df]' },
    { t: '● Read tests/api.test.js', c: 'text-[#9d958f]' },
    { t: '● Edit src/api.js  +12 −3', c: 'text-[#9d958f]' },
    { t: '● Bash npm test', c: 'text-[#9d958f]' },
    { t: '  ✓ 24 passed', c: 'text-[#7ee2a8]' },
    { t: '✻ Done in 42s', c: 'text-[#f5a97f]' },
  ]

  return (
    <a
      href={item.link}
      target='_blank'
      rel='noreferrer'
      aria-label={`Open ${item.title}`}
      className='@container relative block aspect-[16/11] overflow-hidden'
      style={{ background: `radial-gradient(90% 80% at 85% 90%, ${item.colors[0]}aa 0%, transparent 60%), radial-gradient(80% 70% at 0% 0%, #7c2d12 0%, transparent 60%), ${item.colors[1]}` }}
    >
      <div className='absolute inset-0 opacity-30 [background-image:radial-gradient(#ffffff26_1px,transparent_1px)] [background-size:18px_18px]' />

      {/* Terminal */}
      <div className='absolute left-[5%] top-[9%] w-[60%] overflow-hidden rounded-lg border border-white/10 bg-[#171210]/95 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-out group-hover:-translate-y-1'>
        <div className='flex items-center gap-[1.2cqw] border-b border-white/5 px-[2.4cqw] py-[1.6cqw]'>
          <span className='h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#ff5f57]' />
          <span className='h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#febc2e]' />
          <span className='h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#28c840]' />
          <span className='ml-[2cqw] font-mono text-[2cqw] text-[#8a817b]'>claude · my-project</span>
        </div>
        <div className='flex flex-col gap-[1cqw] px-[3cqw] py-[2.6cqw] font-mono text-[2.5cqw] leading-tight'>
          {lines.map(l => <span key={l.t} className={`whitespace-pre ${l.c}`}>{l.t}</span>)}
          <span className='mt-[0.5cqw] h-[2.6cqw] w-[1.4cqw] animate-pulse bg-[#e8e3df]' />
        </div>
      </div>

      {/* Buddies */}
      <img
        src={pebble}
        alt='Pebble buddy, working'
        loading='lazy'
        className='buddy-float absolute right-[4%] top-[7%] w-[27%] drop-shadow-[0_10px_14px_rgba(0,0,0,0.5)] [animation-delay:-1.4s]'
      />
      <img
        src={ember}
        alt='Ember buddy, done'
        loading='lazy'
        className='buddy-float absolute bottom-[5%] right-[9%] w-[25%] drop-shadow-[0_12px_16px_rgba(0,0,0,0.55)]'
      />
    </a>
  )
}

const frame = 'relative block aspect-[16/11] overflow-hidden'
const brandBg = item => ({ background: `radial-gradient(110% 90% at 0% 0%, ${item.colors[0]}c0 0%, transparent 62%), linear-gradient(160deg, ${item.colors[0]}45 0%, ${item.colors[1]} 100%)` })
const Dots = () => <div className='absolute inset-0 opacity-40 [background-image:radial-gradient(#ffffff26_1px,transparent_1px)] [background-size:18px_18px]' />

// Body Mind Therapy: calm, full-bleed hero
function ImmersiveScene({ item }) {
  return (
    <a href={item.link} target='_blank' rel='noreferrer' aria-label={`Open ${item.title}`} className={`${frame} @container`}>
      <div className='absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]'>
        <Crop crop={item.preview.main} alt={`${item.title} homepage`} />
      </div>
      <div className='absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20' />
      <span className='absolute left-[4%] top-[5%] inline-flex items-center gap-[1.4cqw] rounded-full bg-white/90 px-[3cqw] py-[1.2cqw] text-[2.6cqw] font-semibold text-[#1f4d36] backdrop-blur'>
        <i className='pi pi-heart-fill text-[2.2cqw] text-[#4f9a76]' /> {item.url}
      </span>
    </a>
  )
}

// Yamin AI: analytics dashboard in perspective, with an insight card
function TiltScene({ item }) {
  const { main, badge } = item.preview
  return (
    <a href={item.link} target='_blank' rel='noreferrer' aria-label={`Open ${item.title}`} className={`${frame} @container`} style={brandBg(item)}>
      <Dots />
      <div
        className='absolute left-[8%] top-[10%] h-[95%] w-[95%] overflow-hidden rounded-xl bg-[#faf8f4] shadow-[-20px_30px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/20 transition-transform duration-700 ease-out'
        style={{ transform: 'perspective(1200px) rotateX(14deg) rotateY(-14deg) rotateZ(4deg)', transformOrigin: 'top left' }}
      >
        <Crop crop={main} alt={`${item.title} dashboard`} />
      </div>
      <div className='absolute bottom-[8%] left-[5%] flex items-center gap-[2cqw] rounded-[2.4cqw] bg-white px-[3cqw] py-[2.2cqw] shadow-[0_16px_40px_-8px_rgba(0,0,0,0.6)] transition-transform duration-700 group-hover:-translate-y-1.5'>
        <span className='grid h-[8cqw] w-[8cqw] place-items-center rounded-[2cqw] bg-[#1f2a5c] text-[3.4cqw] text-[#e9c98f]'><i className={badge.icon} /></span>
        <span>
          <span className='block text-[2.3cqw] text-[#7a7f8c]'>{badge.label}</span>
          <span className='block text-[3cqw] font-bold text-[#1f2a5c]'>{badge.value}</span>
        </span>
      </div>
    </a>
  )
}

// Job Hunt: one big, readable job list with a floating match score
function FocusScene({ item }) {
  const { main, badge } = item.preview
  return (
    <a href={item.link} target='_blank' rel='noreferrer' aria-label={`Open ${item.title}`} className={`${frame} @container`} style={brandBg(item)}>
      <Dots />
      <div className='absolute left-[6%] top-[8%] h-[100%] w-[80%] -rotate-[3deg] overflow-hidden rounded-xl bg-white shadow-[0_24px_50px_-10px_rgba(0,0,0,0.75)] ring-1 ring-white/20 transition-transform duration-700 ease-out group-hover:-rotate-[1.5deg]'>
        <Crop crop={main} alt={`${item.title} job list`} />
      </div>
      <div className='absolute bottom-[10%] right-[4%] flex items-center gap-[2cqw] rounded-[2.4cqw] bg-white px-[2.6cqw] py-[2cqw] shadow-[0_16px_40px_-8px_rgba(0,0,0,0.6)] transition-transform duration-700 group-hover:-translate-y-1.5'>
        <span className='grid h-[9cqw] w-[9cqw] place-items-center rounded-full border-[0.7cqw] border-[#10b981] text-[3.4cqw] font-extrabold text-[#047857]'>{badge.score}</span>
        <span>
          <span className='block text-[2.3cqw] text-[#64748b]'>{badge.label}</span>
          <span className='block text-[2.8cqw] font-bold text-[#1e1b4b]'>{badge.value}</span>
        </span>
      </div>
    </a>
  )
}

function Preview({ item }) {
  const scenes = { desktop: DesktopScene, immersive: ImmersiveScene, tilt: TiltScene, focus: FocusScene }
  const Scene = scenes[item.preview.type]
  if (Scene) return <Scene item={item} />

  const { main, side } = item.preview
  const tile = 'absolute top-[7%] bottom-[7%] overflow-hidden bg-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)] ring-1 ring-white/15 transition-transform duration-700 ease-out'

  return (
    <a
      href={item.link}
      target='_blank'
      rel='noreferrer'
      aria-label={`Open ${item.title}`}
      className='relative block aspect-[16/11] overflow-hidden'
      style={{ background: `radial-gradient(110% 90% at 0% 0%, ${item.colors[0]}c0 0%, transparent 62%), linear-gradient(160deg, ${item.colors[0]}45 0%, ${item.colors[1]} 100%)` }}
    >
      <div className='absolute inset-0 opacity-40 [background-image:radial-gradient(#ffffff26_1px,transparent_1px)] [background-size:18px_18px]' />

      {/* Main panel: zoomed desktop view */}
      <div className={`${tile} left-[5%] w-[59%] rounded-xl group-hover:-translate-y-1`}>
        <Crop crop={main} alt={`${item.title} desktop view`} />
      </div>

      {/* Side panel: phone view, or a second detail */}
      {side.phone ? (
        <div className={`${tile} right-[5%] w-[28%] rounded-[18px] bg-[#0b0b10] p-[3px] group-hover:-translate-y-2.5`}>
          <div className='relative flex h-full flex-col overflow-hidden rounded-[15px] bg-white'>
            <div className='relative h-4 shrink-0'>
              <span className='absolute left-1/2 top-1 h-1.5 w-9 -translate-x-1/2 rounded-full bg-[#0b0b10]' />
            </div>
            <img src={side.image} alt={`${item.title} mobile view`} loading='lazy' className='block w-full' />
          </div>
        </div>
      ) : (
        <div className={`${tile} right-[5%] w-[28%] rounded-xl group-hover:-translate-y-2.5`}>
          <Crop crop={side} alt={`${item.title} detail`} />
        </div>
      )}
    </a>
  )
}

export default function Project({ item, delay = 0 }) {
  return (
    <Reveal delay={delay} className='group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_60px_-20px_rgba(139,124,255,0.35)]'>
      <Preview item={item} />

      <div className='flex flex-1 flex-col gap-3 p-5 md:p-6'>
        <div className='flex items-center justify-between gap-3'>
          <span className='font-mono text-[11px] uppercase tracking-[0.18em] text-accent'>{item.category}</span>
          <div className='flex items-center gap-3 text-subtle'>
            {item.code && (
              <a href={item.code} target='_blank' rel='noreferrer' aria-label={`${item.title} source code`} className='transition-colors hover:text-fg'>
                <i className='pi pi-github' />
              </a>
            )}
            <a href={item.link} target='_blank' rel='noreferrer' aria-label={`Visit ${item.title}`} className='transition-colors hover:text-fg'>
              <i className='pi pi-arrow-up-right text-sm' />
            </a>
          </div>
        </div>

        <h3 className='text-xl font-bold tracking-tight'>{item.title}</h3>
        <p className='text-[15px] leading-relaxed text-muted'>{item.description}</p>

        {item.tags && (
          <div className='mt-auto flex flex-wrap gap-2 pt-2'>
            {item.tags.map(tag => (
              <span key={tag} className='rounded-full border border-line px-3 py-1 text-xs text-muted'>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  )
}
