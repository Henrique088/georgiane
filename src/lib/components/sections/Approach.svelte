<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import TitleButterflies from '#lib/components/ui/TitleButterflies.svelte';

	const practices = [
		{
			number: '01',
			title: 'Psicanálise Integrativa',
			description:
				'Um espaço de escuta e reflexão voltado à compreensão da própria história, dos sentimentos e dos aspectos que fazem parte da experiência individual.',
			icon: '◌'
		},
		{
			number: '02',
			title: 'Constelação Sistêmica',
			description:
				'Uma prática voltada à observação das relações e dos contextos familiares e sistêmicos que fazem parte da história de cada pessoa.',
			icon: '✳'
		},
		{
			number: '03',
			title: 'Hipnose Condicionativa',
			description:
				'Uma abordagem utilizada dentro do processo de atendimento, conforme a avaliação e as necessidades individuais.',
			icon: '∞'
		},
		{
			number: '04',
			title: 'Relaxamentos',
			description:
				'Práticas de relaxamento que podem integrar o atendimento, respeitando o momento e as necessidades de cada pessoa.',
			icon: '❋'
		}
	];
</script>

<section class="approach section-padding" id="abordagem">
	<div class="container">
		<!-- Cabeçalho -->
		<div class="approach-header">
			<div class="approach-intro" use:reveal>
				<span class="section-label">MINHA ABORDAGEM</span>

				<div class="approach-title-animation">
					<TitleButterflies />

					<h2>
						Cada história é única.
						<span>Cada cuidado também.</span>
					</h2>
				</div>
			</div>

			<p class="approach-description" use:reveal>
				Cada pessoa possui uma história, experiências e necessidades próprias. Por isso, o processo
				de atendimento começa com uma escuta atenta e uma avaliação individual.
			</p>
		</div>

		<!-- Práticas -->
		<div class="practices-grid">
			{#each practices as practice, i}
				<article class="practice-card" use:reveal={{ delay: i * 180 }}>
					<div class="card-top">
						<span class="practice-number">{practice.number}</span>
						<span class="practice-icon">{practice.icon}</span>
					</div>

					<div class="card-content">
						<h3>{practice.title}</h3>
						<p>{practice.description}</p>
					</div>

					<div class="card-bottom">
						<span>UMA ABORDAGEM INDIVIDUALIZADA</span>
						<span class="card-arrow">↗</span>
					</div>
				</article>
			{/each}
		</div>

		<!-- Processo individualizado -->
		<div class="approach-process">
			<div class="process-decoration">
				<span class="process-circle"></span>
				<span class="process-circle circle-two"></span>
				<span class="process-butterfly">✧</span>
			</div>

			<div class="process-content" use:reveal>
				<span class="process-label">O CUIDADO EM SUA SINGULARIDADE</span>

				<h3>
					Um olhar atento para
					<span>cada necessidade.</span>
				</h3>

				<p>
					Após uma avaliação de cada caso e uma escuta atenta, as práticas são selecionadas de
					acordo com as necessidades individuais. Cada processo é conduzido com respeito à história
					e ao momento de cada pessoa.
				</p>
			</div>

			<div class="process-highlight" use:reveal>
				<span class="highlight-number">01</span>
				<span class="highlight-text">
					Escuta atenta.
					<br />
					Avaliação individual.
					<br />
					Práticas adequadas a cada caso.
				</span>
			</div>
		</div>
	</div>
</section>

<style>
	.approach {
		background: var(--color-background);
		position: relative;
		overflow: hidden;
	}

	/* Cabeçalho */

	.approach-header {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		align-items: end;
		gap: 80px;
		margin-bottom: 65px;
	}

	.approach-intro h2 {
		margin-top: 25px;
		font-size: clamp(38px, 4.5vw, 56px);
		letter-spacing: -1px;
	}

	.approach-intro h2 span {
		display: block;
		color: var(--color-primary-dark);
		font-style: italic;
	}

	.approach-title-animation {
		position: relative;
		isolation: isolate;
	}

	.approach-title-animation h2 {
		position: relative;
		z-index: 1;
	}

	.approach-description {
		max-width: 420px;
		font-size: 14px;
		line-height: 2;
		padding-bottom: 8px;
	}

	/* Cartões */

	.practices-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}

	.practice-card {
		min-height: 330px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		padding: 27px 23px;
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		transition:
			transform var(--transition-normal),
			box-shadow var(--transition-normal),
			border-color var(--transition-normal);
	}

	.practice-card:hover {
		transform: translateY(-7px);
		border-color: var(--color-primary);
		box-shadow: 0 15px 35px rgba(64, 60, 55, 0.06);
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.practice-number {
		font-family: var(--font-heading);
		font-size: 17px;
		font-style: italic;
		color: var(--color-secondary-text);
	}

	.practice-icon {
		width: 43px;
		height: 43px;
		display: grid;
		place-items: center;
		border-radius: 50%;
		background: #edf0e9;
		color: var(--color-primary-dark);
		font-family: var(--font-heading);
		font-size: 25px;
	}

	.card-content {
		margin-block: 30px;
	}

	.card-content h3 {
		font-size: 23px;
		line-height: 1.3;
		margin-bottom: 15px;
	}

	.card-content p {
		font-size: 12px;
		line-height: 1.9;
	}

	.card-bottom {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 5px;
		padding-top: 16px;
		border-top: 1px solid var(--color-border);
	}

	.card-bottom > span:first-child {
		font-size: 8px;
		letter-spacing: 1px;
		color: var(--color-text-light);
	}

	.card-arrow {
		color: var(--color-primary-dark);
		font-size: 16px;
		transition: transform var(--transition-fast);
	}

	.practice-card:hover .card-arrow {
		transform: translate(3px, -3px);
	}

	/* Processo individualizado */

	.approach-process {
		position: relative;
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 50px;
		margin-top: 70px;
		padding: 55px 65px;
		background: #eaede5;
		overflow: hidden;
	}

	.process-content {
		position: relative;
		z-index: 2;
		max-width: 590px;
	}

	.process-label {
		font-size: 9px;
		letter-spacing: 2px;
		font-weight: 600;
		color: var(--color-primary-dark);
	}

	.process-content h3 {
		margin-top: 17px;
		font-size: clamp(32px, 3.5vw, 43px);
	}

	.process-content h3 span {
		display: block;
		font-style: italic;
		color: var(--color-primary-dark);
	}

	.process-content p {
		max-width: 550px;
		margin-top: 20px;
		font-size: 13px;
		line-height: 2;
	}

	.process-highlight {
		position: relative;
		z-index: 2;
		width: 230px;
		padding: 27px;
		background: rgba(255, 254, 250, 0.8);
		display: flex;
		flex-direction: column;
		gap: 15px;
	}

	.highlight-number {
		font-family: var(--font-heading);
		font-size: 40px;
		font-style: italic;
		color: var(--color-secondary-text);
	}

	.highlight-text {
		font-size: 12px;
		line-height: 2;
		color: var(--color-text);
	}

	/* Elementos decorativos */

	.process-decoration {
		position: absolute;
		right: 15%;
		top: -60px;
		opacity: 0.3;
	}

	.process-circle {
		display: block;
		width: 200px;
		height: 200px;
		border: 1px solid var(--color-primary);
		border-radius: 50%;
	}

	.circle-two {
		position: absolute;
		top: 45px;
		left: 45px;
		width: 120px;
		height: 120px;
	}

	.process-butterfly {
		position: absolute;
		top: 80px;
		left: 85px;
		font-size: 50px;
		color: var(--color-secondary);
	}

	/* Responsividade */

	@media (max-width: 1000px) {
		.practices-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.approach-header {
			gap: 40px;
		}
	}

	@media (max-width: 700px) {
		.approach-header {
			grid-template-columns: 1fr;
			gap: 22px;
			margin-bottom: 40px;
		}

		.practices-grid {
			grid-template-columns: 1fr;
			gap: 13px;
		}

		.practice-card {
			min-height: 280px;
		}

		.approach-process {
			grid-template-columns: 1fr;
			gap: 30px;
			margin-top: 45px;
			padding: 35px 25px;
		}

		.process-highlight {
			width: 100%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.practice-card,
		.card-arrow {
			transition: none;
		}
	}
</style>
