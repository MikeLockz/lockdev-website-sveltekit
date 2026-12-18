<script lang="ts">
</script>

<section id="about">
	<div class="about-header flex flex-col justify-center items-center">
		<img src="icons/postcard.svg" alt="" aria-hidden="true" />
		<h2 class="uppercase font-extrabold">About</h2>
	</div>

	<div class="about-content">
		<p class="intro font-serif">
			Engineering leader turning complex healthcare challenges into reliable software
		</p>

		<div class="content">
			<p>
				I'm Michael Lockwitz—an engineering leader with a hands-on software background and 5+ years
				managing distributed teams through tech leads across the US, India, South America, and
				Eastern Europe.
			</p>

			<p>
				My work spans the healthcare ecosystem from at-home care delivery (DispatchHealth) to health
				systems (Kyruus Health) to payers (Pager Health), delivering in HIPAA, HITRUST, and SOC2
				regulated environments.
			</p>

			<p>
				I focus on stabilizing struggling initiatives, raising engineering and quality bars, owning
				production reliability, and coaching engineers into tech leads and managers.
			</p>

			<p>
				Before stepping into leadership full-time, I spent over a decade building web platforms,
				open-source design systems, and independent products through LockDev Ltd.
			</p>
		</div>
	</div>

	<ul class="pillars">
		<li>
			<img src="icons/compass.svg" alt="" aria-hidden="true" />
			<span>Engineering Leadership</span>
		</li>

		<li>
			<img src="icons/checklist.svg" alt="" aria-hidden="true" />
			<span>Delivery &amp; Reliability</span>
		</li>

		<li>
			<img src="icons/window_full.svg" alt="" aria-hidden="true" />
			<span>Platform &amp; Product</span>
		</li>

		<li>
			<img src="icons/airplane.svg" alt="" aria-hidden="true" />
			<span>Distributed Teams</span>
		</li>

		<li>
			<img src="icons/mic.svg" alt="" aria-hidden="true" />
			<span>Mentoring &amp; Speaking</span>
		</li>

		<li>
			<img src="icons/sign_post.svg" alt="" aria-hidden="true" />
			<span>Healthcare Systems</span>
		</li>
	</ul>
</section>

<style lang="scss">
	section {
		margin: 40px auto 80px;
		padding: $mobile_section_vertical_gutter $mobile_gutter;

		@media (min-width: $sm) {
			max-width: 1170px;
			margin: $desktop_section_vertical_gutter auto;
		}
	}
	.about-header {
		margin: 0 0 $mobile_section_vertical_gutter;

		@media (min-width: $sm) {
			margin: 0 0 80px;
		}
	}
	h2 {
		font-size: 14px;
		letter-spacing: 0.14em;
		margin-top: 8px;
		color: $text;
	}
	.about-header img {
		width: 36px;
	}

	.about-content {
		@media (min-width: $sm) {
			display: flex;
			justify-content: space-between;
			align-items: flex-start;
		}
	}

	.about-content > :first-child {
		@media (min-width: $sm) {
			flex: 0 0 38%;
			max-width: 38%;
			margin-right: 56px;
		}
	}
	.about-content > :last-child {
		flex: 1 1 auto;
	}

	.intro {
		font-weight: 500;
		font-size: 34px;
		line-height: 1.22;
		letter-spacing: -0.015em;
		color: $text;
		margin-bottom: 36px;
		@media (min-width: $sm) {
			font-size: 40px;
			text-align: right;
			margin-bottom: 0;
		}
	}

	.content {
		@media (min-width: $sm) {
			columns: 2;
			column-gap: 32px;
		}
	}
	.content p {
		line-height: 1.72;
		font-size: 15px;
		color: var(--ld-stone-600, #4d4a45);
		text-align: left;
		margin-bottom: 16px;
		break-inside: avoid;
	}

	.pillars {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 32px 20px;
		margin-top: 72px;
		padding: 0;
		list-style: none;

		@media (min-width: $sm) {
			grid-template-columns: repeat(6, minmax(0, 1fr));
			gap: 24px 16px;
		}
	}

	.pillars li {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
	}
	.pillars li > img {
		display: block;
		width: 44px;
		height: 44px;
		object-fit: contain;
		margin-bottom: 14px;
	}
	.pillars span {
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.08em;
		line-height: 1.4;
		text-transform: uppercase;
		color: $text;
	}
</style>
