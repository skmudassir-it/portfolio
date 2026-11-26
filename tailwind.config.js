/** @type {import('tailwindcss').Config} */
// Light glass palette. Legacy token names are kept so existing classes keep working:
//   light = page/card surfaces, dark = text colours.
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4f46e5', // Indigo-600
                    dark: '#4338ca',
                },
                secondary: {
                    DEFAULT: '#7c3aed', // Violet-600
                    dark: '#6d28d9',
                },
                accent: {
                    DEFAULT: '#0891b2', // Cyan-600
                    light: '#06b6d4',
                },
                surface: {
                    DEFAULT: '#ffffff',
                    dark: '#f1f5f9',
                },
                light: {
                    DEFAULT: '#f6f7fb', // page background
                    dark: '#ffffff', // card surface
                },
                dark: {
                    DEFAULT: '#0f172a', // primary text (slate-900)
                    light: '#475569', // muted text (slate-600, AA on white)
                }
            },
            fontFamily: {
                outfit: ['Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'premium-gradient': 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #0891b2 100%)',
                'soft-gradient': 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(124, 58, 237, 0.08) 50%, rgba(8, 145, 178, 0.08) 100%)',
                'dark-grid': 'linear-gradient(rgba(79, 70, 229, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(79, 70, 229, 0.05) 1px, transparent 1px)',
            },
            backgroundSize: {
                'grid': '48px 48px',
            },
            boxShadow: {
                'glow': '0 10px 30px -10px rgba(79, 70, 229, 0.45)',
                'glow-pink': '0 14px 36px -10px rgba(124, 58, 237, 0.45)',
                'card': '0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 32px -16px rgba(15, 23, 42, 0.18)',
            },
        },
    },
    plugins: [],
}
