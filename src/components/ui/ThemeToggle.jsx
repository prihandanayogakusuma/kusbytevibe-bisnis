import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

const THEME_COLOR = { light: '#ffffff', dark: '#050b20' }

export default function ThemeToggle() {
  // Nilai awal dipasang oleh skrip kecil di index.html.
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]').content = THEME_COLOR[next]
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Penyimpanan diblokir: tema tetap berganti untuk kunjungan ini.
    }
    setTheme(next)
  }

  const Icon = theme === 'dark' ? Sun : Moon
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
      className="grid size-11 place-items-center rounded-lg text-body transition-colors hover:text-accent"
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  )
}
