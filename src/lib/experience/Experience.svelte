<script lang="ts">
</script>

<section id="experience">
	<header class="flex flex-col justify-center items-center">
		<img src="icons/checklist.svg" alt="" aria-hidden="true" />
		<h2 class="uppercase font-extrabold">Experience</h2>
	</header>

	<div class="experiences">
		<div class="overview">
			<p class="intro font-serif">A snapshot of leadership, teams, and technical foundations</p>

			<h3>Focus &amp; Capabilities</h3>
			<ul class="skills">
				<li>
					<strong>Leadership:</strong> Engineering Management · Scaling Distributed Orgs · Team Turnarounds
					· Coaching &amp; Career Growth
				</li>
				<li>
					<strong>Healthcare Domains:</strong> Care Delivery · Health Systems · Payers · FHIR / EHR Integrations
					· Logistics &amp; Optimization
				</li>
				<li>
					<strong>Reliability &amp; Compliance:</strong> Incident Management &amp; SLOs · Shift-Left
					Quality · HIPAA · HITRUST · SOC2 · PCI
				</li>
				<li>
					<strong>Architecture &amp; Stack:</strong> TypeScript / React · Ruby on Rails · Go · Elixir
					· Node.js · PostgreSQL · AWS EKS / Kubernetes · Pulumi
				</li>
			</ul>

			<h3 class="subhead">Education &amp; Community</h3>
			<ul class="skills">
				<li><strong>Purdue University:</strong> B.S., Computer &amp; Information Technology</li>
				<li>
					<strong>DevCon V Osaka (2020):</strong> Speaker, <em>State of the dApp</em>
				</li>
				<li>
					<strong>Refresh Denver (2014–2020):</strong> Organizer &amp; speaker; grew community from 400
					to 4,000+ members
				</li>
				<li>
					<strong>Coder Dojo Denver (2014–2019):</strong> Youth web development mentor
				</li>
			</ul>
		</div>

		<div class="employment">
			<h3>Leadership</h3>

			<div>
				<div class="experience">
					<h4>Pager Health</h4>
					<h5>Senior Engineering Manager · Dec 2025 – Present</h5>
					<p>
						Lead two distributed wellness platform teams (15 engineers &amp; SDETs) across the US,
						South America, and Eastern Europe. Stabilized and delivered the Challenges rewrite, cut
						escaped defects from 50% to 5% by shifting testing left, delivered a self-serve
						enterprise admin rewrite, and own production reliability and on-call.
					</p>
				</div>

				<div class="experience">
					<h4>Kyruus Health</h4>
					<h5>Senior Engineering Manager · May 2025 – Dec 2025</h5>
					<p>
						Managed 18 engineers across US and India building the provider data platform covering 1
						in 4 US healthcare providers. Modernized provider and location data models and led AWS
						IaC migration from legacy Jenkins to Pulumi across 20 services per environment.
					</p>
				</div>

				<div class="experience">
					<h4>DispatchHealth</h4>
					<h5>Director of Engineering · Aug 2024 – May 2025</h5>
					<p>
						Directed 6 teams and 40 engineers across product, platform, tooling, and support.
						Reduced outages by 50% via formal incident management, cut $1M+ vendor spend by 15%,
						promoted three engineers into leadership, and maintained HIPAA, HITRUST, and SOC2
						compliance.
					</p>

					<h5>Engineering Manager · Oct 2021 – Aug 2024</h5>
					<p>
						Led Partners, Logistics, Clinical Risk, Platform, Marketplace, and Support teams. Scaled
						Partners to 2,000+ partners (10%+ of business volume, FHIR EHR integrations, $125M+
						attributed savings), delivered a patented at-home healthcare logistics engine across 50+
						cities, integrated ML/NLP clinical intake models, and cut platform OpEx by 60%+ on AWS
						EKS.
					</p>

					<h5>Senior Front End Engineer &amp; Team Lead · May 2020 – Oct 2021</h5>
					<p>
						Built and launched the React and Rails external partner care-request portal before
						stepping into team leadership.
					</p>
				</div>
			</div>
		</div>

		<div class="background">
			<h3>Earlier &amp; Independent</h3>

			<div>
				<div class="experience">
					<h4>ConsenSys</h4>
					<h5>Senior Front End Engineer · 2019 – 2020</h5>
					<p>
						Developed and maintained the open-source Rimble React design system (2k+ monthly
						downloads, 4k+ monthly docs visits) and led web3 UX research demos.
					</p>
				</div>

				<div class="experience">
					<h4>Flourish Systems</h4>
					<h5>Front End Architect · 2016 – 2020</h5>
					<p>
						Built the AngularJS + Rails WebSocket platform and UI component framework for
						configuring, monitoring, and controlling commercial agriculture hardware.
					</p>
				</div>

				<div class="experience">
					<h4>Influence Technologies</h4>
					<h5>Technical Project Manager &amp; Senior Web Developer · 2012 – 2018</h5>
					<p>
						Led multi-year client delivery and built high-conversion web apps for Fortune 200
						companies (1M+ annual visits), plus the open-source <code>ivx.js</code> interactive video
						library.
					</p>
				</div>

				<div class="experience">
					<h4>LockDev Ltd.</h4>
					<h5>Founder · 2012 – Present</h5>
					<p>
						Independent software practice for consulting, prototyping, and side projects—including
						earlier Denver ventures Craft Boom and OpenBike.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>

