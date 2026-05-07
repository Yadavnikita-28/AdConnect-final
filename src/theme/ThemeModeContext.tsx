import { CssBaseline, ThemeProvider } from '@mui/material'
import { ThemeProvider as StylesThemeProvider } from '@mui/styles'
import type { ReactNode } from 'react'
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { createAppTheme } from './theme'

export type ThemeMode = 'light' | 'dark'

export type ThemeModeContextValue = {
  mode: ThemeMode
  toggleMode: () => void
  setMode: (mode: ThemeMode) => void
}

const ThemeModeContext = createContext<ThemeModeContextValue | undefined>(undefined)

const STORAGE_KEY = 'adconnect-theme-mode'

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark'

    const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null
    if (stored === 'light' || stored === 'dark') {
      return stored
    }
    // Default to dark theme when no preference is stored
    return 'dark'
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, mode)
    }
  }, [mode])

  const theme = useMemo(() => createAppTheme(mode), [mode])

  const value = useMemo(
    () => ({
      mode,
      toggleMode: () => setModeState((prev) => (prev === 'light' ? 'dark' : 'light')),
      setMode: (nextMode: ThemeMode) => setModeState(nextMode),
    }),
    [mode],
  )

  return (
    <ThemeModeContext.Provider value={value}>
      <StylesThemeProvider theme={theme}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </StylesThemeProvider>
    </ThemeModeContext.Provider>
  )
}
// eslint-disable-next-line react-refresh/only-export-components
export function useThemeMode(): ThemeModeContextValue {
  const context = useContext(ThemeModeContext)
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider')
  }
  return context
}

export { ThemeModeContext }

