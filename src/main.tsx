import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App'
import './index.css'

// Light glass theme: indigo primary, violet secondary, cyan accent on a soft slate canvas.
// Text colours meet WCAG AA on white and on the translucent glass surfaces.
const theme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#4f46e5', dark: '#4338ca', light: '#818cf8', contrastText: '#ffffff' },
        secondary: { main: '#7c3aed', dark: '#6d28d9', light: '#a78bfa', contrastText: '#ffffff' },
        info: { main: '#0891b2' },
        success: { main: '#059669' },
        warning: { main: '#d97706' },
        error: { main: '#dc2626' },
        background: {
            default: 'transparent', // body paints the gradient canvas
            paper: 'rgba(255,255,255,0.72)',
        },
        text: {
            primary: '#0f172a',
            secondary: '#475569',
        },
        divider: 'rgba(15,23,42,0.08)',
    },
    typography: {
        fontFamily: 'Outfit, sans-serif',
        h1: { fontWeight: 900 },
        h2: { fontWeight: 900 },
        h3: { fontWeight: 800 },
        h4: { fontWeight: 800 },
        h5: { fontWeight: 800 },
        h6: { fontWeight: 800 },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiCssBaseline: { styleOverrides: { body: { backgroundColor: 'transparent' } } },
        MuiCard: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    backgroundColor: 'rgba(255,255,255,0.72)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    borderColor: 'rgba(15,23,42,0.08)',
                    boxShadow: '0 1px 2px rgba(15,23,42,0.04), 0 12px 32px -16px rgba(15,23,42,0.18)',
                },
            },
        },
        MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
        MuiButton: { styleOverrides: { root: { textTransform: 'none', letterSpacing: '0.01em' } } },
        MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    </React.StrictMode>,
)
