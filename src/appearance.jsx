import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { Check, Palette } from 'lucide-react'
import { ChoicePicker } from './ChoicePicker'

// Themes with a look restyle the whole app (themes.css); classic themes only change the palette.
export const THEMES = [
  { id: 'rose-garden', name: 'Rose Garden', description: 'Rose, sage & honey', group: 'Blossom Journal', look: 'journal', colors: ['#fff8f5', '#bb4f73', '#8fb08b'] },
  { id: 'lavender-fields', name: 'Lavender Fields', description: 'Lavender & sage', group: 'Blossom Journal', look: 'journal', colors: ['#fbf8fe', '#7d5db3', '#98b598'] },
  { id: 'buttercup-meadow', name: 'Buttercup Meadow', description: 'Honey & cornflower', group: 'Blossom Journal', look: 'journal', colors: ['#fffbef', '#a8670a', '#6d8fd6'] },
  { id: 'strawberry-milk', name: 'Strawberry Milk', description: 'Pink gingham & cherry', group: 'Sweet Shop', look: 'candy', colors: ['#fff4f7', '#d93f6b', '#ffc1d3'] },
  { id: 'mint-chip', name: 'Mint Chip', description: 'Mint & chocolate chips', group: 'Sweet Shop', look: 'candy', colors: ['#effaf4', '#17825f', '#6b4a3a'] },
  { id: 'blueberry-soda', name: 'Blueberry Soda', description: 'Periwinkle bubbles', group: 'Sweet Shop', look: 'candy', colors: ['#f1f3ff', '#5b5bd6', '#7fd1e8'] },
  { id: 'peach-blossom', name: 'Peach Blossom', description: 'Peach & lilac glow', group: 'Dreamy Glass', look: 'dreamy', colors: ['#fff6f4', '#d6466f', '#8f63dd'] },
  { id: 'moonlit-garden', name: 'Moonlit Garden', description: 'Starry night & pink', group: 'Dreamy Glass', look: 'dreamy', colors: ['#11132b', '#ff9cc8', '#b49cff'] },
  { id: 'seafoam-pearl', name: 'Seafoam Pearl', description: 'Sea glass & coral', group: 'Dreamy Glass', look: 'dreamy', colors: ['#f3fbf9', '#12877d', '#f59f86'] },
  { id: 'index', name: 'Index', description: 'Swiss grid & cobalt', group: 'Studio', look: 'index', colors: ['#f4f4f1', '#111214', '#2447d8'] },
  { id: 'riso', name: 'Riso', description: 'Zine inks & halftone', group: 'Studio', look: 'riso', colors: ['#f3f0e7', '#ff3d9a', '#2f5bd3'] },
  { id: 'lamplight', name: 'Lamplight', description: 'Dark desk & lamp glow', group: 'Studio', look: 'lamplight', colors: ['#161412', '#f0b44c', '#f4efe4'] },
  { id: 'linen', name: 'Linen', description: 'Warm paper & sage', group: 'Classic', colors: ['#f7f8f2', '#45715b', '#dcccb5'] },
  { id: 'ocean', name: 'Ocean', description: 'Airy blue & slate', group: 'Classic', colors: ['#f3f7fc', '#3667a3', '#a7c7e9'] },
  { id: 'lavender', name: 'Lavender', description: 'Lilac & violet', group: 'Classic', colors: ['#f8f5fc', '#71529e', '#cbbae1'] },
]
const AppearanceContext = createContext(null)
const THEME_KEY = 'paper-notes-theme'

function readPreference(key, options, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return options.some(option => option.id === saved) ? saved : fallback
  } catch { return fallback }
}

export function AppearanceProvider({ children }) {
  const [theme, setTheme] = useState(() => readPreference(THEME_KEY, THEMES, 'linen'))
  // Layout effects apply the theme before the first paint, so a styled look never flashes the classic layout.
  useLayoutEffect(() => {
    const root = document.documentElement
    const look = THEMES.find(option => option.id === theme).look
    root.dataset.theme = theme
    if (look) root.dataset.look = look
    else delete root.dataset.look
    try { localStorage.setItem(THEME_KEY, theme) } catch { /* Preferences are optional. */ }
  }, [theme])
  return <AppearanceContext.Provider value={{ theme, setTheme }}>{children}</AppearanceContext.Provider>
}

export function ThemePicker({ showCaption = false }) {
  const { theme, setTheme } = useContext(AppearanceContext)
  return <ChoicePicker className="theme-picker" label="Change theme" heading="Choose a theme"
    caption={showCaption ? 'Theme' : undefined} icon={Palette}
    options={THEMES} value={theme} onChange={setTheme}/>
}

export function AppearanceControls() {
  return <div className="appearance-controls"><ThemePicker showCaption/></div>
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
