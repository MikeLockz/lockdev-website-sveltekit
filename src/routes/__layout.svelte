<script lang="ts">
	import Header from '$lib/header/Header.svelte';
	import About from '$lib/about/About.svelte';
	import Experience from '$lib/experience/Experience.svelte';
	import Links from '$lib/links/Links.svelte';
	import '../styles/tailwind-output.css';
</script>

<Header />

<main>
	<slot />

	<About />

	<Experience />
</main>

<Links />

<style lang="scss" global>
	$sm: 768px;
	body {
		font-family: var(--ld-font-ui, 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif);
		color: $text;
		background-color: $plain_bg;
	}
</style>
