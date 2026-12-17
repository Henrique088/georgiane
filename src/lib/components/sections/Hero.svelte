<script lang="ts">
	import Butterfly from '#lib/components/ui/Butterfly.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import TitleButterflies from '#lib/components/ui/TitleButterflies.svelte';
</script>

<section class="hero" id="inicio">
	<div class="hero-container container" use:reveal>
		<div class="hero-content" use:reveal={{ threshold: 0 }}>
			<span class="eyebrow">
				<span class="eyebrow-line"></span>
				UM ESPAÇO DE ACOLHIMENTO E TRANSFORMAÇÃO
			</span>

			<div class="hero-title-animation">
				<TitleButterflies />

				<h1>
					Permita-se florescer
					<span>em sua própria essência.</span>
				</h1>
			</div>

			<p class="hero-description">
				Um convite ao autoconhecimento, ao acolhimento das suas emoções e à descoberta de novos
				caminhos para viver com mais consciência e leveza.
			</p>

			<div class="hero-actions">
				<a href="#contato" class="primary-button">
					Vamos conversar
					<span>↗</span>
				</a>

				<a href="#sobre" class="secondary-link">
					Conheça minha história
					<span>↓</span>
				</a>
			</div>

			<div class="hero-signature">
				<span class="signature-line"></span>
				<span>Um caminho de transformação começa dentro de você.</span>
			</div>
		</div>

		<div class="hero-visual" use:reveal={{ threshold: 0, delay: 200 }}>
			<div class="visual-background"></div>

			<div class="visual-image">
				<div class="image-placeholder">
					<img
						class="hero-photo"
						src="/images/hero/georgiane-hero.webp"
						srcset="
        /images/hero/georgiane-hero-480.webp 480w,
        /images/hero/georgiane-hero-768.webp 768w,
        /images/hero/georgiane-hero.webp 1158w
    "
						sizes="(max-width: 600px) 75vw, (max-width: 900px) 412px, 32vw"
						alt="Georgiane Ribeiro, psicanalista integrativa"
						width="1158"
						height="1359"
						fetchpriority="high"
						loading="eager"
						decoding="async"
					/>
				</div>
			</div>

			<div class="visual-decoration decoration-one"></div>
			<div class="visual-decoration decoration-two"></div>

			<div class="butterfly butterfly-one">
				<Butterfly size={68} />
			</div>

			<div class="butterfly butterfly-two">
				<Butterfly size={42} />
			</div>

			<div class="visual-caption">
				<span>01 — TRANSFORMAÇÃO</span>
				<span>Florescer é respeitar o próprio tempo.</span>
			</div>
		</div>
	</div>

	<div class="hero-bottom">
		<span>ROLE PARA DESCOBRIR</span>
		<div class="scroll-line"></div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 760px;
		padding: 170px 0 110px;
		overflow: hidden;
		display: flex;
		align-items: center;
	}

	.hero-container {
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		align-items: center;
		gap: 70px;
	}

	.hero-content {
		position: relative;
		z-index: 2;
	}

	.eyebrow {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 2px;
		color: var(--color-primary-dark);
	}

	.eyebrow-line {
		width: 30px;
		height: 1px;
		background: var(--color-secondary);
	}

	h1 {
		max-width: 650px;
		margin-top: 30px;
		font-size: clamp(48px, 5.2vw, 72px);
		line-height: 1.13;
		letter-spacing: -2px;
	}

	h1 span {
		display: block;
		color: var(--color-primary-dark);
		font-style: italic;
	}

	.hero-title-animation {
		position: relative;
		isolation: isolate;
	}

	.hero-title-animation h1 {
		position: relative;
		z-index: 1;
	}

	.hero-description {
		max-width: 470px;
		margin-top: 28px;
		font-size: 15px;
		line-height: 1.9;
	}

	.hero-actions {
		display: flex;
		align-items: center;
		gap: 28px;
		margin-top: 36px;
	}

	.primary-button {
		display: inline-flex;
		align-items: center;
		gap: 22px;
		padding: 16px 24px;
		background: var(--color-primary-dark);
		color: white;
		font-size: 13px;
		transition: var(--transition-normal);
	}

	.primary-button:hover {
		background: var(--color-text);
		transform: translateY(-3px);
	}

	.secondary-link {
		font-size: 12px;
		color: var(--color-text);
		border-bottom: 1px solid var(--color-secondary);
		padding-bottom: 5px;
	}

	.secondary-link span {
		margin-left: 8px;
	}

	.hero-signature {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: 65px;
		color: var(--color-text-light);
		font-family: var(--font-heading);
		font-style: italic;
		font-size: 14px;
	}

	.signature-line {
		width: 30px;
		height: 1px;
		background: var(--color-secondary);
	}

	.hero-visual {
		position: relative;
		min-height: 510px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.visual-background {
		position: absolute;
		width: 78%;
		height: 90%;
		background: #eae6dc;
		border-radius: 48% 48% 4px 4px;
		transform: rotate(3deg);
	}

	.visual-image {
		position: relative;
		z-index: 1;
		width: 75%;
		height: 440px;
		border-radius: 48% 48% 4px 4px;
		overflow: hidden;
		background: linear-gradient(145deg, #d9d0c2, #b8bba8);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.image-placeholder {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		color: rgba(255, 255, 255, 0.8);
	}

	.hero-photo {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 35%;
		border-radius: inherit;
	}

	.visual-decoration {
		position: absolute;
		border: 1px solid rgba(135, 153, 130, 0.35);
		border-radius: 50%;
	}

	.decoration-one {
		width: 120px;
		height: 120px;
		top: 5%;
		right: 5%;
	}

	.decoration-two {
		width: 70px;
		height: 70px;
		bottom: 8%;
		left: 4%;
	}

	.butterfly {
		position: absolute;
		z-index: 3;
		color: var(--color-secondary);
		font-size: 55px;
		animation: float 5s ease-in-out infinite;
	}

	.butterfly-one {
		top: 13%;
		left: 5%;
	}

	.butterfly-two {
		bottom: 18%;
		right: 3%;
		font-size: 35px;
		animation-delay: -2s;
	}

	.visual-caption {
		position: absolute;
		z-index: 4;
		bottom: 0;
		right: 0;
		display: flex;
		flex-direction: column;
		gap: 5px;
		padding: 15px 20px;
		background: var(--color-surface);
		box-shadow: 0 10px 40px rgba(64, 60, 55, 0.06);
	}

	.visual-caption span:first-child {
		font-size: 9px;
		letter-spacing: 2px;
		color: var(--color-primary-dark);
	}

	.visual-caption span:last-child {
		font-family: var(--font-heading);
		font-size: 14px;
		font-style: italic;
	}

	.hero-bottom {
		position: absolute;
		bottom: 25px;
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		font-size: 9px;
		letter-spacing: 2px;
		color: var(--color-text-light);
	}

	.scroll-line {
		width: 1px;
		height: 25px;
		background: var(--color-secondary);
		animation: scroll 2s ease-in-out infinite;
		transform-origin: top;
	}

	@keyframes float {
		0%,
		100% {
			transform: translateY(0) rotate(-8deg);
		}
		50% {
			transform: translateY(-15px) rotate(8deg);
		}
	}

	@keyframes scroll {
		0%,
		100% {
			transform: scaleY(0.4);
			opacity: 0.4;
		}
		50% {
			transform: scaleY(1);
			opacity: 1;
		}
	}

	@media (max-width: 900px) {
		.hero {
			padding-top: 145px;
		}

		.hero-container {
			grid-template-columns: 1fr;
			gap: 50px;
		}

		.hero-content {
			max-width: 650px;
		}

		.hero-visual {
			width: 100%;
			max-width: 550px;
			margin-inline: auto;
		}
	}

	@media (max-width: 600px) {
		.hero {
			padding-top: 135px;
			padding-bottom: 100px;
		}

		h1 {
			font-size: 48px;
		}

		.eyebrow {
			font-size: 9px;
			letter-spacing: 1.4px;
		}

		.hero-actions {
			align-items: flex-start;
			flex-direction: column;
			gap: 20px;
		}

		.hero-signature {
			margin-top: 40px;
			font-size: 12px;
		}

		.hero-visual {
			min-height: 400px;
		}

		.visual-image {
			height: 350px;
		}

		.visual-caption {
			right: -5px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.butterfly,
		.scroll-line {
			animation: none;
		}
	}
</style>
