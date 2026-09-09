import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App'
import './index.css'
import { ThemeProvider, useThemeMode } from './theme/ThemeContext'

// Dark SAP consultant theme — professional enterprise blue
const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: '#2f8be0', dark: '#0A6ED1' },
        secondary: { main: '#00B0A0', dark: '#00857A' },
        background: {
            default: '#071A33',
            paper: 'rgba(255,255,255,0.04)',
        },
        text: {
            primary: '#EAF1FA',
            secondary: '#9FB3C8',
        },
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
        MuiCard: { styleOverrides: { root: { backgroundImage: 'none' } } },
        MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    },
})

// Light theme — clean professional
const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#0A6ED1', dark: '#0759A8' },
        secondary: { main: '#00857A', dark: '#00665e' },
        background: {
            default: '#f5f8fc',
            paper: '#ffffff',
        },
        text: {
            primary: '#0b2545',
            secondary: '#45607a',
        },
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
        MuiCard: { styleOverrides: { root: { backgroundImage: 'none' } } },
        MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    },
})

const ThemedApp = () => {
    const { resolved } = useThemeMode();
    return (
        <MuiThemeProvider theme={resolved === 'light' ? lightTheme : darkTheme}>
            <CssBaseline />
            <App />
        </MuiThemeProvider>
    );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ThemeProvider>
            <ThemedApp />
        </ThemeProvider>
    </React.StrictMode>,
)
