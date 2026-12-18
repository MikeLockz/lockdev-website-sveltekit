<script lang="ts">
</script>

<footer id="links">
	<ul>
		<li>
			<a
				href="https://www.linkedin.com/in/mlockwitz/"
				title="Michael Lockwitz on LinkedIn"
				target="_blank"
				rel="noopener noreferrer">LinkedIn</a
			>
		</li>
		<li>
			<a
				href="https://github.com/MikeLockz"
				title="Michael Lockwitz on GitHub"
				target="_blank"
				rel="noopener noreferrer">GitHub</a
			>
		</li>
		<li>
			<a href="mailto:michael@lockdev.com" title="Email Michael Lockwitz">Email</a>
		</li>
	</ul>

	<ul>
		<li>
			<a
				href="https://rimble.lockdev.com/"
				title="Rimble Design System"
				target="_blank"
				rel="noopener noreferrer">Rimble Design System</a
			>
		</li>
		<li>
			<a
				href="https://rimble-storefront.vercel.app/"
				title="Rimble UI Storefront"
				target="_blank"
				rel="noopener noreferrer">Rimble UI</a
			>
		</li>
	</ul>

	<p class="copyright">© Michael Lockwitz · LockDev Ltd.</p>
</footer>

<style lang="scss">
	footer {
		background: linear-gradient(rgb(46 44 44 / 92%), rgb(44 40 35 / 88%)),
			#333333 url('/lockdev-bg.jpg') no-repeat center bottom;
		background-size: cover;
		padding: $mobile_section_vertical_gutter $mobile_gutter;
		@media (min-width: $sm) {
			padding: 96px $desktop_section_vertical_gutter;
		}
	}
	footer > * {
		max-width: 1170px;
		margin: 0 auto;
	}
	ul {
		text-align: center;
		margin: 14px auto;
		padding: 0;
		list-style: none;
	}
	li {
		display: inline-block;
		border-right: 1px solid rgba(255, 255, 255, 0.45);
		padding-right: 18px;
		margin-right: 14px;
		font-size: 15px;
	}
	li:last-of-type {
		border-right: none;
		margin: 0;
		padding: 0;
	}
	a {
		color: #f7f6f4;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	a:hover {
		color: #ffffff;
	}
	.copyright {
		text-align: center;
		margin-top: 32px;
		font-size: 12px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: rgba(247, 246, 244, 0.68);
	}
</style>
