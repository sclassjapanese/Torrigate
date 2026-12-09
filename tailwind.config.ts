import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy: '#17263D', red: '#B52E3B', ink: '#202733', mist: '#F3F4F6' }, fontFamily: { sans: ['Arial', 'Helvetica', 'sans-serif'], serif: ['Georgia', 'serif'] } } }, plugins: [] };
export default config;
