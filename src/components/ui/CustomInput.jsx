import React from 'react'

export default function CustomInput({ label, id, boxType, type = 'text', value, onChange, required }) {
  const fieldClasses = 'w-full rounded-xl border border-line bg-bg px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15'

  return (
    <label htmlFor={id} className='flex flex-col gap-2'>
      <span className='text-sm font-medium text-muted'>{label}</span>
      {boxType === 'textarea' ? (
        <textarea id={id} value={value} onChange={onChange} required={required} rows={5} className={`${fieldClasses} resize-none`} />
      ) : (
        <input id={id} type={type} value={value} onChange={onChange} required={required} className={fieldClasses} />
      )}
    </label>
  )
}
