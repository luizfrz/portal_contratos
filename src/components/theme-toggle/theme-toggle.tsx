import { useTheme } from '@/hooks/use-theme'
import { Button } from '../button/button'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return <Button onClick={toggleTheme}>{theme === 'dark' ? 'Modo claro' : 'Modo escuro'}</Button>
}
