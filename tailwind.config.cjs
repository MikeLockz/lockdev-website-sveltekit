const lockdevPreset = require('./src/styles/brand/lockdev-tailwind-preset.cjs');

module.exports = {
	mode: 'jit',
	presets: [lockdevPreset],
	purge: ['./src/**/*.svelte'],
	darkMode: false,
	theme: {
		fontFamily: {
			sans: ['IBM Plex Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
			serif: ['Newsreader', 'Georgia', 'serif'],
			mono: ['IBM Plex Mono', 'ui-monospace', 'monospace']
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
