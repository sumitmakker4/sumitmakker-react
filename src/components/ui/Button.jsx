import React from 'react'
import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-fg text-bg hover:bg-white shadow-[0_8px_30px_-8px_rgba(139,124,255,0.6)]',
  secondary: 'border border-line bg-surface/60 text-fg hover:border-subtle hover:bg-surface-2',
  ghost: 'text-muted hover:text-fg',
}

export default function Button({ to, href, variant = 'primary', icon, className = '', children, ...rest }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm md:text-[15px] font-semibold transition-all duration-300 active:scale-[0.98] ${styles[variant]} ${className}`
  const content = (
    <>
      {children}
      {icon && <i className={`${icon} text-xs`} />}
    </>
  )

  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>
  if (href) return <a href={href} target='_blank' rel='noreferrer' className={classes} {...rest}>{content}</a>
  return <button className={classes} {...rest}>{content}</button>
}
