import React, { useState } from 'react'
import { profile, projects, experience, socials } from '../data'
import Project from '../components/projects/Project'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import SkillGroups from '../components/ui/SkillGroups'
import ExperienceList from '../components/ui/ExperienceList'
import usePageMeta from '../hooks/usePageMeta'
import RotatingWord from '../components/ui/RotatingWord'

function CodeCard() {
  const k = 'text-[#c4b5fd]'
  const s = 'text-[#5eead4]'
  const p = 'text-subtle'

  return (
    <div className='relative'>
      <div className='absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent/30 via-transparent to-accent-2/20 blur-2xl' />
      <div className='relative overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-2xl backdrop-blur'>
        <div className='flex items-center gap-2 border-b border-line px-4 py-3'>
          <span className='h-3 w-3 rounded-full bg-[#ff5f57]' />
          <span className='h-3 w-3 rounded-full bg-[#febc2e]' />
          <span className='h-3 w-3 rounded-full bg-[#28c840]' />
          <span className='ml-3 font-mono text-xs text-subtle'>sumit.js</span>
        </div>
        <pre className='overflow-x-auto p-5 md:p-6 font-mono text-[13px] md:text-sm leading-7'>
<span className={k}>const</span> sumit = {'{'}{'\n'}
{'  '}role: <span className={s}>'{profile.role}'</span>,{'\n'}
{'  '}company: <span className={s}>'{experience[0].company}'</span>,{'\n'}
{'  '}stack: [<span className={s}>'React'</span>, <span className={s}>'Next.js'</span>,{'\n'}
{'          '}<span className={s}>'Python'</span>, <span className={s}>'Django'</span>],{'\n'}
{'  '}ai: [<span className={s}>'LLMs'</span>, <span className={s}>'RAG'</span>, <span className={s}>'Agents'</span>],{'\n'}
{'  '}shipped: [<span className={s}>'Mindyard'</span>, <span className={s}>'Yamin AI'</span>,{'\n'}
{'            '}<span className={s}>'Job Hunt'</span>],{'\n'}
{'  '}focus: <span className={s}>'clean, fast, user-first'</span>,{'\n'}
{'}'};{'\n'}
{'\n'}
<span className={p}>// web + mobile, frontend to backend</span>
        </pre>
      </div>
    </div>
  )
}

const facts = [
  { label: 'Role', value: profile.role },
  { label: 'Currently at', value: experience[0].company },
  { label: 'Builds for', value: 'Web, mobile & AI' },
  { label: 'Started with', value: 'Java & Kotlin apps' },
]

const filters = ['All', ...new Set(projects.map(p => p.category))]

