/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                tumoto: {
                    primary: '#00FF66',
                    'primary-dark': '#00CC52',
                    background: '#0A1A0F',
                    surface: '#15261B',
                    'surface-light': '#1E3328',
                    border: '#2D3D35',
                    'border-light': '#3D4D45',
                },
            },
            fontFamily: {
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
