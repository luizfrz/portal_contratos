import { useSyncExternalStore } from 'react'
import { parseTheme, THEME_COOKIE, type Theme } from '@/theme'

const ONE_YEAR_IN_SECONDS = 31_536_000
const DARK_PREFERENCE = '(prefers-color-scheme: dark)'

function readTheme(): Theme {
  return parseTheme(document.documentElement.dataset.theme) ?? (matchMedia(DARK_PREFERENCE).matches ? 'dark' : 'light')
}

function watchTheme(onChange: () => void) {
  const preference = matchMedia(DARK_PREFERENCE)
  const observer = new MutationObserver(onChange)
  preference.addEventListener('change', onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => {
    preference.removeEventListener('change', onChange)
    observer.disconnect()
  }
}

function saveTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=${ONE_YEAR_IN_SECONDS}; samesite=lax`
}

export function useTheme() {
  const theme = useSyncExternalStore(watchTheme, readTheme, () => 'light' as const)
  return { theme, toggleTheme: () => saveTheme(theme === 'dark' ? 'light' : 'dark') }
}
