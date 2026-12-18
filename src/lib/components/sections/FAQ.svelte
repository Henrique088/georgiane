<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import Butterfly from '#lib/components/ui/Butterfly.svelte';
	import TitleButterflies from '#lib/components/ui/TitleButterflies.svelte';

	let activeQuestion = $state<number | null>(null);

	const questions = [
		{
			question: 'O que é a Psicanálise Integrativa?',
			answer:
				'É uma abordagem que busca compreender o indivíduo de maneira ampla, considerando sua história, emoções, experiências e relações.'
		},
		{
			question: 'Como funciona a primeira sessão?',
			answer:
				'O primeiro encontro tem duração aproximada de duas horas e é dedicado à escuta, ao conhecimento da história e à compreensão das necessidades apresentadas.'
		},
		{
			question: 'Quanto tempo dura cada sessão?',
			answer:
				'A primeira sessão tem duração aproximada de duas horas. As sessões seguintes têm duração de uma hora.'
		},
		{
			question: 'Como funciona o atendimento online?',
			answer:
				'Os encontros são realizados pelo Google Meet, permitindo que o acompanhamento aconteça à distância, com praticidade e acolhimento.'
		},
		{
			question: 'Onde acontece o atendimento presencial?',
			answer:
				'O atendimento presencial acontece na Rua Dr. Pedro Luíz, 210. SL 601. Centro de Sete Lagoas/MG.'
		},
		{
			question: 'Quais práticas podem ser utilizadas durante o acompanhamento?',
			answer:
				'Podem ser utilizadas a Psicanálise Integrativa, a Constelação Sistêmica, a Hipnose Condicionativa e os Relaxamentos. As práticas são selecionadas de acordo com a avaliação de cada caso e a escuta atenta.'
		}
	];

	function toggleQuestion(index: number) {
		activeQuestion = activeQuestion === index ? null : index;
	}
</script>

