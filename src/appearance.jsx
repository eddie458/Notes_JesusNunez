import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check, Flower2, Palette } from 'lucide-react'
import { ChoicePicker } from './ChoicePicker'
import { BACKGROUNDS } from './workspace-backgrounds'

export const THEMES = [
  { id: 'linen', name: 'Linen', description: 'Warm paper & sage', colors: ['#f7f8f2', '#45715b', '#dcccb5'] },
  { id: 'ocean', name: 'Ocean', description: 'Airy blue & slate', colors: ['#f3f7fc', '#3667a3', '#a7c7e9'] },
  { id: 'rose', name: 'Rose', description: 'Soft blush & plum', colors: ['#fcf5f6', '#93566b', '#dfb8c5'] },
  { id: 'sand', name: 'Sand', description: 'Cream & ochre', colors: ['#faf5ec', '#845820', '#e1c69f'] },
  { id: 'terracotta', name: 'Terracotta', description: 'Clay & copper', colors: ['#fcf4ef', '#984c38', '#d7a68d'] },
  { id: 'wisteria', name: 'Wisteria', description: 'Lilac & violet', colors: ['#f8f5fc', '#71529e', '#cbbae1'] },
  { id: 'sea-glass', name: 'Sea Glass', description: 'Seafoam & teal', colors: ['#f1faf8', '#176c62', '#97cbbd'] },
  { id: 'midnight', name: 'Midnight', description: 'Deep ink & lavender', dark: true, colors: ['#1c202b', '#b6a5ed', '#56617b'] },
  { id: 'forest', name: 'Forest', description: 'Deep pine & fern', dark: true, colors: ['#15211c', '#a4ca92', '#54816b'] },
  { id: 'graphite', name: 'Graphite', description: 'Charcoal & gold', dark: true, colors: ['#1d2023', '#e4be83', '#7c8792'] },
]
const AppearanceContext = createContext(null)
const THEME_KEY = 'paper-notes-theme'
const BACKGROUND_KEY = 'paper-notes-background'
const BACKGROUND_INTENSITY = 1.3

function readPreference(key, options, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return options.some(option => option.id === saved) ? saved : fallback
  } catch { return fallback }
}

export function AppearanceProvider({ children }) {
  const [theme, setTheme] = useState(() => readPreference(THEME_KEY, THEMES, 'linen'))
  const [background, setBackground] = useState(() => readPreference(BACKGROUND_KEY, BACKGROUNDS, 'plain'))
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(THEME_KEY, theme) } catch { /* Preferences are optional. */ }
  }, [theme])
  useEffect(() => {
    document.documentElement.dataset.background = background
    try { localStorage.setItem(BACKGROUND_KEY, background) } catch { /* Preferences are optional. */ }
  }, [background])
  return <AppearanceContext.Provider value={{ theme, setTheme, background, setBackground }}>{children}</AppearanceContext.Provider>
}

export function ThemePicker({ showCaption = false }) {
  const { theme, setTheme } = useContext(AppearanceContext)
  return <ChoicePicker className="theme-picker" label="Change color palette" heading="Choose your palette"
    caption={showCaption ? 'Color palette' : undefined} icon={Palette}
    options={THEMES} value={theme} onChange={setTheme}/>
}

export function AppearanceControls() {
  const { background, setBackground } = useContext(AppearanceContext)
  return <div className="appearance-controls" role="group" aria-label="Workspace appearance">
    <ThemePicker showCaption/>
    <ChoicePicker className="background-picker" label="Change background" heading="Choose a background"
      caption="Background" icon={Flower2} options={BACKGROUNDS} value={background} onChange={setBackground}/>
  </div>
}

export function WorkspaceBackground() {
  const { theme, background } = useContext(AppearanceContext)
  const canvasRef = useRef(null)
  const palette = THEMES.find(option => option.id === theme)
  const pattern = BACKGROUNDS.find(option => option.id === background)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!context) return
    const options = { dark: Boolean(palette.dark) }
    let frame = null
    function paint() {
      frame = null
      const { clientWidth: width, clientHeight: height } = canvas
      if (!width || !height) return
      const ratio = Math.min(window.devicePixelRatio || 1, 2, 4096 / Math.max(width, height))
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      context.scale(ratio, ratio)
      context.lineJoin = context.lineCap = 'round'
      pattern.draw(context, width, height, options)
    }
    function schedule() {
      if (frame === null) frame = requestAnimationFrame(paint)
    }
    paint()
    const observer = new ResizeObserver(schedule)
    observer.observe(canvas)
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [palette, pattern])

  if (!pattern.draw) return null
  return <div className="workspace-art" aria-hidden="true">
    <canvas ref={canvasRef} style={{ opacity: pattern.opacity * BACKGROUND_INTENSITY }}/>
  </div>
}

export function ColorPicker({ label, colors, value, onChange, onPreset }) {
  const rgb = /^rgba?\(\s*(\d+)[, ]+\s*(\d+)[, ]+\s*(\d+)/i.exec(value || '')
  const normalized = rgb ? `#${rgb.slice(1, 4).map(channel => Math.min(255, Number(channel)).toString(16).padStart(2, '0')).join('')}` : value || '#252525'
  const [hex, setHex] = useState(normalized)
  useEffect(() => { setHex(normalized) }, [normalized])
  return <div className="color-picker-content">
    <strong>{label}</strong>
    <div className="color-swatch-grid">{colors.map(color => <button key={color.value} type="button" aria-label={`${color.name} ${label.replace(/ color$/i, '').toLowerCase()}`} title={color.name} aria-pressed={normalized.toLowerCase() === color.value} className={`color-swatch ${normalized.toLowerCase() === color.value ? 'active' : ''}`} style={{ background: color.value }} onMouseDown={event => event.preventDefault()} onClick={() => { onChange(color.value); onPreset?.() }}>{normalized.toLowerCase() === color.value && <Check size={12}/>}</button>)}</div>
    <div className="custom-color"><label className="native-color-label"><input type="color" aria-label={`Custom ${label.toLowerCase()}`} value={/^#[0-9a-f]{6}$/i.test(normalized) ? normalized : '#252525'} onChange={event => onChange(event.target.value)}/><span>Custom color</span></label><input className="hex-input" aria-label={`${label} hex code`} maxLength={7} spellCheck={false} value={hex} onChange={event => { const next = event.target.value; setHex(next); if (/^#[0-9a-f]{6}$/i.test(next)) onChange(next) }} onBlur={() => setHex(normalized)}/></div>
  </div>
}