<style lang="scss">
	section {
		background-color: $soft_bg;
		padding: $mobile_section_vertical_gutter $mobile_gutter;

		@media (min-width: $sm) {
			padding: $desktop_section_vertical_gutter 32px;
		}
	}
	section > * {
		max-width: 1170px;
		margin: 0 auto;
	}
	header {
		margin-bottom: $mobile_section_vertical_gutter;

		@media (min-width: $sm) {
			margin-bottom: 80px;
		}
	}
	h2 {
		font-size: 14px;
		letter-spacing: 0.14em;
		margin-top: 8px;
		color: $text;
	}
	header img {
		width: 36px;
		transform: rotate(90deg);
		margin-bottom: 6px;
	}
	.experiences {
		display: grid;
		grid-template-columns: 1fr;
		gap: 48px;

		@media (min-width: $sm) {
			grid-template-columns: 1.05fr 1.25fr 1fr;
			gap: 44px;
			align-items: start;
		}
	}
	.intro {
		margin-top: 0;
		margin-bottom: 40px;
		font-weight: 500;
		font-size: 32px;
		line-height: 1.22;
		letter-spacing: -0.015em;
		color: $text;
		@media (min-width: $sm) {
			font-size: 36px;
			text-align: right;
		}
	}
	h3 {
		text-transform: uppercase;
		font-size: 13px;
		letter-spacing: 0.12em;
		font-weight: 600;
		margin-top: 4px;
		margin-bottom: 18px;
		color: var(--ld-stone-500, #635f59);
	}
	.subhead {
		margin-top: 32px;
	}
	.skills {
		padding-left: 18px;
		margin: 0;
		list-style-type: disc;
	}
	.skills li {
		padding: 6px 0;
		line-height: 1.55;
		font-size: 14px;
		color: var(--ld-stone-600, #4d4a45);
	}
	.skills strong {
		color: $text;
		font-weight: 600;
	}
	h4 {
		font-size: 15px;
		letter-spacing: 0.01em;
		font-weight: 700;
		margin-bottom: 2px;
		color: $text;
	}
	h5 {
		font-style: italic;
		font-size: 13px;
		margin-top: 8px;
		margin-bottom: 6px;
		color: var(--ld-stone-500, #635f59);
	}
	h4 + h5 {
		margin-top: 2px;
	}
	.experience {
		margin-bottom: 22px;
	}
	.experience p {
		line-height: 1.65;
		font-size: 13.5px;
		color: var(--ld-stone-600, #4d4a45);
		margin-bottom: 10px;
	}
	code {
		font-family: var(--ld-font-mono, 'IBM Plex Mono', monospace);
		font-size: 0.92em;
	}
</style>
