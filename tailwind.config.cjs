const lockdevPreset = require('./src/styles/brand/lockdev-tailwind-preset.cjs');

module.exports = {
	mode: 'jit',
	presets: [lockdevPreset],
	purge: ['./src/**/*.svelte'],
	darkMode: false,
	theme: {
		fontFamily: {
			sans: ['Poppins', 'sans-serif'],
			serif: ['Playfair Display', 'serif'],
			mono: ['Fira Mono', 'monospace']
		},
		container: {
			center: true
		},
		extend: {}
	},
	variants: {
		extend: {}
	},
	plugins: []
};
