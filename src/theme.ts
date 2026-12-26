export const THEME_COOKIE = 'theme'
export type Theme = 'light' | 'dark'

export const parseTheme = (text: string | undefined): Theme | undefined => (text === 'light' || text === 'dark' ? text : undefined)
