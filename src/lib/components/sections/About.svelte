<script lang="ts">
	import Butterfly from '#lib/components/ui/Butterfly.svelte';
	import { reveal } from '#lib/actions/reveal.ts';
	import TitleButterflies from '#lib/components/ui/TitleButterflies.svelte';
</script>

<section class="about section-padding" id="sobre">
	<div class="container">
		<div class="about-grid">
			<!-- Imagem -->
			<div class="about-visual" use:reveal>
				<div class="image-frame">
					<div class="image-placeholder">
						<img
							class="about-photo"
							src="/images/about/georgiane-about.webp"
							srcset="
        /images/about/georgiane-about-480.webp 480w,
        /images/about/georgiane-about-768.webp 768w,
        /images/about/georgiane-about.webp 1254w
    "
							sizes="(max-width: 600px) 85vw, (max-width: 900px) 60vw, 40vw"
							alt="Georgiane Ribeiro sorrindo, usando blusa rosa"
							width="1254"
							height="1254"
							loading="lazy"
							decoding="async"
						/>
					</div>
				</div>

				<div class="image-outline"></div>

				<div class="about-butterfly">
					<Butterfly size={76} />
				</div>

				<div class="image-caption">
					<span>UM OLHAR PARA DENTRO</span>
				</div>

				<div class="visual-number">01</div>
			</div>

			<!-- Conteúdo -->

			<div class="about-content" use:reveal>
				<span class="section-label">SOBRE MIM</span>

				<div class="about-title-animation">
					<TitleButterflies />

					<h2>
						Uma trajetória dedicada ao
						<span>cuidado e à transformação.</span>
					</h2>
				</div>

				<div class="about-divider"></div>

				<p>
					Minha trajetória profissional é marcada pelo compromisso com o acolhimento, o
					autoconhecimento e o cuidado integral com cada pessoa.
				</p>

				<p>
					Ao longo de 12 anos de atuação, venho construindo uma experiência pautada na escuta, no
					respeito às individualidades e na compreensão de que cada história merece ser acolhida em
					sua singularidade.
				</p>

				<p>
					Minha formação reúne conhecimentos da Psicanálise Integrativa, Terapia Integrativa
					Complementar e Terapia Sistêmica, ampliando meu olhar sobre o ser humano e suas diferentes
					dimensões.
				</p>

				<div class="formation-list">
					<div class="formation-list">
						{#each [{ number: '01', title: 'Psicanálise Integrativa', description: 'SBPI' }, { number: '02', title: 'Terapia Integrativa Complementar', description: 'UniCesumar · Formação superior' }, { number: '03', title: 'Terapia Sistêmica', description: 'Faculdade Batista · Pós-graduação' }] as formation, i}
							<div class="formation-item" use:reveal={{ delay: i * 180 }}>
								<span class="formation-number">{formation.number}</span>
								<div>
									<strong>{formation.title}</strong>
									<span>{formation.description}</span>
								</div>
							</div>
						{/each}
					</div>
<!-- 
					<div class="formation-item" use:reveal>
						<span class="formation-number">02</span>
						<div>
							<strong>Terapia Integrativa Complementar</strong>
							<span>UniCesumar · Formação superior</span>
						</div>
					</div>

					<div class="formation-item" use:reveal>
						<span class="formation-number">03</span>
						<div>
							<strong>Terapia Sistêmica</strong>
							<span>Faculdade Batista · Pós-graduação</span>
						</div>
					</div> -->
				</div>

				<a href="#abordagem" class="about-link">
					Conheça minha abordagem
					<span>↗</span>
				</a>
			</div>
		</div>

		<!-- Frase de destaque -->
		<div class="about-quote" use:reveal={{ delay: 200 }}>
			<span class="quote-mark">“</span>
			<p>Toda transformação começa quando nos permitimos olhar para dentro.</p>
			<div class="quote-decoration">
				<Butterfly size={45} />
			</div>
		</div>
	</div>
</section>

<style>
	.about {
		position: relative;
		background: var(--color-surface);
		overflow: hidden;
	}

	.about-grid {
		display: grid;
		grid-template-columns: 0.9fr 1.1fr;
		align-items: center;
		gap: 110px;
	}

	/* Visual */

	.about-visual {
		position: relative;
		min-height: 550px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.image-frame {
		position: relative;
		z-index: 2;
		width: 82%;
		height: 490px;
		border-radius: 48% 48% 3px 3px;
		overflow: hidden;
		background: linear-gradient(145deg, #e4dcd0, #b9c1b0);
	}

	.image-placeholder {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		color: rgba(255, 255, 255, 0.85);
	}

	.about-photo {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 30%;
		border-radius: inherit;
	}

	.image-outline {
		position: absolute;
		top: 7%;
		left: 3%;
		width: 82%;
		height: 88%;
		border: 1px solid var(--color-accent);
		border-radius: 48% 48% 3px 3px;
		transform: rotate(-5deg);
	}

	.about-butterfly {
		position: absolute;
		z-index: 3;
		top: 12%;
		right: 0;
		animation: about-float 5s ease-in-out infinite;
	}

	.image-caption {
		position: absolute;
		z-index: 4;
		bottom: 12%;
		left: 0;
		padding: 17px 22px;
		background: var(--color-background);
		box-shadow: 0 8px 30px rgba(64, 60, 55, 0.06);
	}

	.image-caption span {
		font-size: 9px;
		letter-spacing: 2px;
		color: var(--color-primary-dark);
	}

	.about-title-animation {
		position: relative;
		isolation: isolate;
	}

	.about-title-animation h2 {
		position: relative;
		z-index: 1;
	}

	.visual-number {
		position: absolute;
		bottom: 2%;
		right: 5%;
		font-family: var(--font-heading);
		font-size: 75px;
		font-style: italic;
		color: rgba(135, 153, 130, 0.15);
	}

	/* Conteúdo */

	.about-content {
		max-width: 550px;
	}

	.about-content h2 {
		margin-top: 25px;
		font-size: clamp(36px, 4vw, 51px);
		line-height: 1.25;
		letter-spacing: -2.9px;
	}

	.about-content h2 span {
		display: block;
		color: var(--color-primary-dark);
		font-style: italic;
	}

	.about-divider {
		width: 55px;
		height: 1px;
		margin: 30px 0;
		background: var(--color-secondary);
	}

	.about-content p {
		margin-bottom: 17px;
		font-size: 14px;
		line-height: 2;
	}

	.about-link {
		display: inline-flex;
		align-items: center;
		gap: 18px;
		margin-top: 20px;
		padding-bottom: 7px;
		border-bottom: 1px solid var(--color-secondary);
		font-size: 13px;
		color: var(--color-primary-dark);
		transition: var(--transition-normal);
	}

	.about-link:hover {
		gap: 25px;
		color: var(--color-text);
	}

	.formation-list {
		display: flex;
		flex-direction: column;
		margin-top: 28px;
		border-top: 1px solid var(--color-border);
	}

	.formation-item {
		display: flex;
		align-items: center;
		gap: 18px;
		padding: 17px 0;
		border-bottom: 1px solid var(--color-border);
	}

	.formation-number {
		font-family: var(--font-heading);
		font-size: 20px;
		font-style: italic;
		color: var(--color-secondary-text);
	}

	.formation-item div {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.formation-item strong {
		font-family: var(--font-body);
		font-size: 13px;
		font-weight: 600;
		color: var(--color-text);
	}

	.formation-item div span {
		font-size: 11px;
		color: var(--color-text-soft);
	}

	/* Frase */

	.about-quote {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 18px;
		margin-top: 100px;
		padding: 45px 30px;
		border-top: 1px solid var(--color-border);
		border-bottom: 1px solid var(--color-border);
		text-align: center;
	}

	.quote-mark {
		font-family: var(--font-heading);
		font-size: 65px;
		line-height: 0.5;
		color: var(--color-secondary);
	}

	.about-quote p {
		font-family: var(--font-heading);
		font-size: clamp(18px, 2.2vw, 25px);
		font-style: italic;
		color: var(--color-text);
	}

	.quote-decoration {
		position: absolute;
		right: 3%;
		opacity: 0.75;
	}

	@keyframes about-float {
		0%,
		100% {
			transform: translateY(0) rotate(-5deg);
		}
		50% {
			transform: translateY(-12px) rotate(5deg);
		}
	}

	@media (max-width: 900px) {
		.about-grid {
			gap: 55px;
			grid-template-columns: 0.9fr 1.1fr;
		}

		.about-visual {
			min-height: 450px;
		}

		.image-frame {
			height: 400px;
		}
	}

	@media (max-width: 700px) {
		.about-grid {
			grid-template-columns: 1fr;
			gap: 55px;
		}

		.about-visual {
			width: 100%;
			max-width: 450px;
			margin: auto;
			min-height: 450px;
		}

		.image-frame {
			height: 410px;
		}

		.about-content h2 {
			font-size: 39px;
		}

		.about-quote {
			margin-top: 65px;
			padding: 35px 15px;
		}

		.quote-decoration {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.about-butterfly {
			animation: none;
		}
	}
</style>
