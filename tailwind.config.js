/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0A6ED1', // SAP Blue
                    dark: '#0759A8',
                },
                secondary: {
                    DEFAULT: '#00B0A0', // Teal
                    dark: '#00857A',
                },
                accent: {
                    DEFAULT: '#00A8E0', // Cyan
                    light: '#4FC3F7',
                },
                gold: {
                    DEFAULT: '#F0AB00', // SAP Gold
                },
                surface: {
                    DEFAULT: '#ffffff',
                    dark: '#04122B', // Deep navy
                },
                light: {
                    DEFAULT: '#071A33', // Deep navy page bg
                    dark: '#0B2545', // Navy cards
                },
                dark: {
                    DEFAULT: '#EAF1FA', // Light text on dark
                    light: '#9FB3C8', // Muted text
                }
            },
            fontFamily: {
                outfit: ['Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'premium-gradient': 'linear-gradient(135deg, #0A6ED1 0%, #00B0A0 50%, #00A8E0 100%)',
                'soft-gradient': 'linear-gradient(135deg, rgba(10, 110, 209, 0.10) 0%, rgba(0, 176, 160, 0.10) 50%, rgba(0, 168, 224, 0.10) 100%)',
                'dark-grid': 'linear-gradient(rgba(159, 179, 200, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(159, 179, 200, 0.05) 1px, transparent 1px)',
            },
            backgroundSize: {
                'grid': '48px 48px',
            },
            boxShadow: {
                'glow': '0 0 40px -8px rgba(10, 110, 209, 0.45)',
                'glow-pink': '0 0 40px -8px rgba(0, 176, 160, 0.45)',
                'card': '0 8px 32px -6px rgba(2, 10, 26, 0.6)',
            },
        },
    },
    plugins: [],
}