function Work() {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <section id='work' className='scroll-mt-28'>
      <SectionHeading
        eyebrow='Selected work'
        title='Projects I have built'
        description='Client websites, AI products and open source tools, shipped end to end. Click any card to see it live.'
      />
      <Reveal className='-mt-4 mb-8 flex flex-wrap gap-2'>
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActive(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
              active === filter ? 'border-fg bg-fg text-bg' : 'border-line bg-surface text-muted hover:text-fg'
            }`}
          >
            {filter}
            <span className={`ml-2 text-xs ${active === filter ? 'text-bg/60' : 'text-subtle'}`}>
              {filter === 'All' ? projects.length : projects.filter(p => p.category === filter).length}
            </span>
          </button>
        ))}
      </Reveal>
      <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
        {visible.map((project, i) => (
          <Project key={project.title} item={project} delay={(i % 3) * 80} />
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id='about' className='scroll-mt-28 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16'>
      <div>
        <Reveal>
          <span className='font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-accent'>About me</span>
          <h2 className='mt-3 text-3xl md:text-5xl font-bold tracking-[-0.03em]'>
            From mobile apps to <span className='text-gradient'>full stack &amp; AI products.</span>
          </h2>
        </Reveal>
        <div className='mt-8 flex flex-col gap-5 text-lg leading-relaxed text-muted'>
          <Reveal as='p' delay={80}>
            I'm a full stack developer who builds both web and mobile applications. My journey started with Android apps in
            Java and Kotlin, moved into hybrid apps with React Native, and grew into full web development with modern
            JavaScript frameworks. That path taught me to pick up new technologies quickly and keep the user at the center.
          </Reveal>
          <Reveal as='p' delay={120}>
            Today at <span className='text-fg font-medium'>Lyxel &amp; Flamingo</span>, I take on challenging projects across the
            frontend and backend, and I'm focused on building with <span className='text-fg font-medium'>Django and AI</span>:
            LLM features, retrieval and agents inside real products.
          </Reveal>
          <Reveal as='p' delay={160}>
            Outside work I love side projects that solve real problems: test platforms for exams like NEET and JEE, habit
            trackers, real estate platforms, a self-hosted job search dashboard and a desktop buddy for Claude Code.
          </Reveal>
        </div>
      </div>

      <Reveal delay={150} className='h-fit lg:sticky lg:top-32'>
        <div className='relative overflow-hidden rounded-3xl border border-line bg-surface p-7'>
          <div className='pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/25 blur-3xl' />
          <div className='relative flex items-center gap-4'>
            <span className='grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 font-mono text-xl font-bold text-bg'>SM</span>
            <div>
              <p className='text-xl font-bold'>{profile.name}</p>
              <p className='text-sm text-muted'>{profile.role}</p>
            </div>
          </div>
          <dl className='relative mt-7 divide-y divide-line border-t border-line'>
            {facts.map(f => (
              <div key={f.label} className='flex items-center justify-between gap-4 py-3.5 text-sm'>
                <dt className='text-subtle'>{f.label}</dt>
                <dd className='font-medium text-right'>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className='relative mt-6 flex gap-2'>
            {socials.map(s => (
              <a key={s.label} href={s.link} target='_blank' rel='noreferrer' aria-label={s.label} className='grid h-10 flex-1 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-accent/50 hover:text-fg'>
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  usePageMeta({
    title: 'Sumit Makker · Full Stack Developer (React, Django & AI)',
    description: 'Sumit Makker is a full stack developer at Lyxel & Flamingo building fast web apps and AI-powered products with React, Next.js, Python and Django. See projects, experience and contact.',
    path: '/',
  })

  return (
    <div className='flex flex-col gap-28 md:gap-36'>

      {/* Hero */}
      <section id='top' className='grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10'>
        <div>
          <Reveal>
            <span className='inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm text-muted'>
              <span className='pulse-dot h-2 w-2 rounded-full bg-accent-2' />
              {profile.role} at {experience[0].company}
            </span>
          </Reveal>

          <Reveal delay={80} as='h1' className='mt-6 text-[40px] leading-[1.06] sm:text-6xl lg:text-[60px] xl:text-[64px] font-extrabold tracking-[-0.035em]'>
            <span className='mb-3 block text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-[-0.02em] text-muted'>
              Hi, I'm <span className='text-fg'>Sumit Makker</span> 👋
            </span>
            <span className='sr-only'>I build web apps, AI products, dashboards and mobile apps, from UI to API.</span>
            <span aria-hidden='true'>
              I build{' '}
              <RotatingWord words={['web apps', 'AI products', 'dashboards', 'mobile apps']} wordClassName='text-gradient pb-[0.08em]' />
              <br />
              from UI to <span className='relative whitespace-nowrap'>API.<span className='absolute -bottom-1 left-0 h-[0.09em] w-[calc(100%-0.3em)] rounded-full bg-gradient-to-r from-accent to-accent-2' /></span>
            </span>
          </Reveal>

          <Reveal delay={160} as='p' className='mt-6 max-w-xl text-lg md:text-xl leading-relaxed text-muted'>
            I design and ship fast, responsive products with React, Next.js, Python and Django, and build AI features with LLMs, from client websites to AI-powered platforms.
          </Reveal>

          <Reveal delay={240} className='mt-9 flex flex-wrap items-center gap-3'>
            <Button href='#work' target='_self' icon='pi pi-arrow-down'>View my work</Button>
            <Button to='/contact' variant='secondary'>Get in touch</Button>
            <div className='ml-2 flex items-center gap-4'>
              {socials.map(item => (
                <a key={item.label} href={item.link} target='_blank' rel='noreferrer' aria-label={item.label} className='text-lg text-subtle transition-colors hover:text-fg'>
                  <i className={item.icon} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <CodeCard />
        </Reveal>
      </section>

      <Work />

      <About />

      {/* Experience */}
      <section id='experience' className='scroll-mt-28 grid items-start gap-2 lg:grid-cols-[1fr_1.6fr] lg:gap-16'>
        <div className='lg:sticky lg:top-32'>
          <SectionHeading
            eyebrow='Experience'
            title='Where I have worked'
            description='From building client websites to owning full stack features on production apps.'
          />
        </div>
        <ExperienceList />
      </section>

      {/* Skills */}
      <section id='skills' className='scroll-mt-28'>
        <SectionHeading
          eyebrow='Toolkit'
          title='Technologies I work with'
          description='The languages, frameworks and AI tools I reach for across web, backend and mobile.'
        />
        <SkillGroups />
      </section>

    </div>
  )
}
