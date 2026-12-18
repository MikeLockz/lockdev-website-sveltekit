<script lang="ts">
</script>

<header class="text-center">
	<div>
		<h1 class="font-serif">Michael Lockwitz</h1>
		<h2>Engineering Leader · Denver, CO</h2>
		<p class="tagline">
			Building and scaling distributed engineering teams across healthcare technology.
		</p>
	</div>
</header>

<style lang="scss">
	header {
		background: #333333 url('/lockdev-bg.jpg') no-repeat center top;
		background-size: cover;
		min-height: 75vh;

		@media (min-width: $sm) {
			min-height: 780px;
			height: 82vh;
			max-height: 920px;
		}
	}

	header > div {
		max-width: 900px;
		text-align: center;
		margin: 0 auto;
		padding: 96px 24px 64px;

		@media (min-width: $sm) {
			padding-top: 150px;
		}
	}
	h1 {
		font-size: 44px;
		letter-spacing: -0.02em;
		font-weight: 700;
		line-height: 1.08;
		color: rgba(24, 23, 21, 0.86);
		@media (min-width: $sm) {
			font-size: 84px;
			line-height: 1.04;
		}
	}
	h2 {
		text-transform: uppercase;
		font-size: 14px;
		letter-spacing: 0.16em;
		font-weight: 600;
		margin-top: 18px;
		color: rgba(24, 23, 21, 0.78);
		@media (min-width: $sm) {
			font-size: 16px;
		}
	}
	.tagline {
		max-width: 560px;
		margin: 18px auto 0;
		font-size: 16px;
		line-height: 1.55;
		font-weight: 400;
		color: rgba(24, 23, 21, 0.78);
		@media (min-width: $sm) {
			font-size: 18px;
		}
	}
</style>