<section class="faq-section" id="duvidas">
	<div class="faq-container container">
		<div class="faq-header" use:reveal>
			<span class="section-eyebrow">
				<span class="eyebrow-line"></span>
				Dúvidas frequentes
			</span>

			<div class="faq-title-animation">
				<TitleButterflies />

				<h2>
					Algumas respostas para
					<span>suas dúvidas</span>
				</h2>
			</div>

			<p>Conheça um pouco mais sobre os atendimentos e como funciona o acompanhamento.</p>

			<div class="faq-decoration" aria-hidden="true">
				<Butterfly />
			</div>
		</div>

		<div class="faq-list">
			{#each questions as item, i}
				<article
					class="faq-item"
					class:active={activeQuestion === i}
					use:reveal={{ delay: i * 100 }}
				>
					<h3>
						<button
							class="faq-question"
							class:expanded={activeQuestion === i}
							aria-expanded={activeQuestion === i}
							aria-controls={`faq-answer-${i}`}
							id={`faq-question-${i}`}
							onclick={() => toggleQuestion(i)}
						>
							<span class="question-number">
								{String(i + 1).padStart(2, '0')}
							</span>

							<span class="question-text">{item.question}</span>

							<span class="faq-icon" aria-hidden="true">
								<span></span>
								<span></span>
							</span>
						</button>
					</h3>

					<div
						class="faq-answer"
						id={`faq-answer-${i}`}
						role="region"
						aria-labelledby={`faq-question-${i}`}
						hidden={activeQuestion !== i}
					>
						<p>{item.answer}</p>
					</div>
				</article>
			{/each}
		</div>

		<div class="faq-footer" use:reveal>
			<p>Ainda tem alguma dúvida?</p>
			<a href="#contato">Entre em contato</a>
		</div>
	</div>
</section>

<style>
	.faq-section {
		padding: var(--section-spacing) 0;
		background: var(--color-surface);
	}

	.faq-container {
		max-width: 900px;
	}

	.faq-header {
		position: relative;
		text-align: center;
		margin-bottom: 56px;
	}

	.section-eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 20px;
		color: var(--color-secondary-text);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.eyebrow-line {
		width: 28px;
		height: 1px;
		background: var(--color-secondary);
	}

	.faq-header h2 {
		margin: 0;
		color: var(--color-text);
		font-family: var(--font-heading);
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 400;
		line-height: 1.2;
	}

	.faq-header h2 span {
		display: block;
		color: var(--color-primary-dark);
		font-style: italic;
	}
	.faq-title-animation {
		position: relative;
		isolation: isolate;
	}

	.faq-title-animation h2 {
		position: relative;
		z-index: 1;
	}

	.faq-header > p {
		max-width: 540px;
		margin: 20px auto 0;
		color: var(--color-text-soft);
		font-size: 0.95rem;
		line-height: 1.8;
	}

	.faq-decoration {
		display: flex;
		justify-content: center;
		margin-top: 22px;
		opacity: 0.65;
	}

	.faq-decoration :global(svg) {
		width: 34px;
		height: 34px;
	}

	.faq-list {
		border-top: 1px solid var(--color-border);
	}

	.faq-item {
		border-bottom: 1px solid var(--color-border);
	}

	.faq-item h3 {
		margin: 0;
	}

	.faq-question {
		display: flex;
		align-items: center;
		gap: 20px;
		width: 100%;
		padding: 25px 8px;
		border: 0;
		background: transparent;
		color: var(--color-text);
		text-align: left;
		cursor: pointer;
		transition: color var(--transition-fast);
	}

	.faq-question:hover,
	.faq-question.expanded {
		color: var(--color-primary-dark);
	}

	.question-number {
		flex-shrink: 0;
		color: var(--color-secondary-text);
		font-family: var(--font-heading);
		font-size: 0.95rem;
	}

	.question-text {
		flex: 1;
		font-size: 1rem;
		font-weight: 500;
		line-height: 1.5;
	}

	.faq-icon {
		position: relative;
		display: grid;
		flex-shrink: 0;
		place-items: center;
		width: 30px;
		height: 30px;
		border: 1px solid var(--color-border);
		border-radius: 50%;
		transition:
			background var(--transition-fast),
			border-color var(--transition-fast),
			transform var(--transition-fast);
	}

	.faq-icon span {
		position: absolute;
		width: 10px;
		height: 1px;
		background: var(--color-primary-dark);
		transition: transform var(--transition-fast);
	}

	.faq-icon span:last-child {
		transform: rotate(90deg);
	}

	.faq-question.expanded .faq-icon {
		border-color: var(--color-primary);
		background: var(--color-primary);
		transform: rotate(180deg);
	}

	.faq-question.expanded .faq-icon span {
		background: var(--color-white);
	}

	.faq-question.expanded .faq-icon span:last-child {
		transform: rotate(0);
	}

	.faq-answer {
		padding: 0 58px 25px 48px;
		animation: answer-enter 300ms ease both;
	}

	.faq-answer p {
		max-width: 680px;
		margin: 0;
		color: var(--color-text-soft);
		font-size: 0.94rem;
		line-height: 1.9;
	}

	.faq-footer {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		flex-wrap: wrap;
		margin-top: 42px;
		text-align: center;
	}

	.faq-footer p {
		margin: 0;
		color: var(--color-text-soft);
		font-size: 0.9rem;
	}

	.faq-footer a {
		color: var(--color-primary-dark);
		font-size: 0.9rem;
		font-weight: 600;
		text-decoration: underline;
		text-decoration-color: var(--color-secondary);
		text-underline-offset: 4px;
		transition: color var(--transition-fast);
	}

	.faq-footer a:hover {
		color: var(--color-secondary-text);
	}

	@keyframes answer-enter {
		from {
			opacity: 0;
			transform: translateY(-6px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (max-width: 600px) {
		.faq-section {
			padding: 80px 0;
		}

		.faq-header {
			margin-bottom: 36px;
		}

		.faq-question {
			gap: 12px;
			padding: 21px 4px;
		}

		.question-text {
			font-size: 0.92rem;
		}

		.faq-answer {
			padding: 0 42px 22px 36px;
		}

		.faq-answer p {
			font-size: 0.88rem;
		}

		.faq-footer {
			margin-top: 32px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.faq-answer {
			animation: none;
		}

		.faq-question,
		.faq-icon,
		.faq-icon span {
			transition: none;
		}
	}
</style>
