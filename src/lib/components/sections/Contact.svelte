<script lang="ts">
	import { reveal } from '#lib/actions/reveal.ts';
	import TitleButterflies from '#lib/components/ui/TitleButterflies.svelte';

	// Preencher posteriormente com DDI + DDD + número, somente dígitos.
	// Exemplo de formato: 5531999999999
	const whatsappNumber = '31993184670';

	const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : '';

	const mapsUrl =
		'https://www.google.com/maps/search/?api=1&query=Rua%20Senhor%20dos%20Passos%2C%20278%2C%20Centro%2C%20Sete%20Lagoas%2C%20MG';
</script>

<section class="contact section-padding" id="contato">
	<div class="container">
		<div class="contact-heading" use:reveal>
			<span class="section-label">VAMOS CONVERSAR</span>

			<div class="contact-title-animation">
				<TitleButterflies />

				<h2>
					O primeiro passo pode ser
					<span>uma conversa.</span>
				</h2>
			</div>

			<p>
				Se você sente que é o momento de olhar para si com mais atenção, estou aqui para acolher sua
				história e conversar sobre como podemos iniciar esse caminho.
			</p>
		</div>

		<div class="contact-content">
			<div class="contact-invitation" use:reveal={{ delay: 150 }}>
				<div class="butterfly-decoration">
					<span>✧</span>
				</div>

				<h3>Permita-se começar.</h3>

				<p>
					Entre em contato para esclarecer suas dúvidas e conhecer melhor as possibilidades de
					atendimento.
				</p>

				{#if whatsappUrl}
					<a class="contact-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
						<span>Conversar pelo WhatsApp</span>
						<span class="button-arrow">↗</span>
					</a>
				{:else}
					<span
						class="contact-button is-pending"
						aria-label="WhatsApp será configurado posteriormente"
					>
						<span>WhatsApp em breve</span>
						<span class="button-arrow">↗</span>
					</span>
				{/if}

				<span class="contact-note"> Um espaço de escuta, respeito e acolhimento. </span>
			</div>

			<div class="contact-information">
				<div class="information-item" use:reveal={{ delay: 150 }}>
					<div class="information-icon">
						<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
							<path
								d="M20 10C20 15 12 22 12 22S4 15 4 10a8 8 0 1 1 16 0Z"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.5" />
						</svg>
					</div>

					<div>
						<span class="information-label">ATENDIMENTO PRESENCIAL</span>
						<strong>Sete Lagoas — MG</strong>
						<p>Rua Senhor dos Passos, 278, Centro.</p>
						<a href={mapsUrl} target="_blank" rel="noopener noreferrer">
							Ver localização <span>↗</span>
						</a>
					</div>
				</div>

				<div class="information-item" use:reveal={{ delay: 300 }}>
					<div class="information-icon">
						<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
							<rect
								x="3"
								y="5"
								width="18"
								height="14"
								rx="2"
								stroke="currentColor"
								stroke-width="1.5"
							/>
							<path
								d="m3 7 9 6 9-6"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</div>

					<div>
						<span class="information-label">ATENDIMENTO ONLINE</span>
						<strong>De onde você estiver</strong>
						<p>Encontros realizados pela plataforma Google Meet.</p>
					</div>
				</div>

				<div class="information-item" use:reveal={{ delay: 450 }}>
					<div class="information-icon">
						<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
							<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" />
							<path
								d="M12 7v5l3 2"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					</div>

					<div>
						<span class="information-label">DURAÇÃO DOS ENCONTROS</span>
						<strong>Primeira sessão: 2 horas</strong>
						<p>As sessões seguintes têm duração de 1 hora.</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.contact {
		background: var(--color-surface);
	}

	.contact-heading {
		max-width: 720px;
		margin: 0 auto 75px;
		text-align: center;
	}

	.contact-heading h2 {
		margin-top: 22px;
	}

	.contact-heading h2 span {
		color: var(--color-primary-dark);
		font-style: italic;
	}

	.contact-heading > p {
		max-width: 590px;
		margin: 22px auto 0;
		font-size: 15px;
		line-height: 1.9;
	}

	.contact-content {
		display: grid;
		grid-template-columns: 0.9fr 1.1fr;
		gap: 80px;
		align-items: center;
	}

	.contact-invitation {
		position: relative;
		padding: 55px 45px;
		background: #eef0e9;
		border-radius: 4px;
		overflow: hidden;
	}

	.contact-title-animation {
		position: relative;
		isolation: isolate;
	}

	.contact-title-animation h2 {
		position: relative;
		z-index: 1;
	}

	.butterfly-decoration {
		position: absolute;
		top: 25px;
		right: 35px;
		color: var(--color-secondary);
		font-size: 55px;
		opacity: 0.7;
	}

	.contact-invitation h3 {
		max-width: 300px;
		font-size: 36px;
	}

	.contact-invitation > p {
		margin-top: 18px;
		font-size: 14px;
		line-height: 1.9;
	}

	.contact-button {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: 25px;
		margin-top: 30px;
		padding: 15px 22px;
		background: var(--color-primary-dark);
		color: var(--color-white);
		font-size: 13px;
		font-weight: 600;
		border-radius: 2px;
		transition:
			background var(--transition-fast),
			transform var(--transition-fast);
	}

	a.contact-button:hover {
		background: var(--color-text);
		transform: translateY(-2px);
	}

	.contact-button.is-pending {
		opacity: 0.65;
		cursor: default;
	}

	.button-arrow {
		font-size: 18px;
	}

	.contact-note {
		display: block;
		margin-top: 18px;
		color: var(--color-text-light);
		font-size: 11px;
	}

	.contact-information {
		display: flex;
		flex-direction: column;
		gap: 38px;
	}

	.information-item {
		display: flex;
		align-items: flex-start;
		gap: 20px;
	}

	.information-icon {
		display: grid;
		flex-shrink: 0;
		width: 48px;
		height: 48px;
		place-items: center;
		background: #eef0e9;
		border-radius: 50%;
		color: var(--color-primary-dark);
	}

	.information-icon svg {
		width: 21px;
		height: 21px;
	}

	.information-item > div:last-child {
		display: flex;
		flex-direction: column;
	}

	.information-label {
		color: var(--color-primary-dark);
		font-size: 10px;
		font-weight: 600;
		letter-spacing: 1.5px;
	}

	.information-item strong {
		margin-top: 5px;
		font-family: var(--font-heading);
		font-size: 21px;
		font-weight: 500;
	}

	.information-item p {
		margin-top: 5px;
		font-size: 13px;
	}

	.information-item a {
		width: fit-content;
		margin-top: 10px;
		color: var(--color-primary-dark);
		font-size: 12px;
		font-weight: 600;
	}

	.information-item a span {
		margin-left: 4px;
	}

	@media (max-width: 900px) {
		.contact-content {
			grid-template-columns: 1fr;
			gap: 55px;
		}

		.contact-invitation {
			max-width: 600px;
		}
	}

	@media (max-width: 600px) {
		.contact-heading {
			margin-bottom: 50px;
		}

		.contact-heading > p {
			font-size: 14px;
		}

		.contact-invitation {
			padding: 40px 28px;
		}

		.contact-invitation h3 {
			font-size: 31px;
		}

		.contact-information {
			gap: 30px;
		}

		.information-item {
			gap: 15px;
		}
	}
</style>
