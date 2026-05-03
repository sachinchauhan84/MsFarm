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
                    yellow: '#FFD700', // Gold tone for solar
                    blue: '#003366', // Deep blue for trust/industrial
                },
                secondary: {
                    gray: '#F3F4F6',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
