import { useTheme } from '@/hooks/use-theme'
import { Button } from '../button/button'
import { Icon } from '../icon/icon'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <Button onClick={toggleTheme} aria-label={isDark ? 'Modo claro' : 'Modo escuro'}>
      <Icon name={isDark ? 'sun' : 'moon'} />
    </Button>
  )
}
