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
		background-color: #333333;
		background-image: linear-gradient(
				to bottom,
				rgba(247, 246, 244, 0.55) 0%,
				rgba(247, 246, 244, 0.2) 34%,
				rgba(247, 246, 244, 0) 56%
			),
			url('/lockdev-bg.jpg');
		background-repeat: no-repeat;
		background-position: 28% bottom;
		background-size: cover;
		min-height: 78vh;

		@media (min-width: $sm) {
			background-position: center bottom;
			min-height: 680px;
			height: clamp(680px, 66.67vw, 1240px);
		}
	}

	header > div {
		max-width: 900px;
		text-align: center;
		margin: 0 auto;
		padding: 72px 24px 48px;

		@media (min-width: $sm) {
			padding-top: clamp(96px, 9vw, 150px);
		}
	}
	h1 {
		font-size: 44px;
		letter-spacing: -0.02em;
		font-weight: 700;
		line-height: 1.08;
		color: rgba(24, 23, 21, 0.88);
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
		text-wrap: balance;
		color: rgba(24, 23, 21, 0.8);
		@media (min-width: $sm) {
			font-size: 16px;
		}
	}
	.tagline {
		max-width: 760px;
		margin: 18px auto 0;
		font-size: 16px;
		line-height: 1.55;
		font-weight: 400;
		text-wrap: balance;
		color: rgba(24, 23, 21, 0.8);
		@media (min-width: $sm) {
			font-size: 18px;
		}
	}
</style>
