import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export function ChoicePicker({
  label, caption, heading, icon: Icon, options, value, onChange,
  className = '', placeholder = 'Select an option',
}) {
  const [open, setOpen] = useState(false)
  const pickerRef = useRef(null)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)
  const menuId = useId()
  const valueId = useId()
  const selected = options.find(option => String(option.id) === String(value))
  const disabled = options.length === 0
  // Consecutive options that share a `group` are listed under that group's label.
  const groups = options.reduce((list, option) => {
    const last = list.at(-1)
    if (last && last.name === option.group) last.options.push(option)
    else list.push({ name: option.group, options: [option] })
    return list
  }, [])

  useEffect(() => {
    if (!open || disabled) return
    const menu = menuRef.current
    const firstChoice = menu.querySelector('[aria-checked="true"]') || menu.querySelector('[role="menuitemradio"]')
    firstChoice?.focus()
    const dismiss = event => {
      if (!pickerRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open, disabled])

  function closeMenu() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  function renderOption(option) {
    const active = option === selected
    const OptionIcon = option.icon
    return <button type="button" key={option.id} role="menuitemradio" aria-checked={active}
      tabIndex={-1} className="choice-option" onClick={() => { closeMenu(); onChange(option.id) }}>
      {option.colors ? <span className="theme-preview" aria-hidden="true" style={{ background: option.colors[0] }}>
        <i style={{ background: option.colors[1] }}/><i style={{ background: option.colors[2] }}/>
      </span> : OptionIcon && <span className="choice-option-icon" aria-hidden="true"><OptionIcon size={16}/></span>}
      <span className="choice-option-text"><strong>{option.name}</strong>{option.description && <small>{option.description}</small>}</span>
      {active && <Check size={17} className="choice-check" aria-hidden="true"/>}
    </button>
  }

  function handleKeys(event) {
    const { key } = event
    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault()
        setOpen(true)
      }
      return
    }
    if (key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      closeMenu()
      return
    }
    if (key === 'Tab') {
      closeMenu()
      return
    }
    if (!menuRef.current || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return
    event.preventDefault()
    const items = [...menuRef.current.querySelectorAll('[role="menuitemradio"]')]
    const index = items.indexOf(document.activeElement)
    const direction = key === 'ArrowDown' ? 1 : -1
    let next
    if (key === 'Home' || key === 'End') next = key === 'Home' ? 0 : items.length - 1
    else if (index === -1) next = direction === 1 ? 0 : items.length - 1
    else next = (index + direction + items.length) % items.length
    items[next]?.focus()
  }

  return <div className={`choice-picker ${className}`} ref={pickerRef} onKeyDown={handleKeys}
    onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
    {caption && <span className="choice-caption" aria-hidden="true">{caption}</span>}
    <button type="button" ref={triggerRef} className="choice-trigger" aria-label={label}
      aria-describedby={valueId} aria-haspopup="menu" aria-controls={open && !disabled ? menuId : undefined}
      aria-expanded={open && !disabled} disabled={disabled} onClick={() => setOpen(current => !current)}>
      <Icon size={18} aria-hidden="true"/>
      <span id={valueId} className="choice-value">{selected?.name ?? placeholder}</span>
      <ChevronDown size={15} className="choice-chevron" aria-hidden="true"/>
    </button>
    {open && !disabled && <div className="choice-menu" id={menuId} ref={menuRef} role="menu" aria-label={heading}>
      <strong role="presentation">{heading}</strong>
      <div className="choice-items" role="presentation">
        {groups[0]?.name ? groups.map(group => <div key={group.name} className="choice-group" role="group" aria-label={group.name}>
          <span className="choice-group-label" aria-hidden="true">{group.name}</span>
          <div className="choice-group-items" role="presentation">{group.options.map(renderOption)}</div>
        </div>) : options.map(renderOption)}
      </div>
    </div>}
  </div>
}
